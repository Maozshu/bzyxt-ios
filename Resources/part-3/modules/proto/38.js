38: [ function(e, r) {
r.exports = o;
var a = e(39);
function o(e, r) {
this.lo = e >>> 0;
this.hi = r >>> 0;
}
var t = o.zero = new o(0, 0);
t.toNumber = function() {
return 0;
};
t.zzEncode = t.zzDecode = function() {
return this;
};
t.length = function() {
return 1;
};
var n = o.zeroHash = "\0\0\0\0\0\0\0\0";
o.fromNumber = function(e) {
if (0 === e) return t;
var r = e < 0;
r && (e = -e);
var a = e >>> 0, n = (e - a) / 4294967296 >>> 0;
if (r) {
n = ~n >>> 0;
a = ~a >>> 0;
if (++a > 4294967295) {
a = 0;
++n > 4294967295 && (n = 0);
}
}
return new o(a, n);
};
o.from = function(e) {
if ("number" == typeof e) return o.fromNumber(e);
if (a.isString(e)) {
if (!a.Long) return o.fromNumber(parseInt(e, 10));
e = a.Long.fromString(e);
}
return e.low || e.high ? new o(e.low >>> 0, e.high >>> 0) : t;
};
o.prototype.toNumber = function(e) {
if (!e && this.hi >>> 31) {
var r = 1 + ~this.lo >>> 0, a = ~this.hi >>> 0;
r || (a = a + 1 >>> 0);
return -(r + 4294967296 * a);
}
return this.lo + 4294967296 * this.hi;
};
o.prototype.toLong = function(e) {
return a.Long ? new a.Long(0 | this.lo, 0 | this.hi, Boolean(e)) : {
low: 0 | this.lo,
high: 0 | this.hi,
unsigned: Boolean(e)
};
};
var s = String.prototype.charCodeAt;
o.fromHash = function(e) {
return e === n ? t : new o((s.call(e, 0) | s.call(e, 1) << 8 | s.call(e, 2) << 16 | s.call(e, 3) << 24) >>> 0, (s.call(e, 4) | s.call(e, 5) << 8 | s.call(e, 6) << 16 | s.call(e, 7) << 24) >>> 0);
};
o.prototype.toHash = function() {
return String.fromCharCode(255 & this.lo, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, 255 & this.hi, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24);
};
o.prototype.zzEncode = function() {
var e = this.hi >> 31;
this.hi = ((this.hi << 1 | this.lo >>> 31) ^ e) >>> 0;
this.lo = (this.lo << 1 ^ e) >>> 0;
return this;
};
o.prototype.zzDecode = function() {
var e = -(1 & this.lo);
this.lo = ((this.lo >>> 1 | this.hi << 31) ^ e) >>> 0;
this.hi = (this.hi >>> 1 ^ e) >>> 0;
return this;
};
o.prototype.length = function() {
var e = this.lo, r = (this.lo >>> 28 | this.hi << 4) >>> 0, a = this.hi >>> 24;
return 0 === a ? 0 === r ? e < 16384 ? e < 128 ? 1 : 2 : e < 2097152 ? 3 : 4 : r < 16384 ? r < 128 ? 5 : 6 : r < 2097152 ? 7 : 8 : a < 128 ? 9 : 10;
};
}, {
39: 39
} ],