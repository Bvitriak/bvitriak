import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { once } from "node:events";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { test } from "node:test";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
};

async function waitFor<T>(message: string, check: () => Promise<T | undefined>) {
  const deadline = Date.now() + 8_000;
  while (Date.now() < deadline) {
    const result = await check();
    if (result !== undefined) return result;
    await delay(50);
  }
  throw new Error(message);
}

test("the production export remains usable before and after hydration", { timeout: 35_000 }, async (t) => {
  const root = resolve("out");
  const server = createServer(async (request, response) => {
    const path = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
    let file = resolve(root, "." + path);
    try {
      if (file !== root && !file.startsWith(root + sep)) throw new Error("Outside export");
      if ((await stat(file)).isDirectory()) file = join(file, "index.html");
      const body = await readFile(file);
      response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" }).end(body);
    } catch {
      response.writeHead(404, { "Content-Type": types[".html"] }).end(await readFile(join(root, "404.html")));
    }
  });
  server.listen(0, "127.0.0.1");
  t.after(() => { server.close(); server.closeAllConnections(); });
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");
  const origin = "http://127.0.0.1:" + address.port;

  const profile = await mkdtemp(join(tmpdir(), "portfolio-smoke-"));
  const browser = spawn(process.env.CHROME_PATH || "google-chrome", [
    "--headless", "--remote-debugging-port=0", "--user-data-dir=" + profile,
    "--no-first-run", "--no-default-browser-check", "--disable-background-networking",
    "about:blank",
  ], { stdio: "ignore" });
  const browserExit = new Promise<void>((done) => browser.once("close", () => done()));
  let launchError: Error | undefined;
  browser.on("error", (error) => { launchError = error; });
  t.after(async () => {
    browser.kill();
    await browserExit;
    await rm(profile, { recursive: true, force: true });
  });

  const port = await waitFor("Chrome did not open a debugger port", async () => {
    if (launchError) throw launchError;
    try {
      return (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0];
    } catch {
      return undefined;
    }
  });
  const debuggerUrl = await waitFor("No Chrome page target", async () => {
    const response = await fetch("http://127.0.0.1:" + port + "/json/list");
    const pages: Array<{ type: string; webSocketDebuggerUrl: string }> = await response.json();
    return pages.find((entry) => entry.type === "page")?.webSocketDebuggerUrl;
  });

  const socket = new WebSocket(debuggerUrl);
  t.after(() => socket.close());
  await once(socket, "open");
  let sequence = 0;

  async function send<T>(method: string, params: object = {}): Promise<T> {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        socket.removeEventListener("message", receive);
        reject(new Error("Chrome did not answer " + method));
      }, 5_000);
      function receive(event: MessageEvent) {
        const message: { id?: number; error?: { message: string }; result: T } = JSON.parse(String(event.data));
        if (message.id !== id) return;
        socket.removeEventListener("message", receive);
        clearTimeout(timer);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      }

      socket.addEventListener("message", receive);
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate<T>(expression: string): Promise<T | undefined> {
    const result = await send<{ result: { value?: T }; exceptionDetails?: unknown }>(
      "Runtime.evaluate", { expression, returnByValue: true },
    );
    return result.exceptionDetails ? undefined : result.result.value;
  }

  await send("Emulation.setScriptExecutionDisabled", { value: true });
  for (const [path, section, count] of [["/", "projects", 2], ["/ru/", "contact", 4]] as const) {
    await send("Page.navigate", { url: origin + path + "#" + section });
    await waitFor("Visible static section missing at " + path, async () => {
      const visible = await evaluate<boolean>(
        "document.querySelectorAll('section:target a[target=_blank]').length === " + count +
        " && getComputedStyle(document.querySelector('section:target')).display !== 'none'" +
        " && [...document.querySelectorAll('main section')].filter(n => n.getClientRects().length).length === 1" +
        " && !document.querySelector('[role=status],[data-portfolio-intro]')",
      );
      return visible ? true : undefined;
    });
  }

  await send("Page.enable");
  await send("Emulation.setScriptExecutionDisabled", { value: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: "new MutationObserver(() => {" +
      "const intro = document.querySelector('[data-portfolio-intro]');" +
      "if (intro) window.smokeIntroPointerEvents = getComputedStyle(intro).pointerEvents;" +
      "}).observe(document, {subtree: true, childList: true});",
  });
  // A new path on the same origin reloads the static document from a fresh visit.
  await send("Page.navigate", { url: origin + "/?smoke=1#projects" });
  await waitFor("The project links were not hydrated", async () => {
    const current = await evaluate<string>(
      "document.querySelector('[aria-current=location]')?.getAttribute('href')",
    );
    return current === "#projects" ? true : undefined;
  });
  await waitFor("The decorative intro did not finish", async () => {
    const finished = await evaluate<boolean>(
      "window.smokeIntroPointerEvents === 'none' && !document.querySelector('[data-portfolio-intro]')",
    );
    return finished ? true : undefined;
  });

  await send("Page.navigate", { url: origin + "/ru/missing-smoke-test/" });
  await waitFor("The Russian error page did not localize", async () => {
    const localized = await evaluate<boolean>(
      "document.documentElement.lang === 'ru' && document.title.includes(document.querySelector('main section[lang=ru] h1')?.textContent)" +
      " && document.querySelector('main section[lang=en]')?.hidden === true",
    );
    return localized ? true : undefined;
  });
});
