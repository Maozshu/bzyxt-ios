PartnerUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f6168S/9pVMpIviNK08D8TN", "PartnerUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerUtil = void 0;
var i = function() {
function t() {}
t.prototype.getPointOnLine = function(t, e, o) {
if (o < 0 || o > 1) throw new Error("百分比必须在0到1之间");
return {
x: t.x + (e.x - t.x) * o,
y: t.y + (e.y - t.y) * o
};
};
t.prototype.calculateDistance = function(t, e) {
var o = e.x - t.x, i = e.y - t.y;
return Math.sqrt(o * o + i * i);
};
t.prototype.getPointByDistance = function(t, e, o) {
var i = o / this.calculateDistance(t, e);
return this.getPointOnLine(t, e, i);
};
return t;
}();
o.PartnerUtil = new i();
cc._RF.pop();
}, {} ],