SkillPracticeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f5c43WeNP1I56NW4u4swmSQ", "SkillPracticeUI");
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
o.SkillPracticeUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/models/NonBattleBuffModel"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/RumorModel"), g = t("../../../scripts/models/SkillUpgradeModel"), f = t("../../../scripts/models/StoreModel"), m = t("../../../scripts/models/UserModel"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/gui/uicomponents/UIComponent"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.label1 = null;
e.label2 = null;
e.sitSp = null;
e.spineNode = null;
e.selectBtnIndex = -1;
e.durationTime = 0;
e.HPLabel = null;
e.MPLabel = null;
e.waterfall = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.waterfall = this.getPathByNode("spineNode2");
this.setSkeletonData(this.waterfall, "ui/uiSpine/xiulian/pubu_bg", "pubu_bg", 1);
for (var e = [ 4, 8, 248 ], o = 1; o < 4; o++) {
var i = this.getPathByNode("Button" + o);
i.getComponentInChildren(cc.Label).string = r.getText(e[o - 1]);
this.addButtonListen(i, this, this.onChangePage, o);
}
this.label1 = this.getPathByNode("label1");
this.addButtonListen(this.label1, this, function() {
f.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
this.label2 = this.getPathByNode("label2");
this.addButtonListen(this.label2, this, function() {
f.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
this.sitSp = this.getPathByNode("sit_woman");
this.spineNode = this.getPathByNode("spineNode2/spineNode");
m.UserModel.entity.sex;
var s = 1 == m.UserModel.entity.sex ? "dazuo_girl" : "dazuo_boy";
Math.floor(m.UserModel.entity.hp.remaining / m.UserModel.entity.hp.limit) < .7 ? this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "dazuo2", this.spineNode.scale) : this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "dazuo", this.spineNode.scale);
this.HPLabel = this.getPathByNode("HPLabel");
this.MPLabel = this.getPathByNode("MPLabel");
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(v.EvName.REQ_BREAK_RET, this.onBreakEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(v.EvName.REQ_BREAK_RET, this.onBreakEvent, this);
};
e.prototype.onEnable = function() {
this.showTimesNum();
this.updatePlayerStatus();
};
e.prototype.onChangePage = function(t) {
var e = t.node.tag1;
this.selectBtnIndex = e;
switch (e) {
case 1:
this.onClickSitDown();
break;

case 2:
this.onClickPractSkill();
break;

case 3:
this.onClickBreak();
}
};
e.prototype.onClickSitDown = function() {
g.SkillUpgradeModel.popUpSitDown();
};
e.prototype.onClickPractSkill = function() {
g.SkillUpgradeModel.popUpSkillList();
};
e.prototype.onClickBreak = function() {
g.SkillUpgradeModel.popUpBreakSkillList();
};
e.prototype.onBreakEvent = function() {
var t = {
pathName: "comUI/ONHookUI",
scriptName: "BreakUI"
};
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
l.default.promiseLoad("comUI/ONhookBgUI", t, function(e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
var i = o.addComponent("BreakBgUI");
i.setData(t);
i.setLabelTitle(r.getText(263));
a.MessageCenter.dispatch(v.EvName.CLOSE_MAIN_MENU);
a.MessageCenter.dispatch(v.EvName.CLOSE_SKILL_CHOOSE_UI);
});
});
};
e.prototype.showTimesNum = function() {
var t = d.RoleOtherInfo.gengudanTime, e = Math.floor(t / 3600);
t -= 3600 * e;
var o = Math.floor(t / 60), i = Math.floor(t - 60 * o), s = e >= 10 ? e : "0" + e, n = o >= 10 ? o : "0" + o, a = i >= 10 ? i : "0" + i;
this.label1.getComponent(cc.Label).string = r.getText(3429) + s + ":" + n + ":" + a;
if (h.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var c = h.NonBattleBuffModel.tbbByID[1043].duration;
this.durationTime = c / 1e3;
this.durationTime > 0 ? this.label2.getComponent(cc.Label).string = r.getText(4060) + u.RumorModel.showSecondTime(this.durationTime) : this.label2.getComponent(cc.Label).string = r.getText(4060) + "00:00:00";
} else this.label2.getComponent(cc.Label).string = r.getText(4060) + "00:00:00";
};
e.prototype.updatePlayerStatus = function() {
var t = m.UserModel.entity;
this.HPLabel.getComponent(cc.Label).string = r.getText(2) + " :  " + Math.floor(t.hp.remaining) + "/" + Math.floor(t.hp.limit) + "(" + Math.floor(t.hp.limit / t.hp.finalValue * 100) + "%)";
this.MPLabel.getComponent(cc.Label).string = r.getText(3) + " :  " + Math.floor(t.mp.remaining) + "/" + Math.floor(t.mp.limit);
};
e.prototype.update = function() {
this.showTimesNum();
this.updatePlayerStatus();
};
return n([ I ], e);
}(y.UIComponent);
o.SkillPracticeUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/NonBattleBuffModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],