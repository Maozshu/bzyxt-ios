OptionalChooseWarn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "db23cDt6JFOv50kuf5DueR5", "OptionalChooseWarn");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/TrickLotteryModel"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../utils3/EvName3"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillName = null;
e.confirmBtnCom = null;
e.cBtnTitle = null;
e.redTip = null;
e.timer = 3;
e.startT = 0;
e.upId = 0;
e.skillId = 0;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/OptionalChooseWarn"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillName = this.getPathByNode("bg/sLay/skillName").getComponent(cc.Label);
this.confirmBtnCom = this.getPathByNode("bg/btns/btn_0").getComponent(cc.Button);
var e = this.getPathByNode("bg/btns/btn_1");
this.addButtonListen(this.confirmBtnCom.node, this, this.onClick, 0);
this.addButtonListen(e, this, this.onClick, 1);
this.cBtnTitle = this.getPathByNode("bg/btns/btn_0/title").getComponent(cc.Label);
this.redTip = this.getPathByNode("bg/warn").getComponent(cc.Label);
this.startT = Date.now();
this.cBtnTitle.node.color = cc.color(155, 155, 155);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.onSkillUpSuccess = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.warnSkill = function(t, e) {
this.upId = t;
this.skillId = e;
var o = c.getItem(e, "skill"), i = "";
o && (i = a.getText(o.Name));
this.skillName.string = i;
var s = p.TrickLotteryModel.optionalCd, n = "";
s >= 999 ? n = a.getText(6016215) : s > 0 && (n = a.getText(6016216).replace(/\[1\]/, s));
this.redTip.string = n;
};
e.prototype.update = function() {
if (this.timer > 0) {
var t = Math.floor((Date.now() - this.startT) / 1e3), e = "";
if (t >= this.timer) {
this.timer = 0;
this.cBtnTitle.node.color = cc.color(0, 0, 0, 255);
} else e = "(" + (this.timer - t) + ")";
this.cBtnTitle.string = a.getText(332) + e;
}
};
e.prototype.onClick = function(t) {
if (0 === t.node.tag1) {
if (this.timer > 0 || this.skillId <= 0) return;
p.TrickLotteryModel.reqOptionalSkillUp(this.upId, this.skillId);
}
l.PopUpMgr.removePopUp(this.node);
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../utils3/EvName3": "EvName3"
} ],