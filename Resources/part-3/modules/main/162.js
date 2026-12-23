162: [ function(e, t) {
var i = e("bn.js"), r = e("safe-buffer").Buffer;
t.exports = function(e, t) {
return r.from(e.toRed(i.mont(t.modulus)).redPow(new i(t.publicExponent)).fromRed().toArray());
};
}, {
"bn.js": 159,
"safe-buffer": 182
} ],