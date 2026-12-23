3: [ function(e, r) {
r.exports = a;
function a(e, r) {
if ("string" == typeof e) {
r = e;
e = undefined;
}
var o = [];
function t(e) {
if ("string" != typeof e) {
var r = n();
a.verbose && console.log("codegen: " + r);
r = "return " + r;
if (e) {
for (var s = Object.keys(e), c = new Array(s.length + 1), i = new Array(s.length), l = 0; l < s.length; ) {
c[l] = s[l];
i[l] = e[s[l++]];
}
c[l] = r;
return Function.apply(null, c).apply(null, i);
}
return Function(r)();
}
for (var u = new Array(arguments.length - 1), p = 0; p < u.length; ) u[p] = arguments[++p];
p = 0;
e = e.replace(/%([%dfijs])/g, function(e, r) {
var a = u[p++];
switch (r) {
case "d":
case "f":
return String(Number(a));

case "i":
return String(Math.floor(a));

case "j":
return JSON.stringify(a);

case "s":
return String(a);
}
return "%";
});
if (p !== u.length) throw Error("parameter count mismatch");
o.push(e);
return t;
}
function n(a) {
return "function " + (a || r || "") + "(" + (e && e.join(",") || "") + "){\n  " + o.join("\n  ") + "\n}";
}
t.toString = n;
return t;
}
a.verbose = !1;
}, {} ],