AdjustPage_1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "051b07WuqJPsKsMM4PIJhGA", "AdjustPage_1");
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
o.AdjustPage_1 = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SelectSkillHelper"), p = t("../../../scripts/models/SkillTable"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../mgrs3/WuLinAssemblyMgr"), u = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/utils/EvName"), m = t("../../../scripts/models/SkillModel"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), y = t("../../../scripts/mgrs/LayerMgr"), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.desLabel = null;
e.contentDes = null;
e.desLabel1 = null;
e.contentDes1 = null;
e.tableBtns = [];
e.sv = null;
e.content = null;
e.item = null;
e.selectBtnBg = null;
e.selectLastIndxs = {};
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.currentScrollIndex1 = -1;
e._currentSelectItem1 = null;
e.currentIndex = -1;
e._itemDataList = [];
e.curLastIndex = 0;
e.selectedType = null;
e.selectBoxLayer = null;
e.skillHelper = null;
e.btnSkinView = null;
e.swapBtn = null;
e.knackBtn = null;
e.curSkills = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.item = this.getPathByNode("Bg/RightNode/ScrollView/SSVSkillItem");
this.contentDes = this.getPathByNode("Bg/TopBg/ScrollView/view/content");
this.desLabel = this.getPathByNode("Bg/TopBg/ScrollView/view/content/item");
this.contentDes1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1");
this.desLabel1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1/item");
for (var e = [ 16, 396, 397, 398, 399, 400, 18, 19, 21, 22 ], o = 1; o < 11; o++) {
var i = this.getPathByNode("Bg/LeftNode/Button" + o);
this.addButtonListen(i, this, this.onTableClickBtn, o - 1);
i.getComponentInChildren(cc.Label).string = a.getText(e[o - 1]);
this.tableBtns.push(i);
}
this.sv = this.getPathByNode("Bg/RightNode/ScrollView");
this.content = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.item.removeFromParent(!1);
this.skillHelper = new c.SelectSkillHelper();
var s = p.SkillTable.dic, n = this.content.getComponent("UISuperLayout");
n.prefab = this.item;
var r = new cc.Component.EventHandler();
r.target = this.node;
r.component = "AdjustPage_1";
r.handler = "onRefreshEvent";
n.refreshItemEvents.push(r);
var l = h.WuLinAssemblyMgr.curSkills;
this.skillHelper.parseDataByEquipSkills(s, l);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.SELECT_SKILL, this.clickItemEvent, this);
d.MessageCenter.on(g.EvName.SELECT_SKILL_CALL_BACK, this.refreshItemEquipList, this);
d.MessageCenter.on(g.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
d.MessageCenter.on(g.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.SELECT_SKILL, this.clickItemEvent, this);
d.MessageCenter.off(g.EvName.SELECT_SKILL_CALL_BACK, this.refreshItemEquipList, this);
d.MessageCenter.off(g.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
d.MessageCenter.off(g.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
};
e.prototype.start = function() {
this.currentIndex >= 0 && (this.tableBtns[this.currentIndex].getChildByName("Bg").active = !1);
this.currentIndex = 0;
this.tableBtns[this.currentIndex].getChildByName("Bg").active = !0;
this.showItemUI();
this.divisionItem(4);
this.load_recode(this.curLastIndex);
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.refreshItemEquipList = function() {
this.showItemUI();
this.load_recode(this.curLastIndex);
};
e.prototype.onTableClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.currentIndex) {
this.tableBtns[this.currentIndex].getChildByName("Bg").active = !1;
this.currentIndex = e;
this.tableBtns[this.currentIndex].getChildByName("Bg").active = !0;
var o;
switch (e) {
case 1:
o = "5";
break;

case 2:
o = "7";
break;

case 3:
o = "6";
break;

case 4:
o = "8";
break;

case 5:
o = "9";
break;

case 6:
o = "2";
break;

case 7:
o = "3";
break;

case 8:
o = "1";
break;

case 9:
o = "100";
break;

default:
o = "4";
}
this.showItemUI();
this.divisionItem(o);
this.load_recode(this.curLastIndex);
}
};
e.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.curLastIndex = 0;
this.setItemEquipDes("");
};
e.prototype.divisionItem = function(t) {
this.selectedType = t;
this._itemDataList = this.skillHelper.getDataByType(this.selectedType);
for (var e = this._itemDataList.length - 1; e >= 0; --e) m.SkillModel.isSkillReplaced(this._itemDataList[e].id) && this._itemDataList.splice(e, 1);
};
e.prototype.onKnackBtn = function(t, e) {
var o = this, i = e.tag;
if (this.currentScrollIndex == i) {
this._itemDataList[this.currentScrollIndex];
cc.assetManager.getBundle("skillGrasp").load("prefabs/SkillGraspUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e), s = i.getComponent("SkillGraspUI");
s && i.removeComponent(s);
s = i.addComponent("AdjustGraspUI");
f.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
s.setData(r.illustraSkill1[o._itemDataList[o.currentScrollIndex].id]);
});
}
};
e.prototype.onUpdateSkillGrasp = function() {
var t = this._itemDataList[this.currentScrollIndex];
t && t.id && this.setItemEquipDes(p.SkillTable.getSkillDescription(t.id));
};
e.prototype.clickItemEvent = function(t, e) {
var o = e.tag;
if (e.isToggle) {
if (this.currentScrollIndex1 == o) return;
if (this._currentSelectItem1) {
this._currentSelectItem1.setCheckOn(!1);
this._currentSelectItem1.setToggleInteractable(!1);
this._currentSelectItem1 = null;
}
this.currentScrollIndex1 = o;
this._currentSelectItem1 = e.target;
this._currentSelectItem1.setToggleInteractable(!0);
this._currentSelectItem1.setCheckOn(!0);
this.skillHelper.setDataByTypeState(this.selectedType, e.id, !0);
h.WuLinAssemblyMgr.setCurrentSkill(e.id, this.selectedType);
} else {
if (this.currentScrollIndex == o) return;
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
}
this.currentScrollIndex = o;
this._currentSelectItem = e.target;
this._currentSelectItem.selectEvent(!0);
var i = r.getItem(e.id, "skill"), s = a.getText(i.Description);
this.setItemEquipDes(s);
}
};
e.prototype.load_recode = function() {
this._currentSelectItem = null;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.currentScrollIndex = -1;
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
var o = t.getComponent("AdjustSkillItem");
if (o) {
o.selectTag = !1;
t.active = !0;
o.setData(this._itemDataList[e], this.currentIndex, e, e, o.selectTag);
if (this._itemDataList[e].on) {
this.currentScrollIndex1 = e;
this._currentSelectItem1 = o;
}
o.start();
} else {
t.active = !0;
(o = t.addComponent("AdjustSkillItem")).selectTag = !1;
o.setData(this._itemDataList[e], this.currentIndex, e, e, o.selectTag);
if (this._itemDataList[e].on) {
this.currentScrollIndex1 = e;
this._currentSelectItem1 = o;
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.default.wulinBundle.release("arenaMatchUI/AdjustPage_1", cc.Prefab);
this.item.destroy();
};
return n([ v ], e);
}(u.UIComponent);
o.AdjustPage_1 = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SelectSkillHelper": void 0,
"../../../scripts/models/SkillModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],