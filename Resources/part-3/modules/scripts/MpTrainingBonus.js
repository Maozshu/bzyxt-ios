MpTrainingBonus: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d021cRZsNJP65NAigNO3Jxb", "MpTrainingBonus");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MpTrainingBonus = void 0;
var r = t("./TimeBasedBuff"), a = t("../../gameconfigs/CFMgr"), s = t("../NonBattleBuffModel"), l = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.apply = function() {
var t = a.getItem(this.id, "buff");
s.NonBattleBuffModel.addBonus(this.id, t.DataN.length > 0 ? t.DataN[0] : 0);
};
e.prototype.dispose = function() {
a.getItem(this.id, "buff");
s.NonBattleBuffModel.removeBonus(this.id);
};
return e;
}(r.TimeBasedBuff);
o.MpTrainingBonus = l;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../NonBattleBuffModel": "NonBattleBuffModel",
"./TimeBasedBuff": "TimeBasedBuff"
} ],