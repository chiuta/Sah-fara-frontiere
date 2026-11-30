// Resetare Elo + statistici (Șah). Rulare: node tests/elo-reset.test.mjs   (server local; rețea externă blocată)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {chromium, HERE, check, summary} from "./_lib.mjs";
const ROOT = path.resolve(HERE, "..");
const MIME = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".webmanifest": "application/manifest+json", ".json": "application/json"};
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p === "/") p = "/index.html"; const f = path.join(ROOT, p); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, {"content-type": MIME[path.extname(f)] || "application/octet-stream"}); fs.createReadStream(f).pipe(r); });
await new Promise(res => srv.listen(0, "127.0.0.1", res));
const BASE = "http://127.0.0.1:" + srv.address().port + "/";
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const errs = [];
for (const L of ["ro", "en", "hu"]) {
  const ctx = await browser.newContext({viewport: {width: 1200, height: 800}, serviceWorkers: "block", locale: L});
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await ctx.addInitScript((l) => { try { localStorage.setItem("sah-fara-frontiere.lang", l); localStorage.setItem("sah-fara-frontiere.welcomeSeen", "1"); localStorage.setItem("sah-fara-frontiere.tourSeen", "1"); localStorage.setItem("sah-fara-frontiere.playerELOMap", JSON.stringify({standard: 1337})); localStorage.setItem("sah-fara-frontiere.gameStats", JSON.stringify({byVariant: {standard: {wins: 2, losses: 1, draws: 0, played: 3, totalMoves: 10, totalSec: 20}}, session: null})); } catch (e) {} }, L);
  const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
  await p.goto(BASE); await p.waitForTimeout(3500);
  const dbg = await p.evaluate(() => { try { if (!document.getElementById("elo-display")) document.body.insertAdjacentHTML("beforeend", "<div id=\"elo-display\"></div>"); updateELODisplay(); return [!!document.getElementById("elo-display"), typeof TBL, typeof TBL.t]; } catch (e) { return String(e); } }); 
  const label = await p.evaluate(() => document.getElementById("elo-reset") && document.getElementById("elo-reset").textContent);
  check(L + ": buton cu text tradus", !!label && label.length > 5 && !/^elo\./.test(label), label);
  await p.evaluate(() => document.getElementById("elo-reset").click());
  await p.waitForSelector("dialog.fff-dlg[open]", {timeout: 4000});
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  check(L + ": Anulare păstrează datele", await p.evaluate(() => !!localStorage.getItem("sah-fara-frontiere.playerELOMap") && !!localStorage.getItem("sah-fara-frontiere.gameStats")));
  await p.evaluate(() => document.getElementById("elo-reset").click());
  await p.waitForSelector("dialog.fff-dlg[open]");
  const bs = await p.$$("dialog.fff-dlg[open] button"); await bs[bs.length - 1].click(); await p.waitForTimeout(400);
  check(L + ": după confirmare: chei șterse", await p.evaluate(() => localStorage.getItem("sah-fara-frontiere.playerELOMap") === null && localStorage.getItem("sah-fara-frontiere.gameStats") === null));
  check(L + ": Elo revine la 1200 în afișaj", await p.evaluate(() => /1200/.test(document.getElementById("elo-display").textContent)));
  await ctx.close();
}
check("0 erori de pagină", errs.length === 0, errs);
await browser.close(); srv.close(); summary();
