const fs = require('fs');
const path = require('path');
const dir = __dirname;
const files = process.argv.slice(2);
let s = '';
for (const f of files) {
  s += `\n########## ${f} ##########\n`;
  const lines = fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = line.match(/^###\s+(\d+)\s+(.*)$/);
    if (m) { s += `\n@@ ${m[1]} ${m[2]}\n`; continue; }
    const rec = line.match(/^\s*\[记录\]\s*(.*)$/);
    if (rec) s += `  [记录] ${rec[1]}\n`;
  }
}
process.stdout.write(s);
