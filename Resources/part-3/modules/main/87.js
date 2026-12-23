87: [ function(e, t, i) {
"use strict";
var r = i;
r.version = e("../package.json").version;
r.utils = e("./elliptic/utils");
r.rand = e("brorand");
r.curve = e("./elliptic/curve");
r.curves = e("./elliptic/curves");
r.ec = e("./elliptic/ec");
r.eddsa = e("./elliptic/eddsa");
}, {
"../package.json": 103,
"./elliptic/curve": 90,
"./elliptic/curves": 93,
"./elliptic/ec": 94,
"./elliptic/eddsa": 97,
"./elliptic/utils": 101,
brorand: 18
} ],