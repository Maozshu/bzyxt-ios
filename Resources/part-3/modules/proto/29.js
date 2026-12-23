29: [ function(e, r) {
r.exports = u;
var a = e(23);
((u.prototype = Object.create(a.prototype)).constructor = u).className = "Root";
var o, t, n, s = e(16), c = e(15), i = e(25), l = e(37);
function u(e) {
a.call(this, "", e);
this.deferred = [];
this.files = [];
}
u.fromJSON = function(e, r) {
r || (r = new u());
e.options && r.setOptions(e.options);
return r.addJSON(e.nested);
};
u.prototype.resolvePath = l.path.resolve;
u.prototype.fetch = l.fetch;
function p() {}
u.prototype.load = function e(r, a, o) {
if ("function" == typeof a) {
o = a;
a = undefined;
}
var s = this;
if (!o) return l.asPromise(e, s, r, a);
var c = o === p;
function i(e, r) {
if (o) {
var a = o;
o = null;
if (c) throw e;
a(e, r);
}
}
function u(e) {
var r = e.lastIndexOf("google/protobuf/");
if (r > -1) {
var a = e.substring(r);
if (a in n) return a;
}
return null;
}
function d(e, r) {
try {
l.isString(r) && "{" === r.charAt(0) && (r = JSON.parse(r));
if (l.isString(r)) {
t.filename = e;
var o, n = t(r, s, a), p = 0;
if (n.imports) for (;p < n.imports.length; ++p) (o = u(n.imports[p]) || s.resolvePath(e, n.imports[p])) && m(o);
if (n.weakImports) for (p = 0; p < n.weakImports.length; ++p) (o = u(n.weakImports[p]) || s.resolvePath(e, n.weakImports[p])) && m(o, !0);
} else s.setOptions(r.options).addJSON(r.nested);
} catch (e) {
i(e);
}
c || g || i(null, s);
}
function m(e, r) {
if (!(s.files.indexOf(e) > -1)) {
s.files.push(e);
if (e in n) if (c) d(e, n[e]); else {
++g;
setTimeout(function() {
--g;
d(e, n[e]);
});
} else if (c) {
var a;
try {
a = l.fs.readFileSync(e).toString("utf8");
} catch (e) {
r || i(e);
return;
}
d(e, a);
} else {
++g;
s.fetch(e, function(a, t) {
--g;
o && (a ? r ? g || i(null, s) : i(a) : d(e, t));
});
}
}
}
var g = 0;
l.isString(r) && (r = [ r ]);
for (var b, f = 0; f < r.length; ++f) (b = s.resolvePath("", r[f])) && m(b);
if (c) return s;
g || i(null, s);
return undefined;
};
u.prototype.loadSync = function(e, r) {
if (!l.isNode) throw Error("not supported");
return this.load(e, r, p);
};
u.prototype.resolveAll = function() {
if (this.deferred.length) throw Error("unresolvable extensions: " + this.deferred.map(function(e) {
return "'extend " + e.extend + "' in " + e.parent.fullName;
}).join(", "));
return a.prototype.resolveAll.call(this);
};
var d = /^[A-Z]/;
function m(e, r) {
var a = r.parent.lookup(r.extend);
if (a) {
var o = new s(r.fullName, r.id, r.type, r.rule, undefined, r.options);
o.declaringField = r;
r.extensionField = o;
a.add(o);
return !0;
}
return !1;
}
u.prototype._handleAdd = function(e) {
if (e instanceof s) e.extend === undefined || e.extensionField || m(0, e) || this.deferred.push(e); else if (e instanceof c) d.test(e.name) && (e.parent[e.name] = e.values); else if (!(e instanceof i)) {
if (e instanceof o) for (var r = 0; r < this.deferred.length; ) m(0, this.deferred[r]) ? this.deferred.splice(r, 1) : ++r;
for (var a = 0; a < e.nestedArray.length; ++a) this._handleAdd(e._nestedArray[a]);
d.test(e.name) && (e.parent[e.name] = e);
}
};
u.prototype._handleRemove = function(e) {
if (e instanceof s) {
if (e.extend !== undefined) if (e.extensionField) {
e.extensionField.parent.remove(e.extensionField);
e.extensionField = null;
} else {
var r = this.deferred.indexOf(e);
r > -1 && this.deferred.splice(r, 1);
}
} else if (e instanceof c) d.test(e.name) && delete e.parent[e.name]; else if (e instanceof a) {
for (var o = 0; o < e.nestedArray.length; ++o) this._handleRemove(e._nestedArray[o]);
d.test(e.name) && delete e.parent[e.name];
}
};
u._configure = function(e, r, a) {
o = e;
t = r;
n = a;
};
}, {
15: 15,
16: 16,
23: 23,
25: 25,
37: 37
} ],