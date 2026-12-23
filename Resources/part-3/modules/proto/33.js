33: [ function(e, r) {
r.exports = s;
var a = e(23);
((s.prototype = Object.create(a.prototype)).constructor = s).className = "Service";
var o = e(22), t = e(37), n = e(31);
function s(e, r) {
a.call(this, e, r);
this.methods = {};
this._methodsArray = null;
}
s.fromJSON = function(e, r) {
var a = new s(e, r.options);
if (r.methods) for (var t = Object.keys(r.methods), n = 0; n < t.length; ++n) a.add(o.fromJSON(t[n], r.methods[t[n]]));
r.nested && a.addJSON(r.nested);
a.comment = r.comment;
return a;
};
s.prototype.toJSON = function(e) {
var r = a.prototype.toJSON.call(this, e), o = !!e && Boolean(e.keepComments);
return t.toObject([ "options", r && r.options || undefined, "methods", a.arrayToJSON(this.methodsArray, e) || {}, "nested", r && r.nested || undefined, "comment", o ? this.comment : undefined ]);
};
Object.defineProperty(s.prototype, "methodsArray", {
get: function() {
return this._methodsArray || (this._methodsArray = t.toArray(this.methods));
}
});
function c(e) {
e._methodsArray = null;
return e;
}
s.prototype.get = function(e) {
return this.methods[e] || a.prototype.get.call(this, e);
};
s.prototype.resolveAll = function() {
for (var e = this.methodsArray, r = 0; r < e.length; ++r) e[r].resolve();
return a.prototype.resolve.call(this);
};
s.prototype.add = function(e) {
if (this.get(e.name)) throw Error("duplicate name '" + e.name + "' in " + this);
if (e instanceof o) {
this.methods[e.name] = e;
e.parent = this;
return c(this);
}
return a.prototype.add.call(this, e);
};
s.prototype.remove = function(e) {
if (e instanceof o) {
if (this.methods[e.name] !== e) throw Error(e + " is not a member of " + this);
delete this.methods[e.name];
e.parent = null;
return c(this);
}
return a.prototype.remove.call(this, e);
};
s.prototype.create = function(e, r, a) {
for (var o, s = new n.Service(e, r, a), c = 0; c < this.methodsArray.length; ++c) {
var i = t.lcFirst((o = this._methodsArray[c]).resolve().name).replace(/[^$\w_]/g, "");
s[i] = t.codegen([ "r", "c" ], t.isReserved(i) ? i + "_" : i)("return this.rpcCall(m,q,s,r,c)")({
m: o,
q: o.resolvedRequestType.ctor,
s: o.resolvedResponseType.ctor
});
}
return s;
};
}, {
22: 22,
23: 23,
31: 31,
37: 37
} ],