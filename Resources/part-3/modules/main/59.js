59: [ function(e, t) {
"use strict";
var i = e("../../../errors").codes.ERR_INVALID_OPT_VALUE;
function r(e, t, i) {
return null != e.highWaterMark ? e.highWaterMark : t ? e[i] : null;
}
t.exports = {
getHighWaterMark: function(e, t, n, a) {
var s = r(t, a, n);
if (null != s) {
if (!isFinite(s) || Math.floor(s) !== s || s < 0) throw new i(a ? n : "highWaterMark", s);
return Math.floor(s);
}
return e.objectMode ? 16 : 16384;
}
};
}, {
"../../../errors": 47
} ],