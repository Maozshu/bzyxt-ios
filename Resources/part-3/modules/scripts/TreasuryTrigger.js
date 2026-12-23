TreasuryTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eda6duz/clNu5tUZ6JufaYO", "TreasuryTrigger");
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
o.TreasuryTrigger = void 0;
var r = t("../../gui/uicomponents/Alert"), a = t("../../models/HalloweenModel"), s = t("../../models/vos/RoleBaseInfo"), l = t("./EventTrigger"), c = t("../../gameconfigs/LangMgr"), p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskId = 0;
return e;
}
e.prototype.execute = function() {
var t = this._name.split(":")[0], e = s.RoleBaseInfo.finishTaskObj;
0 == this.taskId ? a.HalloweenModel.reqGetTowerNum(t) : e.hasOwnProperty(this.taskId) ? a.HalloweenModel.reqGetTowerNum(t) : r.default.show(c.getText(3808));
};
return e;
}(l.EventTrigger);
o.TreasuryTrigger = p;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../models/HalloweenModel": "HalloweenModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./EventTrigger": "EventTrigger"
} ],