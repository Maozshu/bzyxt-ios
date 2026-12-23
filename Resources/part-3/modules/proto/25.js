25: [ function(e, r) {
r.exports = n;
var a = e(24);
((n.prototype = Object.create(a.prototype)).constructor = n).className = "OneOf";
var o = e(16), t = e(37);
function n(e, r, o, t) {
if (!Array.isArray(r)) {
o = r;
r = undefined;
}
a.call(this, e, o);
if (r !== undefined && !Array.isArray(r)) throw TypeError("fieldNames must be an Array");
this.oneof = r || [];
this.fieldsArray = [];
this.comment = t;
}
n.fromJSON = function(e, r) {
return new n(e, r.oneof, r.options, r.comment);
};
n.prototype.toJSON = function(e) {
var r = !!e && Boolean(e.keepComments);
return t.toObject([ "options", this.options, "oneof", this.oneof, "comment", r ? this.comment : undefined ]);
};
function s(e) {
if (e.parent) for (var r = 0; r < e.fieldsArray.length; ++r) e.fieldsArray[r].parent || e.parent.add(e.fieldsArray[r]);
}
n.prototype.add = function(e) {
if (!(e instanceof o)) throw TypeError("field must be a Field");
e.parent && e.parent !== this.parent && e.parent.remove(e);
this.oneof.push(e.name);
this.fieldsArray.push(e);
e.partOf = this;
s(this);
return this;
};
n.prototype.remove = function(e) {
if (!(e instanceof o)) throw TypeError("field must be a Field");
var r = this.fieldsArray.indexOf(e);
if (r < 0) throw Error(e + " is not a member of " + this);
this.fieldsArray.splice(r, 1);
(r = this.oneof.indexOf(e.name)) > -1 && this.oneof.splice(r, 1);
e.partOf = null;
return this;
};
n.prototype.onAdd = function(e) {
a.prototype.onAdd.call(this, e);
for (var r = 0; r < this.oneof.length; ++r) {
var o = e.get(this.oneof[r]);
if (o && !o.partOf) {
o.partOf = this;
this.fieldsArray.push(o);
}
}
s(this);
};
n.prototype.onRemove = function(e) {
for (var r, o = 0; o < this.fieldsArray.length; ++o) (r = this.fieldsArray[o]).parent && r.parent.remove(r);
a.prototype.onRemove.call(this, e);
};
n.d = function() {
for (var e = new Array(arguments.length), r = 0; r < arguments.length; ) e[r] = arguments[r++];
return function(r, a) {
t.decorateType(r.constructor).add(new n(a, e));
Object.defineProperty(r, a, {
get: t.oneOfGetter(e),
set: t.oneOfSetter(e)
});
};
};
}, {
16: 16,
24: 24,
37: 37
} ],