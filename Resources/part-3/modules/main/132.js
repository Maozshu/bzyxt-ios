132: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("./512");
function n() {
if (!(this instanceof n)) return new n();
r.call(this);
this.h = [ 3418070365, 3238371032, 1654270250, 914150663, 2438529370, 812702999, 355462360, 4144912697, 1731405415, 4290775857, 2394180231, 1750603025, 3675008525, 1694076839, 1203062813, 3204075428 ];
}
i.inherits(n, r);
t.exports = n;
n.blockSize = 1024;
n.outSize = 384;
n.hmacStrength = 192;
n.padLength = 128;
n.prototype._digest = function(e) {
return "hex" === e ? i.toHex32(this.h.slice(0, 12), "big") : i.split32(this.h.slice(0, 12), "big");
};
}, {
"../utils": 135,
"./512": 133
} ],