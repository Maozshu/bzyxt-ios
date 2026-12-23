LZW: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9dab3mf3BxLDYCGiZnFzG5N", "LZW");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = function() {
function t() {}
t.decode = function(t, e) {
var o = 1 << e, i = o + 1, n = e + 1, r = [], a = 0;
function s() {
var t;
r = [];
n = e + 1;
for (t = 0; t < o; t++) r[t] = [ t ];
r[o] = [];
r[i] = null;
}
function l(e) {
var o, i = 0;
for (o = 0; o < e; o++) {
t[a >> 3] & 1 << (7 & a) && (i |= 1 << o);
a++;
}
return i;
}
return function() {
for (var t, e, a = []; ;) {
e = t;
if ((t = l(n)) != o) {
if (t == i) break;
if (t < r.length) e !== o && r.push(r[e].concat(r[t][0])); else {
if (t !== r.length) throw new Error("LZW解析出错");
r.push(r[e].concat(r[e][0]));
}
a.push.apply(a, r[t]);
r.length === 1 << n && n < 12 && n++;
} else s();
}
return a;
}();
};
return t;
}();
o.default = i;
cc._RF.pop();
}, {} ],