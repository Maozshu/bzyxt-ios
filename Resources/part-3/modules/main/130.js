130: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("./256");
function n() {
if (!(this instanceof n)) return new n();
r.call(this);
this.h = [ 3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428 ];
}
i.inherits(n, r);
t.exports = n;
n.blockSize = 512;
n.outSize = 224;
n.hmacStrength = 192;
n.padLength = 64;
n.prototype._digest = function(e) {
return "hex" === e ? i.toHex32(this.h.slice(0, 7), "big") : i.split32(this.h.slice(0, 7), "big");
};
}, {
"../utils": 135,
"./256": 131
} ],