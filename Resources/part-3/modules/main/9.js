9: [ function(e, t) {
"use strict";
const i = e("inherits"), r = e("bn.js"), n = e("../base/buffer").DecoderBuffer, a = e("../base/node"), s = e("../constants/der");
function o(e) {
this.enc = "der";
this.name = e.name;
this.entity = e;
this.tree = new c();
this.tree._init(e.body);
}
t.exports = o;
o.prototype.decode = function(e, t) {
n.isDecoderBuffer(e) || (e = new n(e, t));
return this.tree._decode(e, t);
};
function c(e) {
a.call(this, "der", e);
}
i(c, a);
c.prototype._peekTag = function(e, t, i) {
if (e.isEmpty()) return !1;
const r = e.save(), n = f(e, 'Failed to peek tag: "' + t + '"');
if (e.isError(n)) return n;
e.restore(r);
return n.tag === t || n.tagStr === t || n.tagStr + "of" === t || i;
};
c.prototype._decodeTag = function(e, t, i) {
const r = f(e, 'Failed to decode tag of "' + t + '"');
if (e.isError(r)) return r;
let n = h(e, r.primitive, 'Failed to get length of "' + t + '"');
if (e.isError(n)) return n;
if (!i && r.tag !== t && r.tagStr !== t && r.tagStr + "of" !== t) return e.error('Failed to match tag: "' + t + '"');
if (r.primitive || null !== n) return e.skip(n, 'Failed to match body of: "' + t + '"');
const a = e.save(), s = this._skipUntilEnd(e, 'Failed to skip indefinite length body: "' + this.tag + '"');
if (e.isError(s)) return s;
n = e.offset - a.offset;
e.restore(a);
return e.skip(n, 'Failed to match body of: "' + t + '"');
};
c.prototype._skipUntilEnd = function(e, t) {
for (;;) {
const i = f(e, t);
if (e.isError(i)) return i;
const r = h(e, i.primitive, t);
if (e.isError(r)) return r;
let n;
n = i.primitive || null !== r ? e.skip(r) : this._skipUntilEnd(e, t);
if (e.isError(n)) return n;
if ("end" === i.tagStr) break;
}
};
c.prototype._decodeList = function(e, t, i, r) {
const n = [];
for (;!e.isEmpty(); ) {
const t = this._peekTag(e, "end");
if (e.isError(t)) return t;
const a = i.decode(e, "der", r);
if (e.isError(a) && t) break;
n.push(a);
}
return n;
};
c.prototype._decodeStr = function(e, t) {
if ("bitstr" === t) {
const t = e.readUInt8();
return e.isError(t) ? t : {
unused: t,
data: e.raw()
};
}
if ("bmpstr" === t) {
const t = e.raw();
if (t.length % 2 == 1) return e.error("Decoding of string type: bmpstr length mismatch");
let i = "";
for (let e = 0; e < t.length / 2; e++) i += String.fromCharCode(t.readUInt16BE(2 * e));
return i;
}
if ("numstr" === t) {
const t = e.raw().toString("ascii");
return this._isNumstr(t) ? t : e.error("Decoding of string type: numstr unsupported characters");
}
if ("octstr" === t) return e.raw();
if ("objDesc" === t) return e.raw();
if ("printstr" === t) {
const t = e.raw().toString("ascii");
return this._isPrintstr(t) ? t : e.error("Decoding of string type: printstr unsupported characters");
}
return /str$/.test(t) ? e.raw().toString() : e.error("Decoding of string type: " + t + " unsupported");
};
c.prototype._decodeObjid = function(e, t, i) {
let r;
const n = [];
let a = 0, s = 0;
for (;!e.isEmpty(); ) {
a <<= 7;
a |= 127 & (s = e.readUInt8());
if (0 == (128 & s)) {
n.push(a);
a = 0;
}
}
128 & s && n.push(a);
const o = n[0] / 40 | 0, c = n[0] % 40;
r = i ? n : [ o, c ].concat(n.slice(1));
if (t) {
let e = t[r.join(" ")];
void 0 === e && (e = t[r.join(".")]);
void 0 !== e && (r = e);
}
return r;
};
c.prototype._decodeTime = function(e, t) {
const i = e.raw().toString();
let r, n, a, s, o, c;
if ("gentime" === t) {
r = 0 | i.slice(0, 4);
n = 0 | i.slice(4, 6);
a = 0 | i.slice(6, 8);
s = 0 | i.slice(8, 10);
o = 0 | i.slice(10, 12);
c = 0 | i.slice(12, 14);
} else {
if ("utctime" !== t) return e.error("Decoding " + t + " time is not supported yet");
r = 0 | i.slice(0, 2);
n = 0 | i.slice(2, 4);
a = 0 | i.slice(4, 6);
s = 0 | i.slice(6, 8);
o = 0 | i.slice(8, 10);
c = 0 | i.slice(10, 12);
r = r < 70 ? 2e3 + r : 1900 + r;
}
return Date.UTC(r, n - 1, a, s, o, c, 0);
};
c.prototype._decodeNull = function() {
return null;
};
c.prototype._decodeBool = function(e) {
const t = e.readUInt8();
return e.isError(t) ? t : 0 !== t;
};
c.prototype._decodeInt = function(e, t) {
const i = e.raw();
let n = new r(i);
t && (n = t[n.toString(10)] || n);
return n;
};
c.prototype._use = function(e, t) {
"function" == typeof e && (e = e(t));
return e._getDecoder("der").tree;
};
function f(e, t) {
let i = e.readUInt8(t);
if (e.isError(i)) return i;
const r = s.tagClass[i >> 6], n = 0 == (32 & i);
if (31 == (31 & i)) {
let r = i;
i = 0;
for (;128 == (128 & r); ) {
r = e.readUInt8(t);
if (e.isError(r)) return r;
i <<= 7;
i |= 127 & r;
}
} else i &= 31;
return {
cls: r,
primitive: n,
tag: i,
tagStr: s.tag[i]
};
}
function h(e, t, i) {
let r = e.readUInt8(i);
if (e.isError(r)) return r;
if (!t && 128 === r) return null;
if (0 == (128 & r)) return r;
const n = 127 & r;
if (n > 4) return e.error("length octect is too long");
r = 0;
for (let t = 0; t < n; t++) {
r <<= 8;
const t = e.readUInt8(i);
if (e.isError(t)) return t;
r |= t;
}
return r;
}
}, {
"../base/buffer": 3,
"../base/node": 5,
"../constants/der": 7,
"bn.js": 15,
inherits: 138
} ],