99: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("../utils"), n = r.assert, a = r.cachedProperty, s = r.parseBytes;
function o(e, t) {
this.eddsa = e;
"object" != typeof t && (t = s(t));
Array.isArray(t) && (t = {
R: t.slice(0, e.encodingLength),
S: t.slice(e.encodingLength)
});
n(t.R && t.S, "Signature without R or S");
e.isPoint(t.R) && (this._R = t.R);
t.S instanceof i && (this._S = t.S);
this._Rencoded = Array.isArray(t.R) ? t.R : t.Rencoded;
this._Sencoded = Array.isArray(t.S) ? t.S : t.Sencoded;
}
a(o, "S", function() {
return this.eddsa.decodeInt(this.Sencoded());
});
a(o, "R", function() {
return this.eddsa.decodePoint(this.Rencoded());
});
a(o, "Rencoded", function() {
return this.eddsa.encodePoint(this.R());
});
a(o, "Sencoded", function() {
return this.eddsa.encodeInt(this.S());
});
o.prototype.toBytes = function() {
return this.Rencoded().concat(this.Sencoded());
};
o.prototype.toHex = function() {
return r.encode(this.toBytes(), "hex").toUpperCase();
};
t.exports = o;
}, {
"../utils": 101,
"bn.js": 102
} ],