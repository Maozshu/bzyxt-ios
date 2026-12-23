20: [ function(e, r) {
r.exports = n;
var a = e(16);
((n.prototype = Object.create(a.prototype)).constructor = n).className = "MapField";
var o = e(36), t = e(37);
function n(e, r, o, n, s, c) {
a.call(this, e, r, n, undefined, undefined, s, c);
if (!t.isString(o)) throw TypeError("keyType must be a string");
this.keyType = o;
this.resolvedKeyType = null;
this.map = !0;
}
n.fromJSON = function(e, r) {
return new n(e, r.id, r.keyType, r.type, r.options, r.comment);
};
n.prototype.toJSON = function(e) {
var r = !!e && Boolean(e.keepComments);
return t.toObject([ "keyType", this.keyType, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", r ? this.comment : undefined ]);
};
n.prototype.resolve = function() {
if (this.resolved) return this;
if (o.mapKey[this.keyType] === undefined) throw Error("invalid key type: " + this.keyType);
return a.prototype.resolve.call(this);
};
n.d = function(e, r, a) {
"function" == typeof a ? a = t.decorateType(a).name : a && "object" == typeof a && (a = t.decorateEnum(a).name);
return function(o, s) {
t.decorateType(o.constructor).add(new n(s, e, r, a));
};
};
}, {
16: 16,
36: 36,
37: 37
} ],