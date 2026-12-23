SkillHealUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fdf1eL2zDBNy5XnC2XWiZmD", "SkillHealUI");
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
o.SkillHealUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/battlesystem/SkillTypes"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/InventoryDB"), h = t("../../../scripts/models/RoleOtherInfo"), d = t("../../../scripts/models/SkillModel"), u = t("../../../scripts/models/SkillTable"), g = t("../../../scripts/models/StoreModel"), f = t("../../../scripts/models/TrainingMpModel"), m = t("../../../scripts/models/UserModel"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/gui/uicomponents/Alert"), I = t("../../../scripts/gui/uicomponents/UIComponent"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.label1 = null;
e.label2 = null;
e.sitSp = null;
e.selectBtnIndex = -1;
e.spineNode = null;
e.HPLabel = null;
e.MPLabel = null;
e.aniName = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = [ 913, 5, 6 ], o = 1; o < 4; o++) {
var i = this.getPathByNode("Button" + o);
i.getComponentInChildren(cc.Label).string = r.getText(e[o - 1]);
this.addButtonListen(i, this, this.onChangePage, o);
}
this.label1 = this.getPathByNode("label1");
this.addButtonListen(this.label1, this, function() {
g.StoreModel.reqStoreList({
type: 1,
back: 1
});
});
this.label2 = this.getPathByNode("label2");
this.label2.active = !1;
this.sitSp = this.getPathByNode("sit_woman");
this.spineNode = this.getPathByNode("spineNode2/spineNode");
m.UserModel.entity.sex;
var s = 1 == m.UserModel.entity.sex ? "dazuo_girl" : "dazuo_boy";
if (Math.floor(m.UserModel.entity.hp.remaining / m.UserModel.entity.hp.limit) < .7) {
this.aniName = "dazuo2";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "dazuo2", this.spineNode.scale);
} else {
this.aniName = "dazuo";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "dazuo", this.spineNode.scale);
}
this.HPLabel = this.getPathByNode("HPLabel");
this.MPLabel = this.getPathByNode("MPLabel");
};
e.prototype.setData = function(t) {
this.data = t;
var e = Math.floor(m.UserModel.entity.hp.remaining / m.UserModel.entity.hp.limit);
if (this.spineNode) if (e < .7 && "dazuo2" != this.aniName) {
this.aniName = "dazuo2";
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, this.aniName, !0);
} else if (e >= .7 && "dazuo" != this.aniName) {
this.aniName = "dazuo";
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, this.aniName, !0);
}
};
e.prototype.updatePlayerStatus = function() {
var t = m.UserModel.entity;
this.HPLabel.getComponent(cc.Label).string = r.getText(2) + " :  " + Math.floor(t.hp.remaining) + "/" + Math.floor(t.hp.limit) + "(" + Math.floor(t.hp.limit / t.hp.finalValue * 100) + "%)";
this.MPLabel.getComponent(cc.Label).string = r.getText(3) + " :  " + Math.floor(t.mp.remaining) + "/" + Math.floor(t.mp.limit);
var e = Math.floor(m.UserModel.entity.hp.remaining / m.UserModel.entity.hp.limit);
if (this.spineNode) if (e < .7 && "dazuo2" != this.aniName) {
this.aniName = "dazuo2";
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, this.aniName, !0);
} else if (e >= .7 && "dazuo" != this.aniName) {
this.aniName = "dazuo";
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, this.aniName, !0);
}
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(v.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(v.EvName.ON_MP_RECOVER_STARTED, this.onMpRecoverStarted, this);
};
e.prototype.onEnable = function() {
this.updatePlayerStatus();
};
e.prototype.onChangePage = function(t) {
var e = t.node.tag1;
if (e != this.selectBtnIndex) {
this.selectBtnIndex = e;
switch (e) {
case 1:
this.onClickRestorMp();
break;

case 2:
this.onClickBreathe();
break;

case 3:
this.onClickHeal();
}
this.selectBtnIndex = -1;
}
};
e.prototype.onClickRestorMp = function() {
var t = m.UserModel.entity;
t.mp.remaining >= t.mp.limit ? y.default.show(r.getText(917)) : t.hunger.remaining <= 0 ? y.default.show(r.getText(386)) : u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1 ? y.default.show(r.getText(437)) : f.TrainingMpModel.startRecoverMp();
};
e.prototype.onClickBreathe = function() {
var t = m.UserModel.entity;
if (t.hp.remaining >= t.hp.limit) y.default.show(r.getText(81)); else if (t.mp.remaining <= 0) y.default.show(r.getText(82)); else if (t.hunger.remaining <= 0) y.default.show(r.getText(386)); else if (u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1) y.default.show(r.getText(437)); else {
t.breathe();
d.SkillModel.reqUploadHeal();
c.MessageCenter.dispatch(v.EvName.ON_MP_RECOVER_STARTED, 1);
}
};
e.prototype.onClickHeal = function() {
var t = m.UserModel.entity;
if (t.hunger.remaining <= 0) y.default.show(r.getText(386)); else if (t.hp.limit >= t.hp.finalValue) y.default.show(r.getText(405)); else if (t.mp.remaining <= 0) y.default.show(r.getText(82)); else if (u.SkillTable.getSkillsByType(a.NEIGONG).length <= 1) y.default.show(r.getText(437)); else {
t.regenerate();
d.SkillModel.reqUploadHeal();
c.MessageCenter.dispatch(v.EvName.ON_MP_RECOVER_STARTED, 2);
}
};
e.prototype.onMpRecoverStarted = function(t, e) {
var o = {
viewName: "SkillHealmpUI",
scriptName: "SkillHealmpUI",
type: e
};
c.MessageCenter.dispatch(v.EvName.SHOW_SKILL_CHILD_UI, o);
};
e.prototype.onEndMpRecEvent = function() {
c.MessageCenter.dispatch(v.EvName.CHANGE_ROLE_INFO);
};
e.prototype.update = function() {
var t = l.TimeMgr.getSTimestamp(), e = h.RoleOtherInfo.supplyPackageTime;
if (0 == e || t >= e) this.label1.getComponent(cc.Label).string = r.getText(3147) + "00:00:00"; else {
var o = e - t;
this.label1.getComponent(cc.Label).string = r.getText(3147) + p.InventoryDB.getDurationTime(o);
}
this.updatePlayerStatus();
};
return n([ b ], e);
}(I.UIComponent);
o.SkillHealUI = C;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/TrainingMpModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],