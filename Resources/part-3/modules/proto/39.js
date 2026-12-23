39: [ function(e, r, a) {
var o = a;
o.asPromise = e(1);
o.base64 = e(2);
o.EventEmitter = e(4);
o.float = e(6);
o.inquire = e(7);
o.utf8 = e(10);
o.pool = e(9);
o.LongBits = e(38);
o.isNode = Boolean("undefined" != typeof global && global && global.process && global.process.versions && global.process.versions.node);
o.global = o.isNode && global || "undefined" != typeof window && window || "undefined" != typeof self && self || this;
o.emptyArray = Object.freeze ? Object.freeze([]) : [];
o.emptyObject = Object.freeze ? Object.freeze({}) : {};
o.isInteger = Number.isInteger || function(e) {
return "number" == typeof e && isFinite(e) && Math.floor(e) === e;
};
o.isString = function(e) {
return "string" == typeof e || e instanceof String;
};
o.isObject = function(e) {
return e && "object" == typeof e;
};
o.isset = o.isSet = function(e, r) {
var a = e[r];
return !(null == a || !e.hasOwnProperty(r)) && ("object" != typeof a || (Array.isArray(a) ? a.length : Object.keys(a).length) > 0);
};
o.Buffer = function() {
try {
var e = o.inquire("buffer").Buffer;
return e.prototype.utf8Write ? e : null;
} catch (e) {
return null;
}
}();
o._Buffer_from = null;
o._Buffer_allocUnsafe = null;
o.newBuffer = function(e) {
return "number" == typeof e ? o.Buffer ? o._Buffer_allocUnsafe(e) : new o.Array(e) : o.Buffer ? o._Buffer_from(e) : "undefined" == typeof Uint8Array ? e : new Uint8Array(e);
};
o.Array = "undefined" != typeof Uint8Array ? Uint8Array : Array;
o.Long = o.global.dcodeIO && o.global.dcodeIO.Long || o.global.Long || o.inquire("long");
o.key2Re = /^true|false|0|1$/;
o.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
o.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
o.longToHash = function(e) {
return e ? o.LongBits.from(e).toHash() : o.LongBits.zeroHash;
};
o.longFromHash = function(e, r) {
var a = o.LongBits.fromHash(e);
return o.Long ? o.Long.fromBits(a.lo, a.hi, r) : a.toNumber(Boolean(r));
};
function t(e, r, a) {
for (var o = Object.keys(r), t = 0; t < o.length; ++t) e[o[t]] !== undefined && a || (e[o[t]] = r[o[t]]);
return e;
}
o.merge = t;
o.lcFirst = function(e) {
return e.charAt(0).toLowerCase() + e.substring(1);
};
function n(e) {
function r(e, a) {
if (!(this instanceof r)) return new r(e, a);
Object.defineProperty(this, "message", {
get: function() {
return e;
}
});
Error.captureStackTrace ? Error.captureStackTrace(this, r) : Object.defineProperty(this, "stack", {
value: new Error().stack || ""
});
a && t(this, a);
}
(r.prototype = Object.create(Error.prototype)).constructor = r;
Object.defineProperty(r.prototype, "name", {
get: function() {
return e;
}
});
r.prototype.toString = function() {
return this.name + ": " + this.message;
};
return r;
}
o.newError = n;
o.ProtocolError = n("ProtocolError");
o.oneOfGetter = function(e) {
for (var r = {}, a = 0; a < e.length; ++a) r[e[a]] = 1;
return function() {
for (var e = Object.keys(this), a = e.length - 1; a > -1; --a) if (1 === r[e[a]] && this[e[a]] !== undefined && null !== this[e[a]]) return e[a];
};
};
o.oneOfSetter = function(e) {
return function(r) {
for (var a = 0; a < e.length; ++a) e[a] !== r && delete this[e[a]];
};
};
o.toJSONOptions = {
longs: String,
enums: String,
bytes: String,
json: !0
};
o._configure = function() {
var e = o.Buffer;
if (e) {
o._Buffer_from = e.from !== Uint8Array.from && e.from || function(r, a) {
return new e(r, a);
};
o._Buffer_allocUnsafe = e.allocUnsafe || function(r) {
return new e(r);
};
} else o._Buffer_from = o._Buffer_allocUnsafe = null;
};
}, {
1: 1,
10: 10,
2: 2,
38: 38,
4: 4,
6: 6,
7: 7,
9: 9
} ],