const fs = require('fs');
const path = require('path');
const dir = __dirname;
const files = process.argv.slice(2);
let s = '';
for (const f of files) {
  s += `\n########## ${f} ##########\n`;
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  const lines = text.split(/\r?\n/);
  let cur = null;
  for (const line of lines) {
    const m = line.match(/^###\s+(\d+)\s+(.*)$/);
    if (m) {
      if (cur) s += cur;
      cur = `\n@@ ${m[1]} ${m[2]}\n`;
      continue;
    }
    if (!cur) continue;
    const rec = line.match(/^\s*\[记录\]\s*(.*)$/);
    if (rec) { cur += `  [记录] ${rec[1]}\n`; continue; }
    if (/^\s{2}\S/.test(line)) {
      const n = (cur.match(/^  (?!\[记录\])/gm) || []).length;
      if (n < 2) cur += `  ${line.trim()}\n`;
    }
  }
  if (cur) s += cur;
}
process.stdout.write(s);
