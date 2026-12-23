34: [ function(e, r) {
r.exports = d;
var a = /[\s{}=;:[\],'"()<>]/g, o = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g, t = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g, n = /^ *[*/]+ */, s = /^\s*\*?\/*/, c = /\n/g, i = /\s/, l = /\\(.?)/g, u = {
0: "\0",
r: "\r",
n: "\n",
t: "\t"
};
function p(e) {
return e.replace(l, function(e, r) {
switch (r) {
case "\\":
case "":
return r;

default:
return u[r] || "";
}
});
}
d.unescape = p;
function d(e, r) {
e = e.toString();
var l = 0, u = e.length, d = 1, m = null, g = null, b = 0, f = !1, I = !1, y = [], h = null;
function k(e) {
return Error("illegal " + e + " (line " + d + ")");
}
function S() {
var r = "'" === h ? t : o;
r.lastIndex = l - 1;
var a = r.exec(e);
if (!a) throw k("string");
l = r.lastIndex;
v(h);
h = null;
return p(a[1]);
}
function T(r) {
return e.charAt(r);
}
function L(a, o, t) {
m = e.charAt(a++);
b = d;
f = !1;
I = t;
var i, l = a - (r ? 2 : 3);
do {
if (--l < 0 || "\n" === (i = e.charAt(l))) {
f = !0;
break;
}
} while (" " === i || "\t" === i);
for (var u = e.substring(a, o).split(c), p = 0; p < u.length; ++p) u[p] = u[p].replace(r ? s : n, "").trim();
g = u.join("\n").trim();
}
function R(r) {
var a = N(r), o = e.substring(r, a);
return /^\s*\/{1,2}/.test(o);
}
function N(e) {
for (var r = e; r < u && "\n" !== T(r); ) r++;
return r;
}
function O() {
if (y.length > 0) return y.shift();
if (h) return S();
var o, t, n, s, c, p = 0 === l;
do {
if (l === u) return null;
o = !1;
for (;i.test(n = T(l)); ) {
if ("\n" === n) {
p = !0;
++d;
}
if (++l === u) return null;
}
if ("/" === T(l)) {
if (++l === u) throw k("comment");
if ("/" === T(l)) if (r) {
s = l;
c = !1;
if (R(l)) {
c = !0;
do {
if ((l = N(l)) === u) break;
l++;
} while (R(l));
} else l = Math.min(u, N(l) + 1);
c && L(s, l, p);
d++;
o = !0;
} else {
c = "/" === T(s = l + 1);
for (;"\n" !== T(++l); ) if (l === u) return null;
++l;
c && L(s, l - 1, p);
++d;
o = !0;
} else {
if ("*" !== (n = T(l))) return "/";
s = l + 1;
c = r || "*" === T(s);
do {
"\n" === n && ++d;
if (++l === u) throw k("comment");
t = n;
n = T(l);
} while ("*" !== t || "/" !== n);
++l;
c && L(s, l - 2, p);
o = !0;
}
}
} while (o);
var m = l;
a.lastIndex = 0;
if (!a.test(T(m++))) for (;m < u && !a.test(T(m)); ) ++m;
var g = e.substring(l, l = m);
'"' !== g && "'" !== g || (h = g);
return g;
}
function v(e) {
y.push(e);
}
function _() {
if (!y.length) {
var e = O();
if (null === e) return null;
v(e);
}
return y[0];
}
return Object.defineProperty({
next: O,
peek: _,
push: v,
skip: function(e, r) {
var a = _();
if (a === e) {
O();
return !0;
}
if (!r) throw k("token '" + a + "', '" + e + "' expected");
return !1;
},
cmnt: function(e) {
var a = null;
if (e === undefined) b === d - 1 && (r || "*" === m || f) && (a = I ? g : null); else {
b < e && _();
b !== e || f || !r && "/" !== m || (a = I ? null : g);
}
return a;
}
}, "line", {
get: function() {
return d;
}
});
}
}, {} ],