131: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("../common"), n = e("./common"), a = e("minimalistic-assert"), s = i.sum32, o = i.sum32_4, c = i.sum32_5, f = n.ch32, h = n.maj32, u = n.s0_256, d = n.s1_256, l = n.g0_256, p = n.g1_256, b = r.BlockHash, g = [ 1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298 ];
function m() {
if (!(this instanceof m)) return new m();
b.call(this);
this.h = [ 1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225 ];
this.k = g;
this.W = new Array(64);
}
i.inherits(m, b);
t.exports = m;
m.blockSize = 512;
m.outSize = 256;
m.hmacStrength = 192;
m.padLength = 64;
m.prototype._update = function(e, t) {
for (var i = this.W, r = 0; r < 16; r++) i[r] = e[t + r];
for (;r < i.length; r++) i[r] = o(p(i[r - 2]), i[r - 7], l(i[r - 15]), i[r - 16]);
var n = this.h[0], b = this.h[1], g = this.h[2], m = this.h[3], v = this.h[4], y = this.h[5], _ = this.h[6], w = this.h[7];
a(this.k.length === i.length);
for (r = 0; r < i.length; r++) {
var S = c(w, d(v), f(v, y, _), this.k[r], i[r]), k = s(u(n), h(n, b, g));
w = _;
_ = y;
y = v;
v = s(m, S);
m = g;
g = b;
b = n;
n = s(S, k);
}
this.h[0] = s(this.h[0], n);
this.h[1] = s(this.h[1], b);
this.h[2] = s(this.h[2], g);
this.h[3] = s(this.h[3], m);
this.h[4] = s(this.h[4], v);
this.h[5] = s(this.h[5], y);
this.h[6] = s(this.h[6], _);
this.h[7] = s(this.h[7], w);
};
m.prototype._digest = function(e) {
return "hex" === e ? i.toHex32(this.h, "big") : i.split32(this.h, "big");
};
}, {
"../common": 125,
"../utils": 135,
"./common": 134,
"minimalistic-assert": 142
} ],