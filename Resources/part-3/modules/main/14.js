14: [ function(e, t) {
"use strict";
const i = e("inherits"), r = e("./der");
function n(e) {
r.call(this, e);
this.enc = "pem";
}
i(n, r);
t.exports = n;
n.prototype.encode = function(e, t) {
const i = r.prototype.encode.call(this, e).toString("base64"), n = [ "-----BEGIN " + t.label + "-----" ];
for (let e = 0; e < i.length; e += 64) n.push(i.slice(e, e + 64));
n.push("-----END " + t.label + "-----");
return n.join("\n");
};
}, {
"./der": 12,
inherits: 138
} ],