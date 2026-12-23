SchoolTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3d421dwWdRKoIKirDPowO/B", "SchoolTaskUI");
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
o.SchoolTaskUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/SchoolModel"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/mgrs/GSceneMgr"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/MenpaiMissionUI";
e.backBtn = null;
e.titleLabel = null;
e.icon = null;
e.tipsBtn = null;
e.desLabel = null;
e.content = null;
e.numLabel = null;
e.btn = null;
e.btn2 = null;
e.item = null;
e.svList = [];
e._currentSelectItem = null;
e.currentScrollIndex = -1;
e.roleSchoolLevel = 0;
e.taskData = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
v.GSceneMgr.hideScene();
this.backBtn = this.getPathByNode("bg1/button");
this.addButtonListen(this.backBtn, this, this.onBackClick);
this.titleLabel = this.getPathByNode("background/bg_002/label");
this.icon = this.getPathByNode("background/bg_002/icon");
this.tipsBtn = this.getPathByNode("background/bg_002/B_explain");
this.addButtonListen(this.tipsBtn, this, this.onTispClick);
this.desLabel = this.getPathByNode("background/Bg/sprite2/label2");
this.content = this.getPathByNode("background/Bg/scrollview/view/content");
this.btn = this.getPathByNode("background/Bg/button");
this.addButtonListen(this.btn, this, this.onClickCon, 1);
this.btn2 = this.getPathByNode("background/Bg/button2");
this.addButtonListen(this.btn2, this, this.onClickCon, 2);
this.numLabel = this.getPathByNode("background/Bg/label3");
this.item = this.getPathByNode("DailyMissonItem");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(g.EvName.SELECT_SCHOOL_TASK_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.on(g.EvName.REFRESH_SCHOOL_TASK_DATA, this.refreshData, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(g.EvName.SELECT_SCHOOL_TASK_ITEM_EVENT, this.selectItemEvent, this);
c.MessageCenter.off(g.EvName.REFRESH_SCHOOL_TASK_DATA, this.refreshData, this);
};
e.prototype.start = function() {
this.data = d.SchoolModel.schoolTaskData.schoolTask[d.SchoolModel.othenSchool];
d.SchoolModel.dateFinishTimes = this.data.dateFinishTimes;
this.titleLabel.getComponent(cc.Label).string = a.getText(4654);
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + d.SchoolModel.othenSchool);
this.roleSchoolLevel = this.data.roleSchoolLevel;
d.SchoolModel.roleSchoolLevel = this.roleSchoolLevel;
this.taskData = d.SchoolModel.getTaskListData();
this.addItem(this.taskData);
var t = r.getSectLevelData(u.RoleBaseInfo.school, this.roleSchoolLevel);
this.numLabel.getComponent(cc.Label).string = a.getText(6032) + "(" + d.SchoolModel.dateFinishTimes + "/" + t.num + ")";
};
e.prototype.onBackClick = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTispClick = function() {
f.default.show(a.getText(6007));
};
e.prototype.onClickCon = function(t) {
1 == t.node.tag1 ? p.default.prefabs.load("menpai/reputation", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("MyReputationUI");
}) : 9 == u.RoleBaseInfo.school && d.SchoolModel.schoolTaskData.affiliationSchool != d.SchoolModel.othenSchool ? f.default.show(a.getText(6065)) : d.SchoolModel.reqSchoolReceiveWages();
};
e.prototype.selectItemEvent = function(t, e) {
if (this.currentScrollIndex != e) {
this._currentSelectItem && this._currentSelectItem.selectEvent();
this.currentScrollIndex = e;
this._currentSelectItem = this.svList[this.currentScrollIndex].getComponent("SchoolTaskRenderUI");
this._currentSelectItem.selectEvent();
}
this.setLabelDes(e);
};
e.prototype.setLabelDes = function(t) {
var e = r.getItem(this.taskData[t].taskId, "sect_misson"), o = a.getText(e["word" + d.SchoolModel.othenSchool]), i = this.taskData[t];
if (1 == e.flag[0]) {
var s = r.getItem(i.value, "npc");
o = o.replace(/\[1\]/, a.getText(s.NpcName));
} else if (2 == e.flag[0]) {
var n = r.getItem(i.value, "item");
o = o.replace(/\[1\]/, a.getText(n.Name));
} else 3 == e.flag[0] && (o = o.replace(/\[1\]/, a.getText([ 6027, 6028, 6029, 6030 ][i.value - 1])));
e.variable > 0 && (o = o.replace(/\[2\]/, e.variable));
this.desLabel.getComponent(cc.Label).string = o;
};
e.prototype.refreshData = function() {
this.data = d.SchoolModel.schoolTaskData.schoolTask[d.SchoolModel.othenSchool];
d.SchoolModel.dateFinishTimes = this.data.dateFinishTimes;
this.taskData = d.SchoolModel.getTaskListData();
this.roleSchoolLevel = this.data.roleSchoolLevel;
d.SchoolModel.roleSchoolLevel = this.roleSchoolLevel;
var t = r.getSectLevelData(u.RoleBaseInfo.school, this.roleSchoolLevel);
this.numLabel.getComponent(cc.Label).string = a.getText(6032) + "(" + d.SchoolModel.dateFinishTimes + "/" + t.num + ")";
};
e.prototype.addItem = function(t) {
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
o.addComponent("SchoolTaskRenderUI").setData(t[e], this.roleSchoolLevel, t[e].i, e);
this.svList.push(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
v.GSceneMgr.showScene();
};
return n([ y ], e);
}(m.UIComponent);
o.SchoolTaskUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],