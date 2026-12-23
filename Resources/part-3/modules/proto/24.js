24: [ function(e, r) {
r.exports = t;
t.className = "ReflectionObject";
var a, o = e(37);
function t(e, r) {
if (!o.isString(e)) throw TypeError("name must be a string");
if (r && !o.isObject(r)) throw TypeError("options must be an object");
this.options = r;
this.parsedOptions = null;
this.name = e;
this.parent = null;
this.resolved = !1;
this.comment = null;
this.filename = null;
}
Object.defineProperties(t.prototype, {
root: {
get: function() {
for (var e = this; null !== e.parent; ) e = e.parent;
return e;
}
},
fullName: {
get: function() {
for (var e = [ this.name ], r = this.parent; r; ) {
e.unshift(r.name);
r = r.parent;
}
return e.join(".");
}
}
});
t.prototype.toJSON = function() {
throw Error();
};
t.prototype.onAdd = function(e) {
this.parent && this.parent !== e && this.parent.remove(this);
this.parent = e;
this.resolved = !1;
var r = e.root;
r instanceof a && r._handleAdd(this);
};
t.prototype.onRemove = function(e) {
var r = e.root;
r instanceof a && r._handleRemove(this);
this.parent = null;
this.resolved = !1;
};
t.prototype.resolve = function() {
if (this.resolved) return this;
this.root instanceof a && (this.resolved = !0);
return this;
};
t.prototype.getOption = function(e) {
return this.options ? this.options[e] : undefined;
};
t.prototype.setOption = function(e, r, a) {
a && this.options && this.options[e] !== undefined || ((this.options || (this.options = {}))[e] = r);
return this;
};
t.prototype.setParsedOption = function(e, r, a) {
this.parsedOptions || (this.parsedOptions = []);
var t = this.parsedOptions;
if (a) {
var n = t.find(function(r) {
return Object.prototype.hasOwnProperty.call(r, e);
});
if (n) {
var s = n[e];
o.setProperty(s, a, r);
} else {
(n = {})[e] = o.setProperty({}, a, r);
t.push(n);
}
} else {
var c = {};
c[e] = r;
t.push(c);
}
return this;
};
t.prototype.setOptions = function(e, r) {
if (e) for (var a = Object.keys(e), o = 0; o < a.length; ++o) this.setOption(a[o], e[a[o]], r);
return this;
};
t.prototype.toString = function() {
var e = this.constructor.className, r = this.fullName;
return r.length ? e + " " + r : e;
};
t._configure = function(e) {
a = e;
};
}, {
37: 37
} ],