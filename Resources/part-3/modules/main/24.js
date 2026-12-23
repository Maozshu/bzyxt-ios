24: [ function(e, t, i) {
var r = e("./modes"), n = e("./authCipher"), a = e("safe-buffer").Buffer, s = e("./streamCipher"), o = e("cipher-base"), c = e("./aes"), f = e("evp_bytestokey");
function h(e, t, i) {
o.call(this);
this._cache = new d();
this._cipher = new c.AES(t);
this._prev = a.from(i);
this._mode = e;
this._autopadding = !0;
}
e("inherits")(h, o);
h.prototype._update = function(e) {
this._cache.add(e);
for (var t, i, r = []; t = this._cache.get(); ) {
i = this._mode.encrypt(this, t);
r.push(i);
}
return a.concat(r);
};
var u = a.alloc(16, 16);
h.prototype._final = function() {
var e = this._cache.flush();
if (this._autopadding) {
e = this._mode.encrypt(this, e);
this._cipher.scrub();
return e;
}
if (!e.equals(u)) {
this._cipher.scrub();
throw new Error("data not multiple of block length");
}
};
h.prototype.setAutoPadding = function(e) {
this._autopadding = !!e;
return this;
};
function d() {
this.cache = a.allocUnsafe(0);
}
d.prototype.add = function(e) {
this.cache = a.concat([ this.cache, e ]);
};
d.prototype.get = function() {
if (this.cache.length > 15) {
var e = this.cache.slice(0, 16);
this.cache = this.cache.slice(16);
return e;
}
return null;
};
d.prototype.flush = function() {
for (var e = 16 - this.cache.length, t = a.allocUnsafe(e), i = -1; ++i < e; ) t.writeUInt8(e, i);
return a.concat([ this.cache, t ]);
};
function l(e, t, i) {
var o = r[e.toLowerCase()];
if (!o) throw new TypeError("invalid suite type");
"string" == typeof t && (t = a.from(t));
if (t.length !== o.key / 8) throw new TypeError("invalid key length " + t.length);
"string" == typeof i && (i = a.from(i));
if ("GCM" !== o.mode && i.length !== o.iv) throw new TypeError("invalid iv length " + i.length);
return "stream" === o.type ? new s(o.module, t, i) : "auth" === o.type ? new n(o.module, t, i) : new h(o.module, t, i);
}
i.createCipheriv = l;
i.createCipher = function(e, t) {
var i = r[e.toLowerCase()];
if (!i) throw new TypeError("invalid suite type");
var n = f(t, !1, i.key, i.iv);
return l(e, n.key, n.iv);
};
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