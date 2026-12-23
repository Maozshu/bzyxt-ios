"use strict";
// Dump readable quest transcripts for a TaskID range.
// Usage: node story-transcript.js <from> <to> [outfile]
const fs = require("fs");
const path = require("path");

const cfg = path.join(__dirname, "../configs");
const task = JSON.parse(fs.readFileSync(path.join(cfg, "tasknew.json"), "utf8"));
const dialog = JSON.parse(fs.readFileSync(path.join(cfg, "dialog.json"), "utf8"));
const lang = JSON.parse(fs.readFileSync(path.join(cfg, "lang_zh.json"), "utf8"));
const npcs = JSON.parse(fs.readFileSync(path.join(cfg, "npc.json"), "utf8"));

function text(key) {
  if (key === undefined || key === null || key === "" || key === "0") return "";
  return String(lang[String(key)] || "");
}
function npcName(id) {
  const raw = String(id).split("_")[0];
  if (raw === "1000") return "旁白";
  const row = npcs[raw];
  if (!row) return "NPC" + raw;
  return text(row.NpcName) || "NPC" + raw;
}
function speaker(type, id) {
  const t = String(type);
  if (t === "0") return "主角";
  if (t === "1") return npcName(id);
  if (t === "2") return "系统";
  if (t === "9") return "旁白";
  return "[" + t + ":" + id + "]";
}
function talkLines(talkID, out) {
  const row = dialog[String(talkID)];
  if (!row) return;
  for (const part of String(row.Dialog || "").split("|")) {
    if (!part) continue;
    const bits = part.split(",");
    const who = speaker(bits[0], bits[1]);
    const line = text(bits[2]);
    if (!line) continue;
    out.push("  " + who + "：" + line);
  }
}

const from = Number(process.argv[2] || 0);
const to = Number(process.argv[3] || 99999999);
const outFile = process.argv[4];

const rows = Object.values(task)
  .filter((r) => r.TaskID >= from && r.TaskID <= to)
  .sort((a, b) => a.TaskID - b.TaskID);

const out = [];
for (const r of rows) {
  const title = text(r.TaskID) || "(无标题)";
  if (!title || title === "(无标题)") continue;
  const rawLines = [];
  for (const id of r.ReceiveDialog || []) talkLines(id, rawLines);
  for (const id of r.FinishDialog || []) talkLines(id, rawLines);
  if (r.UnfinishDialog) talkLines(r.UnfinishDialog, rawLines);
  const seen = new Set();
  const lines = [];
  for (const line of rawLines) {
    if (seen.has(line)) continue;
    seen.add(line);
    lines.push(line);
  }
  const record = text(r.Record);
  if (!lines.length && !record) continue;
  out.push("### " + r.TaskID + " " + title.replace(/（[^）]*任务[^）]*）/g, "").trim()
    + "  任务类型" + r.TaskType + "  发布:" + npcName(r.ReceiveNpc));
  if (record) out.push("  [记录] " + record);
  out.push(...lines);
  out.push("");
}

const body = out.join("\n");
if (outFile) {
  fs.writeFileSync(outFile, body, "utf8");
  console.log("saved", outFile, body.length, "chars,", rows.length, "tasks");
} else {
  console.log(body);
}
