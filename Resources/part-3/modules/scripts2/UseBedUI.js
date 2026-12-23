UseBedUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "68781JpWUJLHbpOVv4htai6", "UseBedUI");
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
o.UseBedUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/battlesystem/SkillTypes"), l = t("../../../scripts/models/MarryModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/SkillUpgradeModel"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/NonBattleBuffModel"), g = t("../../../scripts/models/RumorModel"), f = t("../../../scripts/models/UserModel"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/models/SkillTable"), y = t("../../../scripts/models/TrainingMpModel"), I = t("../../../scripts/models/IceBedModel"), b = t("../../../scripts/core/events/MessageCenter"), C = t("../../../scripts/utils/EvName"), _ = t("../../../scripts/models/StoreModel"), M = cc._decorator.ccclass, B = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "checkNpc/UserBedUI";
e.Button1 = null;
e.Button2 = null;
e.Button3 = null;
e.label1 = null;
e.label2 = null;
e.label3 = null;
e.label4 = null;
e.sitSp = null;
e.durationTime = 0;
e.spineNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.Button1 = this.getPathByNode("Button1");
this.Button2 = this.getPathByNode("Button2");
this.Button3 = this.getPathByNode("Button3");
this.label1 = this.getPathByNode("label1");
this.addButtonListen(this.label1, this, function() {
_.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
var e = this.label1.getChildByName("add");
this.addButtonListen(e, this, function() {
_.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
this.label2 = this.getPathByNode("label2");
this.addButtonListen(this.label2, this, function() {
_.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
var o = this.label2.getChildByName("add");
this.addButtonListen(o, this, function() {
_.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
this.label3 = this.getPathByNode("label3");
this.label4 = this.getPathByNode("label4");
this.sitSp = this.getPathByNode("sit_woman");
this.spineNode = this.getPathByNode("spineNode");
this.Button1.getComponentInChildren(cc.Label).string = a.getText(913);
this.Button2.getComponentInChildren(cc.Label).string = a.getText(4);
this.Button3.getComponentInChildren(cc.Label).string = a.getText(8);
this.addButtonListen(this.Button1, this, this.onReviceClickEvent);
this.addButtonListen(this.Button2, this, this.onHungClickEvent);
this.addButtonListen(this.Button3, this, this.onTrainClickEvent);
};
e.prototype.addEventListeners = function() {
b.MessageCenter.on(C.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
};
e.prototype.removeEventListeners = function() {
b.MessageCenter.off(C.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
};
e.prototype.start = function() {
I.IceBedModel.setIceBed(1);
var t = l.MarryModel.bedLevel, e = r.getItem(t, "bedlevel"), o = a.getText(e.name);
this.label3.getComponent(cc.Label).string = o;
this.label4.getComponent(cc.Label).string = a.getText(e.description).replace(/\[2\]/, o);
this.showTimesNum();
var i = "dazuo_boy";
1 == f.UserModel.entity.sex && (i = "dazuo_girl");
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + i, "dazuo");
};
e.prototype.showTimesNum = function() {
var t = d.RoleOtherInfo.gengudanTime, e = Math.floor(t / 3600);
t -= 3600 * e;
var o = Math.floor(t / 60), i = Math.floor(t - 60 * o), s = e >= 10 ? e : "0" + e, n = o >= 10 ? o : "0" + o, r = i >= 10 ? i : "0" + i;
this.label1.getComponent(cc.Label).string = a.getText(3429) + s + ":" + n + ":" + r;
if (u.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var c = u.NonBattleBuffModel.tbbByID[1043].duration;
this.durationTime = c / 1e3;
this.durationTime > 0 ? this.label2.getComponent(cc.Label).string = a.getText(4060) + g.RumorModel.showSecondTime(this.durationTime) : this.label2.getComponent(cc.Label).string = a.getText(4060) + "00:00:00";
} else this.label2.getComponent(cc.Label).string = a.getText(4060) + "00:00:00";
};
e.prototype.onReviceClickEvent = function() {
var t = f.UserModel.entity;
t.mp.remaining >= t.mp.limit ? m.default.show(a.getText(917)) : t.hunger.remaining <= 0 ? m.default.show(a.getText(386)) : v.SkillTable.getSkillsByType(c.NEIGONG).length <= 1 ? m.default.show(a.getText(437)) : y.TrainingMpModel.startRecoverMp();
};
e.prototype.onHungClickEvent = function() {
h.SkillUpgradeModel.popUpSitDown();
};
e.prototype.onTrainClickEvent = function() {
h.SkillUpgradeModel.popUpSkillList(1);
};
e.prototype.onMpRecoverStarted = function() {
b.MessageCenter.dispatch(C.EvName.SHOW_SKILL_CHILD_UI, {
viewName: "SkillHealmpUI",
scriptName: "SkillHealmpUI"
});
};
e.prototype.update = function() {
this.showTimesNum();
};
return n([ M ], e);
}(p.UIComponent);
o.UseBedUI = B;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/IceBedModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/NonBattleBuffModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/TrainingMpModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],