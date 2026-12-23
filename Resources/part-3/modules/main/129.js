129: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("../common"), n = e("./common"), a = i.rotl32, s = i.sum32, o = i.sum32_5, c = n.ft_1, f = r.BlockHash, h = [ 1518500249, 1859775393, 2400959708, 3395469782 ];
function u() {
if (!(this instanceof u)) return new u();
f.call(this);
this.h = [ 1732584193, 4023233417, 2562383102, 271733878, 3285377520 ];
this.W = new Array(80);
}
i.inherits(u, f);
t.exports = u;
u.blockSize = 512;
u.outSize = 160;
u.hmacStrength = 80;
u.padLength = 64;
u.prototype._update = function(e, t) {
for (var i = this.W, r = 0; r < 16; r++) i[r] = e[t + r];
for (;r < i.length; r++) i[r] = a(i[r - 3] ^ i[r - 8] ^ i[r - 14] ^ i[r - 16], 1);
var n = this.h[0], f = this.h[1], u = this.h[2], d = this.h[3], l = this.h[4];
for (r = 0; r < i.length; r++) {
var p = ~~(r / 20), b = o(a(n, 5), c(p, f, u, d), l, i[r], h[p]);
l = d;
d = u;
u = a(f, 30);
f = n;
n = b;
}
this.h[0] = s(this.h[0], n);
this.h[1] = s(this.h[1], f);
this.h[2] = s(this.h[2], u);
this.h[3] = s(this.h[3], d);
this.h[4] = s(this.h[4], l);
};
u.prototype._digest = function(e) {
return "hex" === e ? i.toHex32(this.h, "big") : i.split32(this.h, "big");
};
}, {
"../common": 125,
"../utils": 135,
"./common": 134
} ],