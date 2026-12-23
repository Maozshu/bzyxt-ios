38: [ function(e, t) {
var i = e("cipher-base"), r = e("des.js"), n = e("inherits"), a = e("safe-buffer").Buffer, s = {
"des-ede3-cbc": r.CBC.instantiate(r.EDE),
"des-ede3": r.EDE,
"des-ede-cbc": r.CBC.instantiate(r.EDE),
"des-ede": r.EDE,
"des-cbc": r.CBC.instantiate(r.DES),
"des-ecb": r.DES
};
s.des = s["des-cbc"];
s.des3 = s["des-ede3-cbc"];
t.exports = o;
n(o, i);
function o(e) {
i.call(this);
var t, r = e.mode.toLowerCase(), n = s[r];
t = e.decrypt ? "decrypt" : "encrypt";
var o = e.key;
a.isBuffer(o) || (o = a.from(o));
"des-ede" !== r && "des-ede-cbc" !== r || (o = a.concat([ o, o.slice(0, 8) ]));
var c = e.iv;
a.isBuffer(c) || (c = a.from(c));
this._des = n.create({
key: o,
iv: c,
type: t
});
}
o.prototype._update = function(e) {
return a.from(this._des.update(e));
};
o.prototype._final = function() {
return a.from(this._des.final());
};
}, {
"cipher-base": 67,
"des.js": 76,
inherits: 138,
"safe-buffer": 182
} ],