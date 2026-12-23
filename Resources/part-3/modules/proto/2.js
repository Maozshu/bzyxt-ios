2: [ function(e, r, a) {
var o = a;
o.length = function(e) {
var r = e.length;
if (!r) return 0;
for (var a = 0; --r % 4 > 1 && "=" === e.charAt(r); ) ++a;
return Math.ceil(3 * e.length) / 4 - a;
};
for (var t = new Array(64), n = new Array(123), s = 0; s < 64; ) n[t[s] = s < 26 ? s + 65 : s < 52 ? s + 71 : s < 62 ? s - 4 : s - 59 | 43] = s++;
o.encode = function(e, r, a) {
for (var o, n = null, s = [], c = 0, i = 0; r < a; ) {
var l = e[r++];
switch (i) {
case 0:
s[c++] = t[l >> 2];
o = (3 & l) << 4;
i = 1;
break;

case 1:
s[c++] = t[o | l >> 4];
o = (15 & l) << 2;
i = 2;
break;

case 2:
s[c++] = t[o | l >> 6];
s[c++] = t[63 & l];
i = 0;
}
if (c > 8191) {
(n || (n = [])).push(String.fromCharCode.apply(String, s));
c = 0;
}
}
if (i) {
s[c++] = t[o];
s[c++] = 61;
1 === i && (s[c++] = 61);
}
if (n) {
c && n.push(String.fromCharCode.apply(String, s.slice(0, c)));
return n.join("");
}
return String.fromCharCode.apply(String, s.slice(0, c));
};
o.decode = function(e, r, a) {
for (var o, t = a, s = 0, c = 0; c < e.length; ) {
var i = e.charCodeAt(c++);
if (61 === i && s > 1) break;
if ((i = n[i]) === undefined) throw Error("invalid encoding");
switch (s) {
case 0:
o = i;
s = 1;
break;

case 1:
r[a++] = o << 2 | (48 & i) >> 4;
o = i;
s = 2;
break;

case 2:
r[a++] = (15 & o) << 4 | (60 & i) >> 2;
o = i;
s = 3;
break;

case 3:
r[a++] = (3 & o) << 6 | i;
s = 0;
}
}
if (1 === s) throw Error("invalid encoding");
return a - t;
};
o.test = function(e) {
return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e);
};
}, {} ],