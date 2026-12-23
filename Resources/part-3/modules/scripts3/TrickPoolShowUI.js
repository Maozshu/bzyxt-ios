TrickPoolShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9fb68ndqodLb6euSM0CqNLA", "TrickPoolShowUI");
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
o.TrickPoolShowUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/core/events/MessageCenter"), c = t("../../../../../scripts/utils/EvName"), p = t("../../../../model3/TrickLotteryModel"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillNode = null;
e.trickNode = null;
e.toggles = Array();
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.refreshTanHao();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.TRICK_LOTTERY_SHOW_TRICK, this.showTrick, this);
a.MessageCenter.on(c.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.refreshTanHao, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.TRICK_LOTTERY_SHOW_TRICK, this.showTrick, this);
a.MessageCenter.off(c.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.refreshTanHao, this);
};
e.prototype.refreshTanHao = function() {
for (var t = 0; t < this.toggles.length; t++) {
var e = this.toggles[t], o = parseInt(e.checkEvents[0].customEventData);
e.node.getChildByName("tanHao").active = p.TrickLotteryModel.typeSkillCanGetReward(o);
}
};
e.prototype.showTrick = function(t, e) {
this.skillNode.active = !1;
this.trickNode.active = !0;
this.trickNode.getComponent("TrickShowTrickUI").loadSkill(e);
};
e.prototype.showSkill = function() {
this.skillNode.active = !0;
this.trickNode.active = !1;
};
e.prototype.onCheckTypeToggle = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
this.showSkill();
this.skillNode.getComponent("TrickShowSkillUI").loadSkills(e);
};
n([ u(cc.Node) ], e.prototype, "skillNode", void 0);
n([ u(cc.Node) ], e.prototype, "trickNode", void 0);
n([ u([ cc.Toggle ]) ], e.prototype, "toggles", void 0);
return n([ h ], e);
}(r.UIComponent);
o.TrickPoolShowUI = d;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],