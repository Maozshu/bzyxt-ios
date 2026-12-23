16: [ function(e, r) {
r.exports = i;
var a = e(24);
((i.prototype = Object.create(a.prototype)).constructor = i).className = "Field";
var o, t = e(15), n = e(36), s = e(37), c = /^required|optional|repeated$/;
i.fromJSON = function(e, r) {
return new i(e, r.id, r.type, r.rule, r.extend, r.options, r.comment);
};
function i(e, r, o, t, i, l, u) {
if (s.isObject(t)) {
u = i;
l = t;
t = i = undefined;
} else if (s.isObject(i)) {
u = l;
l = i;
i = undefined;
}
a.call(this, e, l);
if (!s.isInteger(r) || r < 0) throw TypeError("id must be a non-negative integer");
if (!s.isString(o)) throw TypeError("type must be a string");
if (t !== undefined && !c.test(t = t.toString().toLowerCase())) throw TypeError("rule must be a string rule");
if (i !== undefined && !s.isString(i)) throw TypeError("extend must be a string");
this.rule = t && "optional" !== t ? t : undefined;
this.type = o;
this.id = r;
this.extend = i || undefined;
this.required = "required" === t;
this.optional = !this.required;
this.repeated = "repeated" === t;
this.map = !1;
this.message = null;
this.partOf = null;
this.typeDefault = null;
this.defaultValue = null;
this.long = !!s.Long && n.long[o] !== undefined;
this.bytes = "bytes" === o;
this.resolvedType = null;
this.extensionField = null;
this.declaringField = null;
this._packed = null;
this.comment = u;
}
Object.defineProperty(i.prototype, "packed", {
get: function() {
null === this._packed && (this._packed = !1 !== this.getOption("packed"));
return this._packed;
}
});
i.prototype.setOption = function(e, r, o) {
"packed" === e && (this._packed = null);
return a.prototype.setOption.call(this, e, r, o);
};
i.prototype.toJSON = function(e) {
var r = !!e && Boolean(e.keepComments);
return s.toObject([ "rule", "optional" !== this.rule && this.rule || undefined, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", r ? this.comment : undefined ]);
};
i.prototype.resolve = function() {
if (this.resolved) return this;
if ((this.typeDefault = n.defaults[this.type]) === undefined) {
this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type);
this.resolvedType instanceof o ? this.typeDefault = null : this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0]];
}
if (this.options && null != this.options.default) {
this.typeDefault = this.options.default;
this.resolvedType instanceof t && "string" == typeof this.typeDefault && (this.typeDefault = this.resolvedType.values[this.typeDefault]);
}
if (this.options) {
!0 !== this.options.packed && (this.options.packed === undefined || !this.resolvedType || this.resolvedType instanceof t) || delete this.options.packed;
Object.keys(this.options).length || (this.options = undefined);
}
if (this.long) {
this.typeDefault = s.Long.fromNumber(this.typeDefault, "u" === this.type.charAt(0));
Object.freeze && Object.freeze(this.typeDefault);
} else if (this.bytes && "string" == typeof this.typeDefault) {
var e;
s.base64.test(this.typeDefault) ? s.base64.decode(this.typeDefault, e = s.newBuffer(s.base64.length(this.typeDefault)), 0) : s.utf8.write(this.typeDefault, e = s.newBuffer(s.utf8.length(this.typeDefault)), 0);
this.typeDefault = e;
}
this.map ? this.defaultValue = s.emptyObject : this.repeated ? this.defaultValue = s.emptyArray : this.defaultValue = this.typeDefault;
this.parent instanceof o && (this.parent.ctor.prototype[this.name] = this.defaultValue);
return a.prototype.resolve.call(this);
};
i.d = function(e, r, a, o) {
"function" == typeof r ? r = s.decorateType(r).name : r && "object" == typeof r && (r = s.decorateEnum(r).name);
return function(t, n) {
s.decorateType(t.constructor).add(new i(n, e, r, a, {
default: o
}));
};
};
i._configure = function(e) {
o = e;
};
}, {
15: 15,
24: 24,
36: 36,
37: 37
} ],