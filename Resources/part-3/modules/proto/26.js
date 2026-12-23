26: [ function(e, r) {
r.exports = L;
L.filename = null;
L.defaults = {
keepCase: !1
};
var a = e(34), o = e(29), t = e(35), n = e(16), s = e(20), c = e(25), i = e(15), l = e(33), u = e(22), p = e(36), d = e(37), m = /^[1-9][0-9]*$/, g = /^-?[1-9][0-9]*$/, b = /^0[x][0-9a-fA-F]+$/, f = /^-?0[x][0-9a-fA-F]+$/, I = /^0[0-7]+$/, y = /^-?0[0-7]+$/, h = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/, k = /^[a-zA-Z_][a-zA-Z_0-9]*$/, S = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/, T = /^(?:\.[a-zA-Z_][a-zA-Z_0-9]*)+$/;
function L(e, r, R) {
if (!(r instanceof o)) {
R = r;
r = new o();
}
R || (R = L.defaults);
var N, O, v, _, w, C = R.preferTrailingComment || !1, P = a(e, R.alternateCommentMode || !1), A = P.next, D = P.push, B = P.peek, W = P.skip, M = P.cmnt, j = !0, E = !1, x = r, q = R.keepCase ? function(e) {
return e;
} : d.camelCase;
function U(e, r, a) {
var o = L.filename;
a || (L.filename = null);
return Error("illegal " + (r || "token") + " '" + e + "' (" + (o ? o + ", " : "") + "line " + P.line + ")");
}
function G() {
var e, r = [];
do {
if ('"' !== (e = A()) && "'" !== e) throw U(e);
r.push(A());
W(e);
e = B();
} while ('"' === e || "'" === e);
return r.join("");
}
function F(e) {
var r = A();
switch (r) {
case "'":
case '"':
D(r);
return G();

case "true":
case "TRUE":
return !0;

case "false":
case "FALSE":
return !1;
}
try {
return J(r, !0);
} catch (a) {
if (e && S.test(r)) return r;
throw U(r, "value");
}
}
function Y(e, r) {
var a, o;
do {
!r || '"' !== (a = B()) && "'" !== a ? e.push([ o = V(A()), W("to", !0) ? V(A()) : o ]) : e.push(G());
} while (W(",", !0));
W(";");
}
function J(e, r) {
var a = 1;
if ("-" === e.charAt(0)) {
a = -1;
e = e.substring(1);
}
switch (e) {
case "inf":
case "INF":
case "Inf":
return Infinity * a;

case "nan":
case "NAN":
case "Nan":
case "NaN":
return NaN;

case "0":
return 0;
}
if (m.test(e)) return a * parseInt(e, 10);
if (b.test(e)) return a * parseInt(e, 16);
if (I.test(e)) return a * parseInt(e, 8);
if (h.test(e)) return a * parseFloat(e);
throw U(e, "number", r);
}
function V(e, r) {
switch (e) {
case "max":
case "MAX":
case "Max":
return 536870911;

case "0":
return 0;
}
if (!r && "-" === e.charAt(0)) throw U(e, "id");
if (g.test(e)) return parseInt(e, 10);
if (f.test(e)) return parseInt(e, 16);
if (y.test(e)) return parseInt(e, 8);
throw U(e, "id");
}
function K() {
if (N !== undefined) throw U("package");
N = A();
if (!S.test(N)) throw U(N, "name");
x = x.define(N);
W(";");
}
function H() {
var e, r = B();
switch (r) {
case "weak":
e = v || (v = []);
A();
break;

case "public":
A();

default:
e = O || (O = []);
}
r = G();
W(";");
e.push(r);
}
function Q() {
W("=");
_ = G();
if (!(E = "proto3" === _) && "proto2" !== _) throw U(_, "syntax");
W(";");
}
function X(e, r) {
switch (r) {
case "option":
ne(e, r);
W(";");
return !0;

case "message":
Z(e, r);
return !0;

case "enum":
oe(e, r);
return !0;

case "service":
ue(e, r);
return !0;

case "extend":
de(e, r);
return !0;
}
return !1;
}
function z(e, r, a) {
var o = P.line;
if (e) {
"string" != typeof e.comment && (e.comment = M());
e.filename = L.filename;
}
if (W("{", !0)) {
for (var t; "}" !== (t = A()); ) r(t);
W(";", !0);
} else {
a && a();
W(";");
e && ("string" != typeof e.comment || C) && (e.comment = M(o) || e.comment);
}
}
function Z(e, r) {
if (!k.test(r = A())) throw U(r, "type name");
var a = new t(r);
z(a, function(e) {
if (!X(a, e)) switch (e) {
case "map":
re(a);
break;

case "required":
case "optional":
case "repeated":
$(a, e);
break;

case "oneof":
ae(a, e);
break;

case "extensions":
Y(a.extensions || (a.extensions = []));
break;

case "reserved":
Y(a.reserved || (a.reserved = []), !0);
break;

default:
if (!E || !S.test(e)) throw U(e);
D(e);
$(a, "optional");
}
});
e.add(a);
}
function $(e, r, a) {
var o = A();
if ("group" !== o) {
if (!S.test(o)) throw U(o, "type");
var t = A();
if (!k.test(t)) throw U(t, "name");
t = q(t);
W("=");
var s = new n(t, V(A()), o, r, a);
z(s, function(e) {
if ("option" !== e) throw U(e);
ne(s, e);
W(";");
}, function() {
le(s);
});
e.add(s);
E || !s.repeated || p.packed[o] === undefined && p.basic[o] !== undefined || s.setOption("packed", !1, !0);
} else ee(e, r);
}
function ee(e, r) {
var a = A();
if (!k.test(a)) throw U(a, "name");
var o = d.lcFirst(a);
a === o && (a = d.ucFirst(a));
W("=");
var s = V(A()), c = new t(a);
c.group = !0;
var i = new n(o, s, a, r);
i.filename = L.filename;
z(c, function(e) {
switch (e) {
case "option":
ne(c, e);
W(";");
break;

case "required":
case "optional":
case "repeated":
$(c, e);
break;

default:
throw U(e);
}
});
e.add(c).add(i);
}
function re(e) {
W("<");
var r = A();
if (p.mapKey[r] === undefined) throw U(r, "type");
W(",");
var a = A();
if (!S.test(a)) throw U(a, "type");
W(">");
var o = A();
if (!k.test(o)) throw U(o, "name");
W("=");
var t = new s(q(o), V(A()), r, a);
z(t, function(e) {
if ("option" !== e) throw U(e);
ne(t, e);
W(";");
}, function() {
le(t);
});
e.add(t);
}
function ae(e, r) {
if (!k.test(r = A())) throw U(r, "name");
var a = new c(q(r));
z(a, function(e) {
if ("option" === e) {
ne(a, e);
W(";");
} else {
D(e);
$(a, "optional");
}
});
e.add(a);
}
function oe(e, r) {
if (!k.test(r = A())) throw U(r, "name");
var a = new i(r);
z(a, function(e) {
switch (e) {
case "option":
ne(a, e);
W(";");
break;

case "reserved":
Y(a.reserved || (a.reserved = []), !0);
break;

default:
te(a, e);
}
});
e.add(a);
}
function te(e, r) {
if (!k.test(r)) throw U(r, "name");
W("=");
var a = V(A(), !0), o = {};
z(o, function(e) {
if ("option" !== e) throw U(e);
ne(o, e);
W(";");
}, function() {
le(o);
});
e.add(r, a, o.comment);
}
function ne(e, r) {
var a = W("(", !0);
if (!S.test(r = A())) throw U(r, "name");
var o, t = r, n = t;
if (a) {
W(")");
n = t = "(" + t + ")";
r = B();
if (T.test(r)) {
o = r.substr(1);
t += r;
A();
}
}
W("=");
ie(e, n, se(e, t), o);
}
function se(e, r) {
if (W("{", !0)) {
for (var a = {}; !W("}", !0); ) {
if (!k.test(w = A())) throw U(w, "name");
var o, t = w;
if ("{" === B()) o = se(e, r + "." + w); else {
W(":");
if ("{" === B()) o = se(e, r + "." + w); else {
o = F(!0);
ce(e, r + "." + w, o);
}
}
var n = a[t];
n && (o = [].concat(n).concat(o));
a[t] = o;
W(",", !0);
}
return a;
}
var s = F(!0);
ce(e, r, s);
return s;
}
function ce(e, r, a) {
e.setOption && e.setOption(r, a);
}
function ie(e, r, a, o) {
e.setParsedOption && e.setParsedOption(r, a, o);
}
function le(e) {
if (W("[", !0)) {
do {
ne(e, "option");
} while (W(",", !0));
W("]");
}
return e;
}
function ue(e, r) {
if (!k.test(r = A())) throw U(r, "service name");
var a = new l(r);
z(a, function(e) {
if (!X(a, e)) {
if ("rpc" !== e) throw U(e);
pe(a, e);
}
});
e.add(a);
}
function pe(e, r) {
var a = M(), o = r;
if (!k.test(r = A())) throw U(r, "name");
var t, n, s, c, i = r;
W("(");
W("stream", !0) && (n = !0);
if (!S.test(r = A())) throw U(r);
t = r;
W(")");
W("returns");
W("(");
W("stream", !0) && (c = !0);
if (!S.test(r = A())) throw U(r);
s = r;
W(")");
var l = new u(i, o, t, s, n, c);
l.comment = a;
z(l, function(e) {
if ("option" !== e) throw U(e);
ne(l, e);
W(";");
});
e.add(l);
}
function de(e, r) {
if (!S.test(r = A())) throw U(r, "reference");
var a = r;
z(null, function(r) {
switch (r) {
case "required":
case "repeated":
case "optional":
$(e, r, a);
break;

default:
if (!E || !S.test(r)) throw U(r);
D(r);
$(e, "optional", a);
}
});
}
for (;null !== (w = A()); ) switch (w) {
case "package":
if (!j) throw U(w);
K();
break;

case "import":
if (!j) throw U(w);
H();
break;

case "syntax":
if (!j) throw U(w);
Q();
break;

case "option":
ne(x, w);
W(";");
break;

default:
if (X(x, w)) {
j = !1;
continue;
}
throw U(w);
}
L.filename = null;
return {
package: N,
imports: O,
weakImports: v,
syntax: _,
root: r
};
}
}, {
15: 15,
16: 16,
20: 20,
22: 22,
25: 25,
29: 29,
33: 33,
34: 34,
35: 35,
36: 36,
37: 37
} ],