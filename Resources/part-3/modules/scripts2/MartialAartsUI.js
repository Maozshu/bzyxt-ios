MartialAartsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5af1eVUZilENJYEDdGtHeXu", "MartialAartsUI");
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
o.MartialAartsUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/SelectSkillHelper"), u = t("../../../scripts/models/SkillTable"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/models/SkillModel"), y = t("../../../scripts/gui/guidUI/GuideMgr"), I = t("../../../scripts/models/InventoryModel"), b = t("../../../scripts/gui/uicomponents/Alert"), C = t("../../../scripts/net/HttpConst"), _ = t("../../../scripts/models/vos/RoleBaseInfo"), M = t("../../../scripts/utils/MadUtilsTS"), B = cc._decorator.ccclass, N = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.bg = null;
t.desLabel = null;
t.contentDes = null;
t.desLabel1 = null;
t.contentDes1 = null;
t.tableBtns = [];
t.sv = null;
t.content = null;
t.item = null;
t.selectBtnBg = null;
t.selectLastIndxs = {};
t.currentScrollIndex = -1;
t._currentSelectItem = null;
t.currentScrollIndex1 = -1;
t._currentSelectItem1 = null;
t.currentIndex = -1;
t._itemDataList = [];
t.curLastIndex = 0;
t.selectedType = null;
t.selectBoxLayer = null;
t.skillHelper = null;
t.btnSkinView = null;
t.swapBtn = null;
t.knackBtn = null;
t.tagIndex = -1;
t.itemIndex = -1;
t.tipSkills = [];
t.checkNewArr = [];
t.btnTip = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
y.GuideMgr.addGuidePage(this);
this.bg = this.getPathByNode("Bg");
this.item = this.getPathByNode("Bg/RightNode/ScrollView/SSVSkillItem");
this.contentDes = this.getPathByNode("Bg/TopBg/ScrollView/view/content");
this.desLabel = this.getPathByNode("Bg/TopBg/ScrollView/view/content/item");
this.contentDes1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1");
this.desLabel1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1/item");
for (var t = [ 16, 396, 397, 398, 399, 400, 18, 19, 21, 22 ], o = 1; o < 11; o++) {
var i = this.getPathByNode("Bg/LeftNode/Button" + o);
this.addButtonListen(i, this, this.onTableClickBtn, o - 1);
i.getComponentInChildren(cc.Label).string = a.getText(t[o - 1]);
this.tableBtns.push(i);
}
this.btnSkinView = this.getPathByNode("Bg/btnSkinView");
this.addButtonListen(this.btnSkinView, this, this.onClickSkinView);
this.swapBtn = this.getPathByNode("Bg/button");
this.addButtonListen(this.swapBtn, this, this.onSwapBtn);
this.sv = this.getPathByNode("Bg/RightNode/ScrollView");
this.content = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.item.removeFromParent(!1);
var s = this.getPathByNode("Bg/LeftNode/SettingBtn");
this.addButtonListen(s, this, this.onSettingBtnClick);
this.checkTipSkills();
this.btnTip = this.getPathByNode("Bg/btnTip");
this.addButtonListen(this.btnTip, this, this.onClickTip);
};
o.prototype.onClickTip = function() {
var t = u.SkillTable.getMyRoleArtLv(), e = r.getItem(t, "level"), o = a.getText(6002314).replace(/\[1\]/g, a.getText(e.SkillEvaluate)), i = u.SkillTable.getMySkEvalLv(), s = r.getItem(i, "level"), n = a.getText(6002315).replace(/\[1\]/g, a.getText(s.SkillEvaluate));
b.default.show(o + "\n\n" + n);
};
o.prototype.checkTipSkills = function() {
this.tipSkills = [];
this.tipSkills = I.InventoryModel.getNewItemList(2);
var t = [ 4, 5, 7, 6, 8, 9, 2, 3, 1, 100 ];
this.checkNewArr = [];
for (var e = !1, o = 0; o < this.tableBtns.length; o++) {
for (var i = 0; i < this.tipSkills.length; i++) {
var s = r.getItem(this.tipSkills[i], "skill");
s && (e = parseInt(s.Type) == t[o]);
if (e) break;
}
this.checkNewArr.push(e);
}
for (o = 0; o < this.tableBtns.length; o++) this.tableBtns[o].getChildByName("TipIcon").active = this.checkNewArr[o];
if (this.currentScrollIndex >= 0) {
var n = this._itemDataList[this.currentScrollIndex];
for (o = 0; o < this.tipSkills.length && this.tipSkills[o] != n.id; o++) ;
this._currentSelectItem.hideTip();
}
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(f.EvName.SELECT_SKILL, this.clickItemEvent, this);
c.MessageCenter.on(f.EvName.SELECT_SKILL_CALL_BACK, this.refreshItemEquipList, this);
c.MessageCenter.on(f.EvName.SHOW_NEW_ITEMS, this.onGetNewSigns, this);
c.MessageCenter.on(f.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
c.MessageCenter.on(f.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
c.MessageCenter.on(C.HttpConst.SET_PLAYER_SKILLSORT, this.onTopUpEvt, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(f.EvName.SELECT_SKILL, this.clickItemEvent, this);
c.MessageCenter.off(f.EvName.SELECT_SKILL_CALL_BACK, this.refreshItemEquipList, this);
c.MessageCenter.off(f.EvName.SHOW_NEW_ITEMS, this.onGetNewSigns, this);
c.MessageCenter.off(f.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
c.MessageCenter.off(f.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
c.MessageCenter.off(C.HttpConst.SET_PLAYER_SKILLSORT, this.onTopUpEvt, this);
};
o.prototype.updateSkillHelper = function() {
this.skillHelper ? this.skillHelper.dispose() : this.skillHelper = new d.SelectSkillHelper();
this.skillHelper.parseData(u.SkillTable.dic);
};
o.prototype.onEnable = function() {
this.updateSkillHelper();
this.currentIndex >= 0 && (this.tableBtns[this.currentIndex].getChildByName("Bg").active = !1);
this.currentIndex = 0;
this.tableBtns[this.currentIndex].getChildByName("Bg").active = !0;
this.showItemUI();
this.divisionItem(4);
this.load_recode(this.curLastIndex);
};
o.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
o.prototype.onGetNewSigns = function() {
this.checkTipSkills();
};
o.prototype.refreshItemEquipList = function(t, e) {
this.endLvDivisionItem(this.selectedType, e.skillId, e.data);
this.showItemUI();
this.load_recode(this.curLastIndex);
};
o.prototype.onTableClickBtn = function(t) {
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
o.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.curLastIndex = 0;
this.setItemEquipDes("");
};
o.prototype.endLvDivisionItem = function(t, e, o) {
this.selectedType = t;
this._itemDataList = [];
for (var i = this.skillHelper.setDataByTypeLv(this.selectedType, e, o), s = 0; s < i.length; s++) v.SkillModel.isSkillReplaced(i[s].id) || this._itemDataList.push(i[s]);
if ("100" != t && "1" != t) {
var n = this._itemDataList.shift(), r = M.MadUtilsTS.getSkillSort(this._itemDataList);
this._itemDataList = [ n ].concat(r);
}
};
o.prototype.divisionItem = function(t) {
this.selectedType = t;
this._itemDataList = [];
for (var e = this.skillHelper.getDataByType(this.selectedType), o = 0; o < e.length; o++) v.SkillModel.isSkillReplaced(e[o].id) || this._itemDataList.push(e[o]);
if ("100" != t && "1" != t) {
var i = this._itemDataList.shift(), s = M.MadUtilsTS.getSkillSort(this._itemDataList);
this._itemDataList = [ i ].concat(s);
}
};
o.prototype.onKnackBtn = function(t, e) {
var o = this, i = this, s = e.tag;
if (this.currentScrollIndex == s) {
var n = this._itemDataList[this.currentScrollIndex];
I.InventoryModel.setItemChecked([ n.id ], 2);
cc.assetManager.getBundle("skillGrasp").load("prefabs/SkillGraspUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
l.PopUpMgr.removePopUp(i.node);
var n = s.getComponent("SkillGraspUI");
l.PopUpMgr.addPopUp(s, h.LayerMgr.popUpLayer);
n.setData(r.illustraSkill1[o._itemDataList[o.currentScrollIndex].id], 1);
});
}
};
o.prototype.onUpdateSkillGrasp = function() {
this.updateSkillHelper();
var t = this._itemDataList[this.currentScrollIndex];
t && t.id && this.setItemEquipDes(u.SkillTable.getSkillDescription(t.id));
};
o.prototype.onSettingBtnClick = function() {
p.default.loadFrom(p.default.prefabs, "itemsUI/TipSettingUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
l.PopUpMgr.addPopUp(e, h.LayerMgr.popUpLayer);
});
};
o.prototype.onClickSkinView = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/SkinModel");
}).then(function(t) {
t.SkinModel.showView();
});
};
o.prototype.onSwapBtn = function() {
var t = this;
p.default.prefabs.load("skillsUI/LvSwapPanel", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("LvSwapPanel").skillHelper = t.skillHelper;
l.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer);
});
};
o.prototype.clickItemEvent = function(t, e) {
var o = e.tag;
this.tagIndex = e.tag;
this.itemIndex = e.index;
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
g.UserModel.entity.setEquippedSkill(this.selectedType, e.id);
g.UserModel.equipSkill(e.id, this.selectedType);
c.MessageCenter.dispatch(f.EvName.EQUIPED_SKILL_CHANGE, {
type: this.selectedType,
id: e.id
});
} else {
if (this.currentScrollIndex == o) return;
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem.selectUpBtn(!1);
this._currentSelectItem = null;
}
this.currentScrollIndex = o;
this._currentSelectItem = e.target;
this._currentSelectItem.selectEvent(!0);
this._currentSelectItem.selectUpBtn(!0);
this.setItemEquipDes(u.SkillTable.getSkillDescription(e.id));
}
};
o.prototype.load_recode = function() {
this.tagIndex = -1;
this.itemIndex = -1;
this._currentSelectItem = null;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.currentScrollIndex = -1;
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
o.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
var o = t.getComponent("SSVSkillItem");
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
(o = t.addComponent("SSVSkillItem")).selectTag = !1;
o.setData(this._itemDataList[e], this.currentIndex, e, e, o.selectTag);
if (this._itemDataList[e].on) {
this.currentScrollIndex1 = e;
this._currentSelectItem1 = o;
}
}
}
};
o.prototype.onTopUpEvt = function(t, e) {
_.RoleBaseInfo.skillSort = e.skillSort;
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.divisionItem(this.selectedType);
this.update_Recode();
};
o.prototype.update_Recode = function() {
this.content.getComponent("UISuperLayout").changetotal(this._itemDataList.length);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
y.GuideMgr.deleteGuidePage(this.node.name);
this.item.destroy();
};
return n([ B ], o);
}(m.UIComponent);
o.MartialAartsUI = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/SelectSkillHelper": void 0,
"../../../scripts/models/SkillModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../../scripts3/model3/SkinModel": void 0
} ],