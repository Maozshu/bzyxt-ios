137: [ function(e, t, i) {
i.read = function(e, t, i, r, n) {
var a, s, o = 8 * n - r - 1, c = (1 << o) - 1, f = c >> 1, h = -7, u = i ? n - 1 : 0, d = i ? -1 : 1, l = e[t + u];
u += d;
a = l & (1 << -h) - 1;
l >>= -h;
h += o;
for (;h > 0; a = 256 * a + e[t + u], u += d, h -= 8) ;
s = a & (1 << -h) - 1;
a >>= -h;
h += r;
for (;h > 0; s = 256 * s + e[t + u], u += d, h -= 8) ;
if (0 === a) a = 1 - f; else {
if (a === c) return s ? NaN : Infinity * (l ? -1 : 1);
s += Math.pow(2, r);
a -= f;
}
return (l ? -1 : 1) * s * Math.pow(2, a - r);
};
i.write = function(e, t, i, r, n, a) {
var s, o, c, f = 8 * a - n - 1, h = (1 << f) - 1, u = h >> 1, d = 23 === n ? Math.pow(2, -24) - Math.pow(2, -77) : 0, l = r ? 0 : a - 1, p = r ? 1 : -1, b = t < 0 || 0 === t && 1 / t < 0 ? 1 : 0;
t = Math.abs(t);
if (isNaN(t) || Infinity === t) {
o = isNaN(t) ? 1 : 0;
s = h;
} else {
s = Math.floor(Math.log(t) / Math.LN2);
if (t * (c = Math.pow(2, -s)) < 1) {
s--;
c *= 2;
}
if ((t += s + u >= 1 ? d / c : d * Math.pow(2, 1 - u)) * c >= 2) {
s++;
c /= 2;
}
if (s + u >= h) {
o = 0;
s = h;
} else if (s + u >= 1) {
o = (t * c - 1) * Math.pow(2, n);
s += u;
} else {
o = t * Math.pow(2, u - 1) * Math.pow(2, n);
s = 0;
}
}
for (;n >= 8; e[i + l] = 255 & o, l += p, o /= 256, n -= 8) ;
s = s << n | o;
f += n;
for (;f > 0; e[i + l] = 255 & s, l += p, s /= 256, f -= 8) ;
e[i + l - p] |= 128 * b;
};
}, {} ],