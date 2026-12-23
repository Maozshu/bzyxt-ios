MathUtils: [ function(t, e) {
"use strict";
cc._RF.push(e, "1b715KdVHVCF4rPCn+WQxIM", "MathUtils");
var o = t("./ConfigMgr"), i = function() {
function t() {}
t.appearanceScore = function(t, e, i) {
return t * o.getConst("17") - e * o.getConst("18") + i;
};
t.calAppearance = function(e, i, n) {
void 0 === n && (n = 0);
var r = t.appearanceScore(e, i, n), a = o.getTable("face"), s = 0;
for (var l in a) {
var c = a[l];
c.LowerLimit <= r && c.TopLimit >= r && (s = c.Score);
}
return 3 == s && n - i >= 100 ? 4 : s;
};
t.calBody = function(t) {
var e = o.body;
for (var i in e) {
var n = e[i];
if (n.LowerLimit <= t && n.TopLimit >= t) return n.Score;
}
return 0;
};
return t;
}();
e.exports = i;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr"
} ],