11: [ function(e, t) {
"use strict";
const i = e("inherits"), r = e("safer-buffer").Buffer, n = e("./der");
function a(e) {
n.call(this, e);
this.enc = "pem";
}
i(a, n);
t.exports = a;
a.prototype.decode = function(e, t) {
const i = e.toString().split(/[\r\n]+/g), a = t.label.toUpperCase(), s = /^-----(BEGIN|END) ([^-]+)-----$/;
let o = -1, c = -1;
for (let e = 0; e < i.length; e++) {
const t = i[e].match(s);
if (null !== t && t[2] === a) {
if (-1 !== o) {
if ("END" !== t[1]) break;
c = e;
break;
}
if ("BEGIN" !== t[1]) break;
o = e;
}
}
if (-1 === o || -1 === c) throw new Error("PEM section not found for: " + a);
const f = i.slice(o + 1, c).join("");
f.replace(/[^a-z0-9+/=]+/gi, "");
const h = r.from(f, "base64");
return n.prototype.decode.call(this, h, t);
};
}, {
"./der": 9,
inherits: 138,
"safer-buffer": 183
} ],