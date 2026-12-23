"use strict";
const path = require("path");
const fs = require("fs");

// Keep the offline server alive if a single request throws. A crash here would
// kill the whole Android process (node::Start exits with the JS exit code), so
// log the problem and keep serving; the client can retry the request.
process.on("uncaughtException", (err) => {
  console.error("[uncaught]", (err && err.stack) || err);
});
process.on("unhandledRejection", (err) => {
  console.error("[unhandled-rejection]", (err && err.stack) || err);
});

const dataDir = path.resolve(__dirname, "..", "data");
try { fs.mkdirSync(dataDir, { recursive: true }); } catch (e) {}
process.env.BZYXT_SAVE_FILE = process.env.BZYXT_SAVE_FILE || path.join(dataDir, "save.json");
process.env.PORT = process.env.PORT || "9898";
// 局域网对战需要其他设备能访问本机 9898；WebView 仍使用 127.0.0.1。
process.env.HOST = "0.0.0.0";
// Android release build: the local /cheat endpoint is dev-only and must not be
// reachable from the shipped APK.
process.env.BZYXT_RELEASE = "0"; // [CHEAT] enabled
require("./harness/server.js");
