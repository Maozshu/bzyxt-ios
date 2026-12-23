23: [ function(e, t, i) {
var r = e("./authCipher"), n = e("safe-buffer").Buffer, a = e("./modes"), s = e("./streamCipher"), o = e("cipher-base"), c = e("./aes"), f = e("evp_bytestokey");
function h(e, t, i) {
o.call(this);
this._cache = new u();
this._last = void 0;
this._cipher = new c.AES(t);
this._prev = n.from(i);
this._mode = e;
this._autopadding = !0;
}
e("inherits")(h, o);
h.prototype._update = function(e) {
this._cache.add(e);
for (var t, i, r = []; t = this._cache.get(this._autopadding); ) {
i = this._mode.decrypt(this, t);
r.push(i);
}
return n.concat(r);
};
h.prototype._final = function() {
var e = this._cache.flush();
if (this._autopadding) return d(this._mode.decrypt(this, e));
if (e) throw new Error("data not multiple of block length");
};
h.prototype.setAutoPadding = function(e) {
this._autopadding = !!e;
return this;
};
function u() {
this.cache = n.allocUnsafe(0);
}
u.prototype.add = function(e) {
this.cache = n.concat([ this.cache, e ]);
};
u.prototype.get = function(e) {
var t;
if (e) {
if (this.cache.length > 16) {
t = this.cache.slice(0, 16);
this.cache = this.cache.slice(16);
return t;
}
} else if (this.cache.length >= 16) {
t = this.cache.slice(0, 16);
this.cache = this.cache.slice(16);
return t;
}
return null;
};
u.prototype.flush = function() {
if (this.cache.length) return this.cache;
};
function d(e) {
var t = e[15];
if (t < 1 || t > 16) throw new Error("unable to decrypt data");
for (var i = -1; ++i < t; ) if (e[i + (16 - t)] !== t) throw new Error("unable to decrypt data");
if (16 !== t) return e.slice(0, 16 - t);
}
function l(e, t, i) {
var o = a[e.toLowerCase()];
if (!o) throw new TypeError("invalid suite type");
"string" == typeof i && (i = n.from(i));
if ("GCM" !== o.mode && i.length !== o.iv) throw new TypeError("invalid iv length " + i.length);
"string" == typeof t && (t = n.from(t));
if (t.length !== o.key / 8) throw new TypeError("invalid key length " + t.length);
return "stream" === o.type ? new s(o.module, t, i, !0) : "auth" === o.type ? new r(o.module, t, i, !0) : new h(o.module, t, i);
}
i.createDecipher = function(e, t) {
var i = a[e.toLowerCase()];
if (!i) throw new TypeError("invalid suite type");
var r = f(t, !1, i.key, i.iv);
return l(e, r.key, r.iv);
};
i.createDecipheriv = l;
}, {
"./aes": 20,
"./authCipher": 21,
"./modes": 33,
"./streamCipher": 36,
"cipher-base": 67,
evp_bytestokey: 105,
inherits: 138,
"safe-buffer": 182
} ],