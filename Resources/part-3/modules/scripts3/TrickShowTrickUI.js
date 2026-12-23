TrickShowTrickUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c68d1A9LehJwLxizlK26Li8", "TrickShowTrickUI");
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
o.TrickShowTrickUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../model3/SkillKnackModel"), l = t("../../../../model3/TrickLotteryModel"), h = t("../../../../../scripts/core/events/MessageCenter"), u = t("../../../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.des = null;
e.des2 = null;
e.btnReward = null;
e.tanHao = null;
e.content = null;
e.trickToggle = null;
e.lvToggle1 = null;
e.lv = 0;
e.skillId = 0;
e.tricks = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.trickToggle.removeFromParent(!1);
this.des = this.getPathByNode("scrollview/view/content/des").getComponent(cc.Label);
this.des2 = this.getPathByNode("des2").getComponent(cc.Label);
this.addButtonListen(this.btnReward, this, this.onClickReward);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.onGetAchievementReward, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.onGetAchievementReward, this);
};
e.prototype.onGetAchievementReward = function() {
this.tanHao.active = l.TrickLotteryModel.skillCanGetReward(this.skillId);
};
e.prototype.onClickReward = function() {
l.TrickLotteryModel.openAchievementUI([ "TrickShowTrickUI", this.skillId ]);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.trickToggle.destroy();
};
e.prototype.loadTricks = function() {
this.content.removeAllChildren();
for (var t = 0; t < this.tricks.length; t++) {
var e = cc.instantiate(this.trickToggle);
this.content.addChild(e);
e.getComponent(cc.Toggle).checkEvents[0].customEventData = t.toString();
var o = a.getItem(this.tricks[t], "skill_Trick");
e.getComponentInChildren(cc.Label).string = c.getText(o.nameID);
e.getChildByName("learn").active = p.SkillKnackModel.isHasKnackOrHigher(this.tricks[t]);
}
};
e.prototype.setReward = function() {
this.btnReward.active = l.TrickLotteryModel.hasAchievement(this.skillId);
this.tanHao.active = l.TrickLotteryModel.skillCanGetReward(this.skillId);
};
e.prototype.setDes = function(t) {
var e = a.getItem(t, "skill_Trick");
this.des.string = "        " + c.getText(e.Trick_skill_des);
var o = a.getItem(e.Trick_use_skill, "skill"), i = [ 8107, 8108, 8109 ][e.Trick_use_quality - 1];
this.des2.string = c.getText(6000445) + c.getText(o.Name) + "·" + c.getText(i);
};
e.prototype.refresh = function() {
this.tricks = l.TrickLotteryModel.getTrickIds(this.skillId, this.lv);
if (this.tricks.length > 0) {
this.setDes(this.tricks[0]);
this.setReward();
this.loadTricks();
}
};
e.prototype.loadSkill = function(t) {
this.skillId = t;
this.lv = 1;
1 == this.lvToggle1.isChecked && this.refresh();
this.lvToggle1.isChecked = !0;
};
e.prototype.onCheckTrickToggle = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
this.setDes(this.tricks[e]);
};
e.prototype.onCheckLvToggle = function(t) {
this.lv = parseInt(t.checkEvents[0].customEventData);
this.refresh();
};
n([ m(cc.Node) ], e.prototype, "btnReward", void 0);
n([ m(cc.Node) ], e.prototype, "tanHao", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "trickToggle", void 0);
n([ m(cc.Toggle) ], e.prototype, "lvToggle1", void 0);
return n([ g ], e);
}(r.UIComponent);
o.TrickShowTrickUI = f;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/SkillKnackModel": "SkillKnackModel",
"../../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],