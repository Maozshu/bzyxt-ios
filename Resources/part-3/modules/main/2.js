2: [ function(e, t, i) {
"use strict";
const r = e("./encoders"), n = e("./decoders"), a = e("inherits");
i.define = function(e, t) {
return new s(e, t);
};
function s(e, t) {
this.name = e;
this.body = t;
this.decoders = {};
this.encoders = {};
}
s.prototype._createNamed = function(e) {
const t = this.name;
function i(e) {
this._initNamed(e, t);
}
a(i, e);
i.prototype._initNamed = function(t, i) {
e.call(this, t, i);
};
return new i(this);
};
s.prototype._getDecoder = function(e) {
e = e || "der";
this.decoders.hasOwnProperty(e) || (this.decoders[e] = this._createNamed(n[e]));
return this.decoders[e];
};
s.prototype.decode = function(e, t, i) {
return this._getDecoder(t).decode(e, i);
};
s.prototype._getEncoder = function(e) {
e = e || "der";
this.encoders.hasOwnProperty(e) || (this.encoders[e] = this._createNamed(r[e]));
return this.encoders[e];
};
s.prototype.encode = function(e, t, i) {
return this._getEncoder(t).encode(e, i);
};
}, {
"./decoders": 10,
"./encoders": 13,
inherits: 138
} ],