134: [ function(e, t, i) {
"use strict";
var r = e("../utils").rotr32;
i.ft_1 = function(e, t, i, r) {
return 0 === e ? n(t, i, r) : 1 === e || 3 === e ? s(t, i, r) : 2 === e ? a(t, i, r) : void 0;
};
function n(e, t, i) {
return e & t ^ ~e & i;
}
i.ch32 = n;
function a(e, t, i) {
return e & t ^ e & i ^ t & i;
}
i.maj32 = a;
function s(e, t, i) {
return e ^ t ^ i;
}
i.p32 = s;
i.s0_256 = function(e) {
return r(e, 2) ^ r(e, 13) ^ r(e, 22);
};
i.s1_256 = function(e) {
return r(e, 6) ^ r(e, 11) ^ r(e, 25);
};
i.g0_256 = function(e) {
return r(e, 7) ^ r(e, 18) ^ e >>> 3;
};
i.g1_256 = function(e) {
return r(e, 17) ^ r(e, 19) ^ e >>> 10;
};
}, {
"../utils": 135
} ],