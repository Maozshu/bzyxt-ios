OptionalTrickPoolUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "31709HIEUpIpbfgakUQX9+4", "OptionalTrickPoolUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/TrickLotteryModel"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../utils3/EvName3"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.lineTemplate = null;
e.skillTemplate = null;
e.content = null;
e.sv = null;
e.noneTip = null;
e.redTip = null;
e.toggleBg = null;
e.toggles = [];
e.upId = 0;
e.selectIdx = 0;
e.sType = 0;
e.typeArr = [ 4, 5, 7, 6, 9, 8, 2, 3 ];
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/OptionalTrickPoolUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lineTemplate = this.getPathByNode("box/lineItem");
this.skillTemplate = this.getPathByNode("box/skillItem");
this.content = this.getPathByNode("skillNode/skillScroll/view/content");
this.sv = this.getPathByNode("skillNode/skillScroll");
this.noneTip = this.getPathByNode("skillNode/noneLabel");
this.redTip = this.getPathByNode("tip_1");
this.toggleBg = this.getPathByNode("typeToggles/sprite");
for (var e = 0; e < 8; e++) {
var o = this.getPathByNode("typeToggles/t_" + e);
this.toggles.push(o);
this.addButtonListen(o, this, this.onClickType, e);
}
var i = this.getPathByNode("UINode/back");
this.addButtonListen(i, this, this.onClickBack);
this.doToggle(0);
};
e.prototype.setUpId = function(t) {
this.upId = t;
var e = a.TrickLotteryModel.optionalCd, o = "";
e >= 999 ? o = h.getText(6016215) : e > 0 && (o = h.getText(6016216).replace(/\[1\]/, e));
this.redTip.getComponent(cc.Label).string = o;
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName3.OPTIONAL_CHOOSE_SKILL, this.onChooseEvt, this);
c.MessageCenter.on(p.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName3.OPTIONAL_CHOOSE_SKILL, this.onChooseEvt, this);
c.MessageCenter.off(p.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.onSkillUpSuccess = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onChooseEvt = function(t, e) {
var o = this;
a.TrickLotteryModel.checkIdxSwitchable(this.upId) && (a.TrickLotteryModel.checkSkillSwitchable(e) ? cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/OptionalChooseWarn", cc.Prefab, function(t, i) {
var s = cc.instantiate(i), n = s.addComponent("OptionalChooseWarn");
l.PopUpMgr.addPopUp(s, void 0, void 0, !0);
n.warnSkill(o.upId, e);
}) : u.default.show(h.getText(6016246)));
};
e.prototype.switchType = function(t) {
if (t != this.sType) {
this.sType = t;
this.content.destroyAllChildren();
var e = a.TrickLotteryModel.getTypeSkills(t);
this.sv.active = e.length > 0;
this.noneTip.active = e.length <= 0;
if (e.length > 0) for (var o = Math.ceil(e.length / 3), i = 0; i < o; i++) {
var s = cc.instantiate(this.lineTemplate);
this.content.addChild(s);
for (var n = 0; n < 3; n++) {
var r = 3 * i + n;
if (r >= e.length) break;
var c = cc.instantiate(this.skillTemplate), p = c.addComponent("OptionalTrickItem");
s.getChildByName("p_" + n).addChild(c);
p.showSkill(e[r]);
}
}
}
};
e.prototype.doToggle = function(t) {
if (!(t < 0 || t >= this.toggles.length)) {
this.selectIdx = t;
this.toggleBg.setPosition(this.toggles[t].getPosition());
this.switchType(this.typeArr[t]);
}
};
e.prototype.onClickType = function(t) {
var e = t.node.tag1;
this.doToggle(e);
};
e.prototype.onClickBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../utils3/EvName3": "EvName3"
} ],