23: [ function(e, r) {
r.exports = l;
var a = e(24);
((l.prototype = Object.create(a.prototype)).constructor = l).className = "Namespace";
var o, t, n, s = e(16), c = e(37);
l.fromJSON = function(e, r) {
return new l(e, r.options).addJSON(r.nested);
};
function i(e, r) {
if (!e || !e.length) return undefined;
for (var a = {}, o = 0; o < e.length; ++o) a[e[o].name] = e[o].toJSON(r);
return a;
}
l.arrayToJSON = i;
l.isReservedId = function(e, r) {
if (e) for (var a = 0; a < e.length; ++a) if ("string" != typeof e[a] && e[a][0] <= r && e[a][1] > r) return !0;
return !1;
};
l.isReservedName = function(e, r) {
if (e) for (var a = 0; a < e.length; ++a) if (e[a] === r) return !0;
return !1;
};
function l(e, r) {
a.call(this, e, r);
this.nested = undefined;
this._nestedArray = null;
}
function u(e) {
e._nestedArray = null;
return e;
}
Object.defineProperty(l.prototype, "nestedArray", {
get: function() {
return this._nestedArray || (this._nestedArray = c.toArray(this.nested));
}
});
l.prototype.toJSON = function(e) {
return c.toObject([ "options", this.options, "nested", i(this.nestedArray, e) ]);
};
l.prototype.addJSON = function(e) {
if (e) for (var r, a = Object.keys(e), c = 0; c < a.length; ++c) {
r = e[a[c]];
this.add((r.fields !== undefined ? o.fromJSON : r.values !== undefined ? n.fromJSON : r.methods !== undefined ? t.fromJSON : r.id !== undefined ? s.fromJSON : l.fromJSON)(a[c], r));
}
return this;
};
l.prototype.get = function(e) {
return this.nested && this.nested[e] || null;
};
l.prototype.getEnum = function(e) {
if (this.nested && this.nested[e] instanceof n) return this.nested[e].values;
throw Error("no such enum: " + e);
};
l.prototype.add = function(e) {
if (!(e instanceof s && e.extend !== undefined || e instanceof o || e instanceof n || e instanceof t || e instanceof l)) throw TypeError("object must be a valid nested object");
if (this.nested) {
var r = this.get(e.name);
if (r) {
if (!(r instanceof l && e instanceof l) || r instanceof o || r instanceof t) throw Error("duplicate name '" + e.name + "' in " + this);
for (var a = r.nestedArray, c = 0; c < a.length; ++c) e.add(a[c]);
this.remove(r);
this.nested || (this.nested = {});
e.setOptions(r.options, !0);
}
} else this.nested = {};
this.nested[e.name] = e;
e.onAdd(this);
return u(this);
};
l.prototype.remove = function(e) {
if (!(e instanceof a)) throw TypeError("object must be a ReflectionObject");
if (e.parent !== this) throw Error(e + " is not a member of " + this);
delete this.nested[e.name];
Object.keys(this.nested).length || (this.nested = undefined);
e.onRemove(this);
return u(this);
};
l.prototype.define = function(e, r) {
if (c.isString(e)) e = e.split("."); else if (!Array.isArray(e)) throw TypeError("illegal path");
if (e && e.length && "" === e[0]) throw Error("path must be relative");
for (var a = this; e.length > 0; ) {
var o = e.shift();
if (a.nested && a.nested[o]) {
if (!((a = a.nested[o]) instanceof l)) throw Error("path conflicts with non-namespace objects");
} else a.add(a = new l(o));
}
r && a.addJSON(r);
return a;
};
l.prototype.resolveAll = function() {
for (var e = this.nestedArray, r = 0; r < e.length; ) e[r] instanceof l ? e[r++].resolveAll() : e[r++].resolve();
return this.resolve();
};
l.prototype.lookup = function(e, r, a) {
if ("boolean" == typeof r) {
a = r;
r = undefined;
} else r && !Array.isArray(r) && (r = [ r ]);
if (c.isString(e) && e.length) {
if ("." === e) return this.root;
e = e.split(".");
} else if (!e.length) return this;
if ("" === e[0]) return this.root.lookup(e.slice(1), r);
var o = this.get(e[0]);
if (o) {
if (1 === e.length) {
if (!r || r.indexOf(o.constructor) > -1) return o;
} else if (o instanceof l && (o = o.lookup(e.slice(1), r, !0))) return o;
} else for (var t = 0; t < this.nestedArray.length; ++t) if (this._nestedArray[t] instanceof l && (o = this._nestedArray[t].lookup(e, r, !0))) return o;
return null === this.parent || a ? null : this.parent.lookup(e, r);
};
l.prototype.lookupType = function(e) {
var r = this.lookup(e, [ o ]);
if (!r) throw Error("no such type: " + e);
return r;
};
l.prototype.lookupEnum = function(e) {
var r = this.lookup(e, [ n ]);
if (!r) throw Error("no such Enum '" + e + "' in " + this);
return r;
};
l.prototype.lookupTypeOrEnum = function(e) {
var r = this.lookup(e, [ o, n ]);
if (!r) throw Error("no such Type or Enum '" + e + "' in " + this);
return r;
};
l.prototype.lookupService = function(e) {
var r = this.lookup(e, [ t ]);
if (!r) throw Error("no such Service '" + e + "' in " + this);
return r;
};
l._configure = function(e, r, a) {
o = e;
t = r;
n = a;
};
}, {
16: 16,
24: 24,
37: 37
} ],