27: [ function(e, r) {
r.exports = c;
var a, o = e(39), t = o.LongBits, n = o.utf8;
function s(e, r) {
return RangeError("index out of range: " + e.pos + " + " + (r || 1) + " > " + e.len);
}
function c(e) {
this.buf = e;
this.pos = 0;
this.len = e.length;
}
var i, l = "undefined" != typeof Uint8Array ? function(e) {
if (e instanceof Uint8Array || Array.isArray(e)) return new c(e);
throw Error("illegal buffer");
} : function(e) {
if (Array.isArray(e)) return new c(e);
throw Error("illegal buffer");
}, u = function() {
return o.Buffer ? function(e) {
return (c.create = function(e) {
return o.Buffer.isBuffer(e) ? new a(e) : l(e);
})(e);
} : l;
};
c.create = u();
c.prototype._slice = o.Array.prototype.subarray || o.Array.prototype.slice;
c.prototype.uint32 = (i = 4294967295, function() {
i = (127 & this.buf[this.pos]) >>> 0;
if (this.buf[this.pos++] < 128) return i;
i = (i | (127 & this.buf[this.pos]) << 7) >>> 0;
if (this.buf[this.pos++] < 128) return i;
i = (i | (127 & this.buf[this.pos]) << 14) >>> 0;
if (this.buf[this.pos++] < 128) return i;
i = (i | (127 & this.buf[this.pos]) << 21) >>> 0;
if (this.buf[this.pos++] < 128) return i;
i = (i | (15 & this.buf[this.pos]) << 28) >>> 0;
if (this.buf[this.pos++] < 128) return i;
if ((this.pos += 5) > this.len) {
this.pos = this.len;
throw s(this, 10);
}
return i;
});
c.prototype.int32 = function() {
return 0 | this.uint32();
};
c.prototype.sint32 = function() {
var e = this.uint32();
return e >>> 1 ^ -(1 & e) | 0;
};
function p() {
var e = new t(0, 0), r = 0;
if (!(this.len - this.pos > 4)) {
for (;r < 3; ++r) {
if (this.pos >= this.len) throw s(this);
e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * r) >>> 0;
if (this.buf[this.pos++] < 128) return e;
}
e.lo = (e.lo | (127 & this.buf[this.pos++]) << 7 * r) >>> 0;
return e;
}
for (;r < 4; ++r) {
e.lo = (e.lo | (127 & this.buf[this.pos]) << 7 * r) >>> 0;
if (this.buf[this.pos++] < 128) return e;
}
e.lo = (e.lo | (127 & this.buf[this.pos]) << 28) >>> 0;
e.hi = (e.hi | (127 & this.buf[this.pos]) >> 4) >>> 0;
if (this.buf[this.pos++] < 128) return e;
r = 0;
if (this.len - this.pos > 4) for (;r < 5; ++r) {
e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * r + 3) >>> 0;
if (this.buf[this.pos++] < 128) return e;
} else for (;r < 5; ++r) {
if (this.pos >= this.len) throw s(this);
e.hi = (e.hi | (127 & this.buf[this.pos]) << 7 * r + 3) >>> 0;
if (this.buf[this.pos++] < 128) return e;
}
throw Error("invalid varint encoding");
}
c.prototype.bool = function() {
return 0 !== this.uint32();
};
function d(e, r) {
return (e[r - 4] | e[r - 3] << 8 | e[r - 2] << 16 | e[r - 1] << 24) >>> 0;
}
c.prototype.fixed32 = function() {
if (this.pos + 4 > this.len) throw s(this, 4);
return d(this.buf, this.pos += 4);
};
c.prototype.sfixed32 = function() {
if (this.pos + 4 > this.len) throw s(this, 4);
return 0 | d(this.buf, this.pos += 4);
};
function m() {
if (this.pos + 8 > this.len) throw s(this, 8);
return new t(d(this.buf, this.pos += 4), d(this.buf, this.pos += 4));
}
c.prototype.float = function() {
if (this.pos + 4 > this.len) throw s(this, 4);
var e = o.float.readFloatLE(this.buf, this.pos);
this.pos += 4;
return e;
};
c.prototype.double = function() {
if (this.pos + 8 > this.len) throw s(this, 4);
var e = o.float.readDoubleLE(this.buf, this.pos);
this.pos += 8;
return e;
};
c.prototype.bytes = function() {
var e = this.uint32(), r = this.pos, a = this.pos + e;
if (a > this.len) throw s(this, e);
this.pos += e;
return Array.isArray(this.buf) ? this.buf.slice(r, a) : r === a ? new this.buf.constructor(0) : this._slice.call(this.buf, r, a);
};
c.prototype.string = function() {
var e = this.bytes();
return n.read(e, 0, e.length);
};
c.prototype.skip = function(e) {
if ("number" == typeof e) {
if (this.pos + e > this.len) throw s(this, e);
this.pos += e;
} else do {
if (this.pos >= this.len) throw s(this);
} while (128 & this.buf[this.pos++]);
return this;
};
c.prototype.skipType = function(e) {
switch (e) {
case 0:
this.skip();
break;

case 1:
this.skip(8);
break;

case 2:
this.skip(this.uint32());
break;

case 3:
for (;4 != (e = 7 & this.uint32()); ) this.skipType(e);
break;

case 5:
this.skip(4);
break;

default:
throw Error("invalid wire type " + e + " at offset " + this.pos);
}
return this;
};
c._configure = function(e) {
a = e;
c.create = u();
a._configure();
var r = o.Long ? "toLong" : "toNumber";
o.merge(c.prototype, {
int64: function() {
return p.call(this)[r](!1);
},
uint64: function() {
return p.call(this)[r](!0);
},
sint64: function() {
return p.call(this).zzDecode()[r](!1);
},
fixed64: function() {
return m.call(this)[r](!0);
},
sfixed64: function() {
return m.call(this)[r](!1);
}
});
};
}, {
39: 39
} ],