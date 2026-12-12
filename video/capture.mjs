// Records a captioned screen-capture demo of HerRoute via Chrome DevTools Protocol.
// Usage: node video/capture.mjs  -> frames in video/frames/, then encode with ffmpeg (see README).
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const framesDir = path.join(root, "video", "frames");
rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });
const CHROME = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));

const chrome = spawn(CHROME, ["--headless=new","--no-sandbox","--disable-gpu",
  "--remote-debugging-port=9333","--window-size=1280,800","about:blank"], { stdio: "ignore" });
await sleep(2500);
const targets = await (await fetch("http://127.0.0.1:9333/json")).json();
const ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = new Map(); const frames = [];
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  if (m.method === "Page.screencastFrame") {
    frames.push({ data: m.params.data, ts: m.params.metadata.timestamp });
    send("Page.screencastFrameAck", { sessionId: m.params.sessionId });
  }
};
const send = (method, params = {}) => new Promise(res => {
  const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
});
const evalJs = expr => send("Runtime.evaluate", { expression: expr, returnByValue: true });

await send("Page.enable"); await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "file://" + path.join(root, "index.html") });
await sleep(1500);
await evalJs(`(() => {
  const bar = document.createElement('div'); bar.id = 'caption';
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9999;background:rgba(20,4,14,.92);color:#fff;'
    + 'font:600 26px/1.4 system-ui,sans-serif;text-align:center;padding:18px 60px;';
  document.body.appendChild(bar);
  window.__cap = t => bar.textContent = t;
  window.__scroll = y => window.scrollTo({ top: y, behavior: 'smooth' });
})()`);
await send("Page.startScreencast", { format: "jpeg", quality: 82, maxWidth: 1280, maxHeight: 800, everyNthFrame: 1 });
const t0 = Date.now();
const scene = async (caption, action, holdMs) => {
  await evalJs(`__cap(${JSON.stringify(caption)})`);
  if (action) await evalJs(action);
  await sleep(holdMs);
  console.log(((Date.now()-t0)/1000).toFixed(0) + "s", caption.slice(0, 60));
};

await scene("HerRoute — maps optimise for the fastest way home. HerRoute optimises for the safest.", "__scroll(0)", 11000);
await scene("1 in 3 women worldwide have experienced physical and/or sexual violence (WHO). The walk home should not depend on luck.", "__scroll(120)", 11000);
await scene("Plan a route: Girls' School to Home, travelling late at night.", "__scroll(260); document.querySelector('[data-when=late]').click()", 11000);
await scene("You decide what matters: street lighting, people and open shops, or speed.", "(()=>{const s=document.getElementById('wSpeed');s.value=1;s.dispatchEvent(new Event('input'));})()", 10000);
await scene("HerRoute scores every street segment and routes with Dijkstra — safety, not just distance.", "__scroll(300)", 11000);
await scene("Late at night your safer route scores 63/100. The fastest route cuts through the park and underpass: just 25/100.", "__scroll(760)", 12000);
await scene("Two extra minutes buys well-lit streets, open shops and help nearby.", "document.querySelectorAll('.route-card')[1].click()", 10000);
await scene("Every step explains why: well-lit, busy, CCTV — or a warning where it is dim and quiet.", "__scroll(1120); document.querySelectorAll('.route-card')[0].click()", 11000);
await scene("Start the check-in timer when you set off. No check-in in time means escalation to your contact.", "__scroll(900); document.getElementById('startTimer').click()", 12000);
await scene("Arrived? One tap: I'm safe. Nothing leaves your device in this demo.", "document.getElementById('safeBtn').click()", 9000);
await scene("See a broken street light or a harassment hotspot? Report it — no account needed.", "__scroll(1400)", 10000);
await scene("Reports instantly lower that area's safety score, so the next girl's route avoids it.", "document.getElementById('repWhere').value='market'; document.getElementById('repBtn').click(); __scroll(760)", 11000);
await scene("Built for everyone: Traditional Chinese and English, high contrast, large text.", "__scroll(0); document.getElementById('langBtn').click()", 10000);
await scene("And if you need help now, emergency numbers are one tap away. HerRoute — get home safe.", "document.getElementById('langBtn').click(); __scroll(1500)", 12000);

await send("Page.stopScreencast");
await sleep(500);
chrome.kill();
frames.sort((a, b) => a.ts - b.ts);
let list = "";
frames.forEach((f, i) => {
  const name = `f${String(i).padStart(5, "0")}.jpg`;
  writeFileSync(path.join(framesDir, name), Buffer.from(f.data, "base64"));
  const dur = i + 1 < frames.length ? Math.max(0.04, frames[i+1].ts - f.ts) : 2;
  list += `file '${name}'\nduration ${dur.toFixed(3)}\n`;
});
list += `file 'f${String(frames.length-1).padStart(5,"0")}.jpg'\n`;
writeFileSync(path.join(framesDir, "list.txt"), list);
console.log("frames:", frames.length, "span(s):", (frames.at(-1).ts - frames[0].ts).toFixed(1));
