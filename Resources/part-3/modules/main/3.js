3: [ function(e, t, i) {
"use strict";
const r = e("inherits"), n = e("../base/reporter").Reporter, a = e("safer-buffer").Buffer;
function s(e, t) {
n.call(this, t);
if (a.isBuffer(e)) {
this.base = e;
this.offset = 0;
this.length = e.length;
} else this.error("Input not Buffer");
}
r(s, n);
i.DecoderBuffer = s;
s.isDecoderBuffer = function(e) {
return e instanceof s || "object" == typeof e && a.isBuffer(e.base) && "DecoderBuffer" === e.constructor.name && "number" == typeof e.offset && "number" == typeof e.length && "function" == typeof e.save && "function" == typeof e.restore && "function" == typeof e.isEmpty && "function" == typeof e.readUInt8 && "function" == typeof e.skip && "function" == typeof e.raw;
};
s.prototype.save = function() {
return {
offset: this.offset,
reporter: n.prototype.save.call(this)
};
};
s.prototype.restore = function(e) {
const t = new s(this.base);
t.offset = e.offset;
t.length = this.offset;
this.offset = e.offset;
n.prototype.restore.call(this, e.reporter);
return t;
};
s.prototype.isEmpty = function() {
return this.offset === this.length;
};
s.prototype.readUInt8 = function(e) {
return this.offset + 1 <= this.length ? this.base.readUInt8(this.offset++, !0) : this.error(e || "DecoderBuffer overrun");
};
s.prototype.skip = function(e, t) {
if (!(this.offset + e <= this.length)) return this.error(t || "DecoderBuffer overrun");
const i = new s(this.base);
i._reporterState = this._reporterState;
i.offset = this.offset;
i.length = this.offset + e;
this.offset += e;
return i;
};
s.prototype.raw = function(e) {
return this.base.slice(e ? e.offset : this.offset, this.length);
};
function o(e, t) {
if (Array.isArray(e)) {
this.length = 0;
this.value = e.map(function(e) {
o.isEncoderBuffer(e) || (e = new o(e, t));
this.length += e.length;
return e;
}, this);
} else if ("number" == typeof e) {
if (!(0 <= e && e <= 255)) return t.error("non-byte EncoderBuffer value");
this.value = e;
this.length = 1;
} else if ("string" == typeof e) {
this.value = e;
this.length = a.byteLength(e);
} else {
if (!a.isBuffer(e)) return t.error("Unsupported type: " + typeof e);
this.value = e;
this.length = e.length;
}
}
i.EncoderBuffer = o;
o.isEncoderBuffer = function(e) {
return e instanceof o || "object" == typeof e && "EncoderBuffer" === e.constructor.name && "number" == typeof e.length && "function" == typeof e.join;
};
o.prototype.join = function(e, t) {
e || (e = a.alloc(this.length));
t || (t = 0);
if (0 === this.length) return e;
if (Array.isArray(this.value)) this.value.forEach(function(i) {
i.join(e, t);
t += i.length;
}); else {
"number" == typeof this.value ? e[t] = this.value : "string" == typeof this.value ? e.write(this.value, t) : a.isBuffer(this.value) && this.value.copy(e, t);
t += this.length;
}
return e;
};
}, {
"../base/reporter": 6,
inherits: 138,
"safer-buffer": 183
} ],