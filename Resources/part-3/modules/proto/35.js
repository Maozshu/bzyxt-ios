35: [ function(e, r) {
r.exports = I;
var a = e(23);
((I.prototype = Object.create(a.prototype)).constructor = I).className = "Type";
var o = e(15), t = e(25), n = e(16), s = e(20), c = e(33), i = e(21), l = e(27), u = e(42), p = e(37), d = e(14), m = e(13), g = e(40), b = e(12), f = e(41);
function I(e, r) {
a.call(this, e, r);
this.fields = {};
this.oneofs = undefined;
this.extensions = undefined;
this.reserved = undefined;
this.group = undefined;
this._fieldsById = null;
this._fieldsArray = null;
this._oneofsArray = null;
this._ctor = null;
}
Object.defineProperties(I.prototype, {
fieldsById: {
get: function() {
if (this._fieldsById) return this._fieldsById;
this._fieldsById = {};
for (var e = Object.keys(this.fields), r = 0; r < e.length; ++r) {
var a = this.fields[e[r]], o = a.id;
if (this._fieldsById[o]) throw Error("duplicate id " + o + " in " + this);
this._fieldsById[o] = a;
}
return this._fieldsById;
}
},
fieldsArray: {
get: function() {
return this._fieldsArray || (this._fieldsArray = p.toArray(this.fields));
}
},
oneofsArray: {
get: function() {
return this._oneofsArray || (this._oneofsArray = p.toArray(this.oneofs));
}
},
ctor: {
get: function() {
return this._ctor || (this.ctor = I.generateConstructor(this)());
},
set: function(e) {
var r = e.prototype;
if (!(r instanceof i)) {
(e.prototype = new i()).constructor = e;
p.merge(e.prototype, r);
}
e.$type = e.prototype.$type = this;
p.merge(e, i, !0);
this._ctor = e;
for (var a = 0; a < this.fieldsArray.length; ++a) this._fieldsArray[a].resolve();
var o = {};
for (a = 0; a < this.oneofsArray.length; ++a) o[this._oneofsArray[a].resolve().name] = {
get: p.oneOfGetter(this._oneofsArray[a].oneof),
set: p.oneOfSetter(this._oneofsArray[a].oneof)
};
a && Object.defineProperties(e.prototype, o);
}
}
});
I.generateConstructor = function(e) {
for (var r, a = p.codegen([ "p" ], e.name), o = 0; o < e.fieldsArray.length; ++o) (r = e._fieldsArray[o]).map ? a("this%s={}", p.safeProp(r.name)) : r.repeated && a("this%s=[]", p.safeProp(r.name));
return a("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]");
};
function y(e) {
e._fieldsById = e._fieldsArray = e._oneofsArray = null;
delete e.encode;
delete e.decode;
delete e.verify;
return e;
}
I.fromJSON = function(e, r) {
var i = new I(e, r.options);
i.extensions = r.extensions;
i.reserved = r.reserved;
for (var l = Object.keys(r.fields), u = 0; u < l.length; ++u) i.add(("undefined" != typeof r.fields[l[u]].keyType ? s.fromJSON : n.fromJSON)(l[u], r.fields[l[u]]));
if (r.oneofs) for (l = Object.keys(r.oneofs), u = 0; u < l.length; ++u) i.add(t.fromJSON(l[u], r.oneofs[l[u]]));
if (r.nested) for (l = Object.keys(r.nested), u = 0; u < l.length; ++u) {
var p = r.nested[l[u]];
i.add((p.id !== undefined ? n.fromJSON : p.fields !== undefined ? I.fromJSON : p.values !== undefined ? o.fromJSON : p.methods !== undefined ? c.fromJSON : a.fromJSON)(l[u], p));
}
r.extensions && r.extensions.length && (i.extensions = r.extensions);
r.reserved && r.reserved.length && (i.reserved = r.reserved);
r.group && (i.group = !0);
r.comment && (i.comment = r.comment);
return i;
};
I.prototype.toJSON = function(e) {
var r = a.prototype.toJSON.call(this, e), o = !!e && Boolean(e.keepComments);
return p.toObject([ "options", r && r.options || undefined, "oneofs", a.arrayToJSON(this.oneofsArray, e), "fields", a.arrayToJSON(this.fieldsArray.filter(function(e) {
return !e.declaringField;
}), e) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : undefined, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, "group", this.group || undefined, "nested", r && r.nested || undefined, "comment", o ? this.comment : undefined ]);
};
I.prototype.resolveAll = function() {
for (var e = this.fieldsArray, r = 0; r < e.length; ) e[r++].resolve();
var o = this.oneofsArray;
r = 0;
for (;r < o.length; ) o[r++].resolve();
return a.prototype.resolveAll.call(this);
};
I.prototype.get = function(e) {
return this.fields[e] || this.oneofs && this.oneofs[e] || this.nested && this.nested[e] || null;
};
I.prototype.add = function(e) {
if (this.get(e.name)) throw Error("duplicate name '" + e.name + "' in " + this);
if (e instanceof n && e.extend === undefined) {
if (this._fieldsById ? this._fieldsById[e.id] : this.fieldsById[e.id]) throw Error("duplicate id " + e.id + " in " + this);
if (this.isReservedId(e.id)) throw Error("id " + e.id + " is reserved in " + this);
if (this.isReservedName(e.name)) throw Error("name '" + e.name + "' is reserved in " + this);
e.parent && e.parent.remove(e);
this.fields[e.name] = e;
e.message = this;
e.onAdd(this);
return y(this);
}
if (e instanceof t) {
this.oneofs || (this.oneofs = {});
this.oneofs[e.name] = e;
e.onAdd(this);
return y(this);
}
return a.prototype.add.call(this, e);
};
I.prototype.remove = function(e) {
if (e instanceof n && e.extend === undefined) {
if (!this.fields || this.fields[e.name] !== e) throw Error(e + " is not a member of " + this);
delete this.fields[e.name];
e.parent = null;
e.onRemove(this);
return y(this);
}
if (e instanceof t) {
if (!this.oneofs || this.oneofs[e.name] !== e) throw Error(e + " is not a member of " + this);
delete this.oneofs[e.name];
e.parent = null;
e.onRemove(this);
return y(this);
}
return a.prototype.remove.call(this, e);
};
I.prototype.isReservedId = function(e) {
return a.isReservedId(this.reserved, e);
};
I.prototype.isReservedName = function(e) {
return a.isReservedName(this.reserved, e);
};
I.prototype.create = function(e) {
return new this.ctor(e);
};
I.prototype.setup = function() {
for (var e = this.fullName, r = [], a = 0; a < this.fieldsArray.length; ++a) r.push(this._fieldsArray[a].resolve().resolvedType);
this.encode = d(this)({
Writer: u,
types: r,
util: p
});
this.decode = m(this)({
Reader: l,
types: r,
util: p
});
this.verify = g(this)({
types: r,
util: p
});
this.fromObject = b.fromObject(this)({
types: r,
util: p
});
this.toObject = b.toObject(this)({
types: r,
util: p
});
var o = f[e];
if (o) {
var t = Object.create(this);
t.fromObject = this.fromObject;
this.fromObject = o.fromObject.bind(t);
t.toObject = this.toObject;
this.toObject = o.toObject.bind(t);
}
return this;
};
I.prototype.encode = function(e, r) {
return this.setup().encode(e, r);
};
I.prototype.encodeDelimited = function(e, r) {
return this.encode(e, r && r.len ? r.fork() : r).ldelim();
};
I.prototype.decode = function(e, r) {
return this.setup().decode(e, r);
};
I.prototype.decodeDelimited = function(e) {
e instanceof l || (e = l.create(e));
return this.decode(e, e.uint32());
};
I.prototype.verify = function(e) {
return this.setup().verify(e);
};
I.prototype.fromObject = function(e) {
return this.setup().fromObject(e);
};
I.prototype.toObject = function(e, r) {
return this.setup().toObject(e, r);
};
I.d = function(e) {
return function(r) {
p.decorateType(r, e);
};
};
}, {
12: 12,
13: 13,
14: 14,
15: 15,
16: 16,
20: 20,
21: 21,
23: 23,
25: 25,
27: 27,
33: 33,
37: 37,
40: 40,
41: 41,
42: 42
} ],