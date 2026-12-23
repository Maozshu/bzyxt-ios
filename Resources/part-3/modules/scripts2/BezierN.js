BezierN: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f3c89rxZtBICK5OparWXG1Y", "BezierN");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BezierN = void 0;
var i = function() {
function t(t) {
this.controllerPointList = [];
this.controllerPointList = t;
}
t.prototype.getPointList = function(t) {
for (var e = this.controllerPointList.length, o = [ 1, 1 ], i = 3; i < e + 1; i++) {
for (var s = [], n = 0; n < o.length; n++) s.push(o[n]);
o[0] = 1;
o[i - 1] = 1;
for (var r = 0; r < s.length - 1; r++) o[r + 1] = s[r] + s[r + 1];
}
var a = [];
for (n = 0; n < t; n++) {
r = n / t;
var c = cc.v3(0, 0, 0);
for (i = 0; i < e; i++) {
var l = e - 1 - i, p = i, h = o[i] * Math.pow(1 - r, l) * Math.pow(r, p);
c.add(cc.v3(this.controllerPointList[i]).multiplyScalar(h));
}
a.push(c);
}
return a;
};
return t;
}();
o.BezierN = i;
cc._RF.pop();
}, {} ],