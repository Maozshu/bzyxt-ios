37: [ function(e, r) {
var a, o, t = r.exports = e(39), n = e(30);
t.codegen = e(3);
t.fetch = e(5);
t.path = e(8);
t.fs = t.inquire("fs");
t.toArray = function(e) {
if (e) {
for (var r = Object.keys(e), a = new Array(r.length), o = 0; o < r.length; ) a[o] = e[r[o++]];
return a;
}
return [];
};
t.toObject = function(e) {
for (var r = {}, a = 0; a < e.length; ) {
var o = e[a++], t = e[a++];
t !== undefined && (r[o] = t);
}
return r;
};
var s = /\\/g, c = /"/g;
t.isReserved = function(e) {
return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(e);
};
t.safeProp = function(e) {
return !/^[$\w_]+$/.test(e) || t.isReserved(e) ? '["' + e.replace(s, "\\\\").replace(c, '\\"') + '"]' : "." + e;
};
t.ucFirst = function(e) {
return e.charAt(0).toUpperCase() + e.substring(1);
};
var i = /_([a-z])/g;
t.camelCase = function(e) {
return e.substring(0, 1) + e.substring(1).replace(i, function(e, r) {
return r.toUpperCase();
});
};
t.compareFieldsById = function(e, r) {
return e.id - r.id;
};
t.decorateType = function(r, o) {
if (r.$type) {
if (o && r.$type.name !== o) {
t.decorateRoot.remove(r.$type);
r.$type.name = o;
t.decorateRoot.add(r.$type);
}
return r.$type;
}
a || (a = e(35));
var n = new a(o || r.name);
t.decorateRoot.add(n);
n.ctor = r;
Object.defineProperty(r, "$type", {
value: n,
enumerable: !1
});
Object.defineProperty(r.prototype, "$type", {
value: n,
enumerable: !1
});
return n;
};
var l = 0;
t.decorateEnum = function(r) {
if (r.$type) return r.$type;
o || (o = e(15));
var a = new o("Enum" + l++, r);
t.decorateRoot.add(a);
Object.defineProperty(r, "$type", {
value: a,
enumerable: !1
});
return a;
};
t.setProperty = function(e, r, a) {
if ("object" != typeof e) throw TypeError("dst must be an object");
if (!r) throw TypeError("path must be specified");
return function e(r, a, o) {
var t = a.shift();
if (a.length > 0) r[t] = e(r[t] || {}, a, o); else {
var n = r[t];
n && (o = [].concat(n).concat(o));
r[t] = o;
}
return r;
}(e, r = r.split("."), a);
};
Object.defineProperty(t, "decorateRoot", {
get: function() {
return n.decorated || (n.decorated = new (e(29))());
}
});
}, {
15: 15,
29: 29,
3: 3,
30: 30,
35: 35,
39: 39,
5: 5,
8: 8
} ],