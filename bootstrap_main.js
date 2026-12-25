"use strict";
// iOS bootstrap: locate part zips in App Bundle, unpack to Documents/nodejs-project, then boot original main.js
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

function unpackZip(zipPath, destDir) {
  const buf = fs.readFileSync(zipPath);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("EOCD not found: " + zipPath);
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const lho = buf.readUInt32LE(off + 42);
    const name = buf.toString("utf8", off + 46, off + 46 + nameLen);
    off += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith("/")) continue;
    const localNameLen = buf.readUInt16LE(lho + 26);
    const localExtraLen = buf.readUInt16LE(lho + 28);
    const dataStart = lho + 30 + localNameLen + localExtraLen;
    const raw = buf.slice(dataStart, dataStart + csize);
    const data = method === 8 ? zlib.inflateRawSync(raw) : raw;
    const target = path.join(destDir, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, data);
  }
}

// process.execPath = .../BzyxtIOS.app/BzyxtIOS，其同级的 nodejs-project/parts 即资源
const appBundle = path.dirname(process.execPath || "");
const candidates = [
  process.env.BZYXT_PARTS_DIR,
  path.join(appBundle, "nodejs-project", "parts"),
  path.join(appBundle, "parts"),
  path.resolve(__dirname, "parts"),
].filter(Boolean);
const parts = candidates.find((p) => fs.existsSync(path.join(p, "part-1.zip")) ||
                                      fs.existsSync(path.join(p, "part-3.zip")));
const marker = path.join(__dirname, ".unpacked");
try {
  if (!parts) throw new Error("parts dir not found; tried " + candidates.join(", "));
  if (!fs.existsSync(marker)) {
    for (const i of [1, 2, 3]) {
      const zp = path.join(parts, "part-" + i + ".zip");
      console.log("[iOS] unpacking " + zp);
      unpackZip(zp, __dirname);
    }
    fs.writeFileSync(marker, "ok");
  }
  require(path.join(__dirname, "main.js"));
} catch (e) {
  console.error("[iOS] bootstrap failed:", e && e.stack || e);
  process.exit(1);
}
