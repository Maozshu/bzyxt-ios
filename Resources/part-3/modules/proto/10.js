10: [ function(e, r, a) {
var o = a;
o.length = function(e) {
for (var r = 0, a = 0, o = 0; o < e.length; ++o) if ((a = e.charCodeAt(o)) < 128) r += 1; else if (a < 2048) r += 2; else if (55296 == (64512 & a) && 56320 == (64512 & e.charCodeAt(o + 1))) {
++o;
r += 4;
} else r += 3;
return r;
};
o.read = function(e, r, a) {
if (a - r < 1) return "";
for (var o, t = null, n = [], s = 0; r < a; ) {
if ((o = e[r++]) < 128) n[s++] = o; else if (o > 191 && o < 224) n[s++] = (31 & o) << 6 | 63 & e[r++]; else if (o > 239 && o < 365) {
o = ((7 & o) << 18 | (63 & e[r++]) << 12 | (63 & e[r++]) << 6 | 63 & e[r++]) - 65536;
n[s++] = 55296 + (o >> 10);
n[s++] = 56320 + (1023 & o);
} else n[s++] = (15 & o) << 12 | (63 & e[r++]) << 6 | 63 & e[r++];
if (s > 8191) {
(t || (t = [])).push(String.fromCharCode.apply(String, n));
s = 0;
}
}
if (t) {
s && t.push(String.fromCharCode.apply(String, n.slice(0, s)));
return t.join("");
}
return String.fromCharCode.apply(String, n.slice(0, s));
};
o.write = function(e, r, a) {
for (var o, t, n = a, s = 0; s < e.length; ++s) if ((o = e.charCodeAt(s)) < 128) r[a++] = o; else if (o < 2048) {
r[a++] = o >> 6 | 192;
r[a++] = 63 & o | 128;
} else if (55296 == (64512 & o) && 56320 == (64512 & (t = e.charCodeAt(s + 1)))) {
o = 65536 + ((1023 & o) << 10) + (1023 & t);
++s;
r[a++] = o >> 18 | 240;
r[a++] = o >> 12 & 63 | 128;
r[a++] = o >> 6 & 63 | 128;
r[a++] = 63 & o | 128;
} else {
r[a++] = o >> 12 | 224;
r[a++] = o >> 6 & 63 | 128;
r[a++] = 63 & o | 128;
}
return a - n;
};
}, {} ],