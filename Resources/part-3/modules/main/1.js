1: [ function(e, t, i) {
"use strict";
const r = i;
r.bignum = e("bn.js");
r.define = e("./asn1/api").define;
r.base = e("./asn1/base");
r.constants = e("./asn1/constants");
r.decoders = e("./asn1/decoders");
r.encoders = e("./asn1/encoders");
}, {
"./asn1/api": 2,
"./asn1/base": 4,
"./asn1/constants": 8,
"./asn1/decoders": 10,
"./asn1/encoders": 13,
"bn.js": 15
} ],