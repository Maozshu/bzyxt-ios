8: [ function(e, t, i) {
"use strict";
const r = i;
r._reverse = function(e) {
const t = {};
Object.keys(e).forEach(function(i) {
(0 | i) == i && (i |= 0);
const r = e[i];
t[r] = i;
});
return t;
};
r.der = e("./der");
}, {
"./der": 7
} ],