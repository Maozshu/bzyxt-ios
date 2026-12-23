15: [ function(e, r) {
r.exports = n;
var a = e(24);
((n.prototype = Object.create(a.prototype)).constructor = n).className = "Enum";
var o = e(23), t = e(37);
function n(e, r, o, t, n) {
a.call(this, e, o);
if (r && "object" != typeof r) throw TypeError("values must be an object");
this.valuesById = {};
this.values = Object.create(this.valuesById);
this.comment = t;
this.comments = n || {};
this.reserved = undefined;
if (r) for (var s = Object.keys(r), c = 0; c < s.length; ++c) "number" == typeof r[s[c]] && (this.valuesById[this.values[s[c]] = r[s[c]]] = s[c]);
}
n.fromJSON = function(e, r) {
var a = new n(e, r.values, r.options, r.comment, r.comments);
a.reserved = r.reserved;
return a;
};
n.prototype.toJSON = function(e) {
var r = !!e && Boolean(e.keepComments);
return t.toObject([ "options", this.options, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, "comment", r ? this.comment : undefined, "comments", r ? this.comments : undefined ]);
};
n.prototype.add = function(e, r, a) {
if (!t.isString(e)) throw TypeError("name must be a string");
if (!t.isInteger(r)) throw TypeError("id must be an integer");
if (this.values[e] !== undefined) throw Error("duplicate name '" + e + "' in " + this);
if (this.isReservedId(r)) throw Error("id " + r + " is reserved in " + this);
if (this.isReservedName(e)) throw Error("name '" + e + "' is reserved in " + this);
if (this.valuesById[r] !== undefined) {
if (!this.options || !this.options.allow_alias) throw Error("duplicate id " + r + " in " + this);
this.values[e] = r;
} else this.valuesById[this.values[e] = r] = e;
this.comments[e] = a || null;
return this;
};
n.prototype.remove = function(e) {
if (!t.isString(e)) throw TypeError("name must be a string");
var r = this.values[e];
if (null == r) throw Error("name '" + e + "' does not exist in " + this);
delete this.valuesById[r];
delete this.values[e];
delete this.comments[e];
return this;
};
n.prototype.isReservedId = function(e) {
return o.isReservedId(this.reserved, e);
};
n.prototype.isReservedName = function(e) {
return o.isReservedName(this.reserved, e);
};
}, {
23: 23,
24: 24,
37: 37
} ],