44: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = e("create-hash"), n = e("readable-stream"), a = e("inherits"), s = e("./sign"), o = e("./verify"), c = e("./algorithms.json");
Object.keys(c).forEach(function(e) {
c[e].id = i.from(c[e].id, "hex");
c[e.toLowerCase()] = c[e];
});
function f(e) {
n.Writable.call(this);
var t = c[e];
if (!t) throw new Error("Unknown message digest");
this._hashType = t.hash;
this._hash = r(t.hash);
this._tag = t.id;
this._signType = t.sign;
}
a(f, n.Writable);
f.prototype._write = function(e, t, i) {
this._hash.update(e);
i();
};
f.prototype.update = function(e, t) {
"string" == typeof e && (e = i.from(e, t));
this._hash.update(e);
return this;
};
f.prototype.sign = function(e, t) {
this.end();
var i = this._hash.digest(), r = s(i, e, this._hashType, this._signType, this._tag);
return t ? r.toString(t) : r;
};
function h(e) {
n.Writable.call(this);
var t = c[e];
if (!t) throw new Error("Unknown message digest");
this._hash = r(t.hash);
this._tag = t.id;
this._signType = t.sign;
}
a(h, n.Writable);
h.prototype._write = function(e, t, i) {
this._hash.update(e);
i();
};
h.prototype.update = function(e, t) {
"string" == typeof e && (e = i.from(e, t));
this._hash.update(e);
return this;
};
h.prototype.verify = function(e, t, r) {
"string" == typeof t && (t = i.from(t, r));
this.end();
var n = this._hash.digest();
return o(t, n, e, this._signType, this._tag);
};
function u(e) {
return new f(e);
}
function d(e) {
return new h(e);
}
t.exports = {
Sign: u,
Verify: d,
createSign: u,
createVerify: d
};
}, {
"./algorithms.json": 42,
"./sign": 45,
"./verify": 46,
"create-hash": 71,
inherits: 138,
"readable-stream": 61,
"safe-buffer": 62
} ],