12: [ function(e, t) {
"use strict";
const i = e("inherits"), r = e("safer-buffer").Buffer, n = e("../base/node"), a = e("../constants/der");
function s(e) {
this.enc = "der";
this.name = e.name;
this.entity = e;
this.tree = new o();
this.tree._init(e.body);
}
t.exports = s;
s.prototype.encode = function(e, t) {
return this.tree._encode(e, t).join();
};
function o(e) {
n.call(this, "der", e);
}
i(o, n);
o.prototype._encodeComposite = function(e, t, i, n) {
const a = f(e, t, i, this.reporter);
if (n.length < 128) {
const e = r.alloc(2);
e[0] = a;
e[1] = n.length;
return this._createEncoderBuffer([ e, n ]);
}
let s = 1;
for (let e = n.length; e >= 256; e >>= 8) s++;
const o = r.alloc(2 + s);
o[0] = a;
o[1] = 128 | s;
for (let e = 1 + s, t = n.length; t > 0; e--, t >>= 8) o[e] = 255 & t;
return this._createEncoderBuffer([ o, n ]);
};
o.prototype._encodeStr = function(e, t) {
if ("bitstr" === t) return this._createEncoderBuffer([ 0 | e.unused, e.data ]);
if ("bmpstr" === t) {
const t = r.alloc(2 * e.length);
for (let i = 0; i < e.length; i++) t.writeUInt16BE(e.charCodeAt(i), 2 * i);
return this._createEncoderBuffer(t);
}
return "numstr" === t ? this._isNumstr(e) ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: numstr supports only digits and space") : "printstr" === t ? this._isPrintstr(e) ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: printstr supports only latin upper and lower case letters, digits, space, apostrophe, left and rigth parenthesis, plus sign, comma, hyphen, dot, slash, colon, equal sign, question mark") : /str$/.test(t) ? this._createEncoderBuffer(e) : "objDesc" === t ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: " + t + " unsupported");
};
o.prototype._encodeObjid = function(e, t, i) {
if ("string" == typeof e) {
if (!t) return this.reporter.error("string objid given, but no values map found");
if (!t.hasOwnProperty(e)) return this.reporter.error("objid not found in values map");
e = t[e].split(/[\s.]+/g);
for (let t = 0; t < e.length; t++) e[t] |= 0;
} else if (Array.isArray(e)) {
e = e.slice();
for (let t = 0; t < e.length; t++) e[t] |= 0;
}
if (!Array.isArray(e)) return this.reporter.error("objid() should be either array or string, got: " + JSON.stringify(e));
if (!i) {
if (e[1] >= 40) return this.reporter.error("Second objid identifier OOB");
e.splice(0, 2, 40 * e[0] + e[1]);
}
let n = 0;
for (let t = 0; t < e.length; t++) {
let i = e[t];
for (n++; i >= 128; i >>= 7) n++;
}
const a = r.alloc(n);
let s = a.length - 1;
for (let t = e.length - 1; t >= 0; t--) {
let i = e[t];
a[s--] = 127 & i;
for (;(i >>= 7) > 0; ) a[s--] = 128 | 127 & i;
}
return this._createEncoderBuffer(a);
};
function c(e) {
return e < 10 ? "0" + e : e;
}
o.prototype._encodeTime = function(e, t) {
let i;
const r = new Date(e);
"gentime" === t ? i = [ c(r.getUTCFullYear()), c(r.getUTCMonth() + 1), c(r.getUTCDate()), c(r.getUTCHours()), c(r.getUTCMinutes()), c(r.getUTCSeconds()), "Z" ].join("") : "utctime" === t ? i = [ c(r.getUTCFullYear() % 100), c(r.getUTCMonth() + 1), c(r.getUTCDate()), c(r.getUTCHours()), c(r.getUTCMinutes()), c(r.getUTCSeconds()), "Z" ].join("") : this.reporter.error("Encoding " + t + " time is not supported yet");
return this._encodeStr(i, "octstr");
};
o.prototype._encodeNull = function() {
return this._createEncoderBuffer("");
};
o.prototype._encodeInt = function(e, t) {
if ("string" == typeof e) {
if (!t) return this.reporter.error("String int or enum given, but no values map");
if (!t.hasOwnProperty(e)) return this.reporter.error("Values map doesn't contain: " + JSON.stringify(e));
e = t[e];
}
if ("number" != typeof e && !r.isBuffer(e)) {
const t = e.toArray();
!e.sign && 128 & t[0] && t.unshift(0);
e = r.from(t);
}
if (r.isBuffer(e)) {
let t = e.length;
0 === e.length && t++;
const i = r.alloc(t);
e.copy(i);
0 === e.length && (i[0] = 0);
return this._createEncoderBuffer(i);
}
if (e < 128) return this._createEncoderBuffer(e);
if (e < 256) return this._createEncoderBuffer([ 0, e ]);
let i = 1;
for (let t = e; t >= 256; t >>= 8) i++;
const n = new Array(i);
for (let t = n.length - 1; t >= 0; t--) {
n[t] = 255 & e;
e >>= 8;
}
128 & n[0] && n.unshift(0);
return this._createEncoderBuffer(r.from(n));
};
o.prototype._encodeBool = function(e) {
return this._createEncoderBuffer(e ? 255 : 0);
};
o.prototype._use = function(e, t) {
"function" == typeof e && (e = e(t));
return e._getEncoder("der").tree;
};
o.prototype._skipDefault = function(e, t, i) {
const r = this._baseState;
let n;
if (null === r.default) return !1;
const a = e.join();
void 0 === r.defaultBuffer && (r.defaultBuffer = this._encodeValue(r.default, t, i).join());
if (a.length !== r.defaultBuffer.length) return !1;
for (n = 0; n < a.length; n++) if (a[n] !== r.defaultBuffer[n]) return !1;
return !0;
};
function f(e, t, i, r) {
let n;
"seqof" === e ? e = "seq" : "setof" === e && (e = "set");
if (a.tagByName.hasOwnProperty(e)) n = a.tagByName[e]; else {
if ("number" != typeof e || (0 | e) !== e) return r.error("Unknown tag: " + e);
n = e;
}
if (n >= 31) return r.error("Multi-octet tag encoding unsupported");
t || (n |= 32);
return n | a.tagClassByName[i || "universal"] << 6;
}
}, {
"../base/node": 5,
"../constants/der": 7,
inherits: 138,
"safer-buffer": 183
} ],