SquareTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "89a28y+yn1I34mdHc0MQVS7", "SquareTrigger");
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
o.SquareTrigger = void 0;
var r = t("../../gameconfigs/LangMgr"), a = t("../../models/ColorVerModel"), s = t("./EventTrigger"), l = t("../../gui/uicomponents/Alert"), c = t("../../models/SchoolSquareModel"), p = t("../../mgrs/GSceneMgr"), h = t("../../models/InnManageModel"), u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.school = 0;
e.isTouch = !0;
return e;
}
e.prototype.execute = function() {
var t = this;
if (!p.GSceneMgr.showingMiniMap) if (0 == a.ColorVerModel.colorState) {
if (this.isTouch) {
this.isTouch = !1;
h.InnManageModel.lockState = !0;
c.SchoolSquareModel.isCollective = 0;
c.SchoolSquareModel.curMapId = this._name.split(":")[0];
c.SchoolSquareModel.reqIntoSchoolSquare(this.school);
}
var e = setTimeout(function() {
t.isTouch = !0;
h.InnManageModel.lockState = !1;
clearTimeout(e);
}, 500);
} else l.default.show(r.getText(4282));
};
return e;
}(s.EventTrigger);
o.SquareTrigger = u;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/InnManageModel": "InnManageModel",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"./EventTrigger": "EventTrigger"
} ],