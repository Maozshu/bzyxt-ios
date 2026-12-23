SchoolTaskRenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "07336eDAr5EybAqeBXngVil", "SchoolTaskRenderUI");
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
o.SchoolTaskRenderUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/SchoolModel"), h = t("../../../scripts/models/TowerModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EqUtils"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../scripts/mgrs/LayerMgr"), b = t("../../../scripts/utils/MadUtilsTS"), C = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sps = [];
e.labels = [];
e.btn = null;
e.level = 0;
e.index = 0;
e._equipDataList = [];
e.status = 0;
e.isEgg = !1;
e.isEq = !1;
e.itemId = 0;
e.maxTaskNum = 0;
e.taskData = null;
e.levelData = null;
e.isSelect = !1;
e.tag = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("sprite/sprite" + (e + 1));
this.sps.push(o);
var i = this.getPathByNode("sprite/label" + (e + 1));
this.labels.push(i);
}
this.btn = this.getPathByNode("sprite/button");
this.addButtonListen(this.btn, this, this.onClick);
this.addButtonListen(this.getPathByNode("sprite"), this, this.onSelectItemClick);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(g.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, this.refreshData, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(g.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, this.refreshData, this);
};
e.prototype.start = function() {
var t, e, o, i;
this.sps[0].active = !1;
this.sps[1].active = !1;
var s = cc.Material.getBuiltinMaterial("2d-sprite");
null === (t = this.btn) || void 0 === t || t.getComponentInChildren(cc.Sprite).setMaterial(0, s);
null === (e = this.btn) || void 0 === e || (e.getComponentInChildren(cc.Label).node.color = cc.color(0, 0, 0, 255));
this.taskData = r.getItem(this.data.taskId, "sect_misson");
this.levelData = r.getSectLevelData(d.RoleBaseInfo.school, this.level);
this.status = this.data.status;
this.isEgg = 0 != this.data.isEgg;
this.maxTaskNum = this.levelData.num;
var n = a.getText(this.taskData.misson_name);
if (1 == this.taskData.flag[0]) {
var c = r.getItem(this.data.value, "npc");
n = n.replace(/\[1\]/, a.getText(c.NpcName));
} else if (2 == this.taskData.flag[0]) {
var l = r.getItem(this.data.value, "item");
this.itemId = this.data.value;
if (1 == l.Type) {
this.isEq = !0;
this.getCurrentEquip();
}
n = n.replace(/\[1\]/, a.getText(l.Name));
} else 3 == this.taskData.flag[0] && (n = n.replace(/\[1\]/, a.getText([ 6027, 6028, 6029, 6030 ][this.data.value - 1])));
this.taskData.variable > 0 && (n = n.replace(/\[2\]/, this.taskData.variable));
this.isEgg && (n += " (" + a.getText(2101449) + ")");
this.labels[0].getComponent(cc.Label).string = n;
var h = a.getText([ 5985, 5980, 5983, 5986, 5982, 5984, 5981, 5979 ][p.SchoolModel.othenSchool - 1]);
h += this.levelData.reward_pre + "  " + a.getText([ 5971, 5966, 5969, 5972, 5968, 5970, 5967, 5965 ][p.SchoolModel.othenSchool - 1]) + this.levelData.reward_con;
this.labels[2].getComponent(cc.Label).string = h;
var u = "";
this.btn.getComponent(cc.Button).interactable = !0;
if (0 == this.status) u = a.getText(6031); else if (1 == this.status) {
this.sps[1].active = !0;
u = this.isEgg ? a.getText(6032) : this.isEq && this._equipDataList.length > 0 ? a.getText(6032) : p.SchoolModel.weekQuickCompleteTaskTimes < this.levelData.pay_num && this.levelData.pay_num > 0 ? a.getText(6066) : a.getText(6032);
} else if (2 == this.status) {
this.sps[1].active = !0;
u = a.getText(593);
} else if (3 == this.status) {
u = a.getText(6034);
this.btn.getComponent(cc.Button).interactable = !1;
var g = cc.Material.getBuiltinMaterial("2d-gray-sprite");
null === (o = this.btn) || void 0 === o || o.getComponentInChildren(cc.Sprite).setMaterial(0, g);
null === (i = this.btn) || void 0 === i || (i.getComponentInChildren(cc.Label).node.color = cc.color(127, 127, 127, 255));
}
this.btn.getComponentInChildren(cc.Label).string = u;
};
e.prototype.setData = function(t, e, o, i) {
this.data = t;
this.level = e;
this.index = o;
this.tag = i;
};
e.prototype.selectEvent = function() {
this.isSelect = !this.isSelect;
this.sps[2].active = this.isSelect;
};
e.prototype.onSelectItemClick = function() {
c.MessageCenter.dispatch(g.EvName.SELECT_SCHOOL_TASK_ITEM_EVENT, this.tag);
};
e.prototype.onClick = function() {
c.MessageCenter.dispatch(g.EvName.SELECT_SCHOOL_TASK_ITEM_EVENT, this.tag);
if (0 == this.status) {
if (p.SchoolModel.dateFinishTimes >= this.maxTaskNum && !this.isEgg) {
f.default.show(a.getText(6041));
return;
}
if (0 == p.SchoolModel.beforeSchool || p.SchoolModel.beforeSchool == p.SchoolModel.othenSchool) p.SchoolModel.reqAcceptSchoolTask(this.index); else {
var t = a.getText(6081);
t = t.replace(/\[1\]/, a.getSchool(p.SchoolModel.beforeSchool));
f.default.show(t);
}
} else 1 == this.status ? this.isEq ? this.isEgg ? this.openMyEquipmentListUI() : this._equipDataList.length > 0 ? this.openMyEquipmentListUI() : p.SchoolModel.weekQuickCompleteTaskTimes < this.levelData.pay_num && this.levelData.pay_num > 0 ? this.reqOnekeyCompleteSchoolTask() : this.openMyEquipmentListUI() : this.isEgg || p.SchoolModel.weekQuickCompleteTaskTimes < this.levelData.pay_num && this.levelData.pay_num > 0 && this.reqOnekeyCompleteSchoolTask() : 2 == this.status && p.SchoolModel.reqSchoolTaskComplete(this.index, this.itemId);
};
e.prototype.refreshData = function(t, e) {
if (p.SchoolModel.taskTag == this.index) {
this.level = p.SchoolModel.schoolTaskData.schoolTask[p.SchoolModel.othenSchool].roleSchoolLevel;
this.data = e;
this.index = e.i;
this.taskData = r.getItem(this.data.taskId, "sect_misson");
this.levelData = r.getSectLevelData(d.RoleBaseInfo.school, this.level);
this.status = this.data.status;
this.isEgg = 0 != this.data.isEgg;
this.maxTaskNum = this.levelData.num;
this.isEq = !1;
this.start();
}
};
e.prototype.openMyEquipmentListUI = function() {
var t = this;
v.default.prefabs.load("itemsUI/SelectItemReward", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, I.LayerMgr.popUpLayer, 1);
i.addComponent("MyEquipmentListUI").setData({
itemId: t.itemId,
index: t.index
});
});
};
e.prototype.reqOnekeyCompleteSchoolTask = function() {
var t = this, e = a.getText("6067"), o = p.SchoolModel.weekQuickCompleteTaskTimes;
e = (e = e.replace(/\[1\]/, this.levelData.pay * Math.pow(2, o))).replace(/\[2\]/, this.levelData.pay_num - p.SchoolModel.weekQuickCompleteTaskTimes);
f.default.show(e, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && p.SchoolModel.reqOnekeyCompleteSchoolTask(t.index);
}, "", !1);
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = l.InventoryModel.equipmentDic;
for (var e in t) {
var o = u.EqUtils.equipChangeNormalEq(e, t[e]);
if (this.itemId == o.itemId) {
var i = b.MadUtilsTS.copyDataToNewData(o);
if ((a = u.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = a;
this._equipDataList.push(i);
}
}
}
var s = h.TowerModel.getTowerEquipMap();
for (var n in s) {
var r = h.TowerModel.towerCurEquipObj(n, s[n]);
if (this.itemId == r.itemId) {
var a;
i = b.MadUtilsTS.copyDataToNewData(r);
if ((a = u.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = a;
this._equipDataList.push(i);
}
}
}
this._equipDataList.sort(function(t, e) {
return t.itemId < e.itemId ? -1 : t.itemId > e.itemId ? 1 : t.type > e.type ? -1 : t.type < e.type ? 1 : 2 == t.type ? t.numAttr >= e.numAttr ? -1 : 1 : void 0;
});
};
return n([ C ], e);
}(m.UIComponent);
o.SchoolTaskRenderUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],