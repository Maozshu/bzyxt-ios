67: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = e("stream").Transform, n = e("string_decoder").StringDecoder;
function a(e) {
r.call(this);
this.hashMode = "string" == typeof e;
this.hashMode ? this[e] = this._finalOrDigest : this.final = this._finalOrDigest;
if (this._final) {
this.__final = this._final;
this._final = null;
}
this._decoder = null;
this._encoding = null;
}
e("inherits")(a, r);
a.prototype.update = function(e, t, r) {
"string" == typeof e && (e = i.from(e, t));
var n = this._update(e);
if (this.hashMode) return this;
r && (n = this._toString(n, r));
return n;
};
a.prototype.setAutoPadding = function() {};
a.prototype.getAuthTag = function() {
throw new Error("trying to get auth tag in unsupported state");
};
a.prototype.setAuthTag = function() {
throw new Error("trying to set auth tag in unsupported state");
};
a.prototype.setAAD = function() {
throw new Error("trying to set aad in unsupported state");
};
a.prototype._transform = function(e, t, i) {
var r;
try {
this.hashMode ? this._update(e) : this.push(this._update(e));
} catch (e) {
r = e;
} finally {
i(r);
}
};
a.prototype._flush = function(e) {
var t;
try {
this.push(this.__final());
} catch (e) {
t = e;
}
e(t);
};
a.prototype._finalOrDigest = function(e) {
var t = this.__final() || i.alloc(0);
e && (t = this._toString(t, e, !0));
return t;
};
a.prototype._toString = function(e, t, i) {
if (!this._decoder) {
this._decoder = new n(t);
this._encoding = t;
}
if (this._encoding !== t) throw new Error("can't switch encodings");
var r = this._decoder.write(e);
i && (r += this._decoder.end());
return r;
};
t.exports = a;
}, {
inherits: 138,
"safe-buffer": 182,
stream: 192,
string_decoder: 193
} ],