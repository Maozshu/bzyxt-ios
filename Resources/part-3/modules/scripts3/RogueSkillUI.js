RogueSkillUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ca15fjjH7NENpEtPTggbfy2", "RogueSkillUI");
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
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("./RSkillItem"), h = t("../../../model3/NewSSHelper"), u = t("../../../model3/vos/RogueRoleInfo"), d = t("../../../model3/RogueRoleModel"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../utils3/RogueUtils"), f = t("../../../../scripts/mgrs/BundleMgr"), y = t("../../../../scripts/mgrs/LayerMgr"), v = t("../../../model3/RogueModel"), _ = cc._decorator, M = _.ccclass, C = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/home/RogueSkillUI";
e.btns = [];
e.btnBg = null;
e.item = null;
e.content = null;
e.desLabel = null;
e.currentIndex = 0;
e.selectedType = "4";
e.skillHelper = null;
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.currentScrollIndex1 = -1;
e._currentSelectItem1 = null;
e._itemDataList = [];
e.layout = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e <= 10; e++) {
var o = this.getPathByNode("LeftNode/Button" + e);
o.getChildByName("TipIcon").active = !1;
this.addButtonListen(o, this, this.onClickPageBtn, e - 1);
this.btns.push(o);
}
this.btnBg = this.getPathByNode("LeftNode/title_bg");
this.item = this.getPathByNode("RightNode/ScrollView/SSVSkillItem");
this.content = this.getPathByNode("RightNode/ScrollView/view/content");
this.desLabel = this.getPathByNode("TopBg/ScrollView/view/content/item");
this.layout = this.content.getComponent("UISuperLayout");
var i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "RogueSkillUI";
i.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(i);
this.item.removeFromParent(!1);
var s = this.getPathByNode("RightNode/ilurstaBtn");
this.addButtonListen(s, this, this.onOpenSkillShowUI);
};
e.prototype.onOpenSkillShowUI = function() {
f.default.prefabs.load("network/settingUI/IllustrationUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("IllustrationUI").setData(v.RogueModel.season);
g.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer, 1, !1);
});
};
e.prototype.start = function() {
var t = cc.view.getVisibleSize(), e = cc.sys.getSafeAreaRect(), o = (t.height, e.height, 
this.getPathByNode("TopBg/ScrollView").getComponent(cc.Widget));
o.top;
o.updateAlignment();
this.updateSkillHelper();
this.initBtnsTip();
this.btns[this.currentIndex].getComponent(cc.Widget).updateAlignment();
this.changePage(this.currentIndex);
};
e.prototype.initBtnsTip = function() {
var t = d.RogueRoleModel.getNewTips("skill");
if (t && !(t.length <= 0)) {
for (var e = [], o = 0; o < t.length; o++) {
var i = r.getItem(t[o], "skill"), s = parseInt(i.Type);
e.includes(s) || e.push(s);
}
for (o = 0; o < this.btns.length; o++) {
var n = this.idx2Type(o);
e.includes(parseInt(n)) && (this.btns[o].getChildByName("TipIcon").active = !0);
}
}
};
e.prototype.setData = function(t) {
this.data = t;
t.hasOwnProperty("page") && (this.currentIndex = t.page);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
c.MessageCenter.on(p.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
c.MessageCenter.on(p.EvName.SELECT_SKILL, this.clickItemEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.UPDATE_SKILL_GRASP, this.onUpdateSkillGrasp, this);
c.MessageCenter.off(p.EvName.SHOW_SKILL_KNACK, this.onKnackBtn, this);
c.MessageCenter.off(p.EvName.SELECT_SKILL, this.clickItemEvent, this);
};
e.prototype.onUpdateSkillGrasp = function() {
this.updateSkillHelper();
var t = this._itemDataList[this.currentScrollIndex];
t && t.id && this.setItemEquipDes(m.RogueUtils.getSkillDescription(t.id));
};
e.prototype.onKnackBtn = function(t, e) {
var o = this, i = this, s = e.tag;
this.currentScrollIndex == s && cc.assetManager.getBundle("skillGrasp").load("prefabs/SkillGraspUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
g.PopUpMgr.removePopUp(i.node);
var n = s.getComponent("SkillGraspUI");
g.PopUpMgr.addPopUp(s);
n.setData(r.illustraSkill1[o._itemDataList[o.currentScrollIndex].id], 2);
});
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
u.RogueRoleInfo.entity.setEquippedSkill(this.selectedType, e.id);
d.RogueRoleModel.equipSkill(e.id, parseInt(this.selectedType));
} else {
if (this.currentScrollIndex == o) return;
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
}
this.currentScrollIndex = o;
this._currentSelectItem = e.target;
this._currentSelectItem.selectEvent(!0);
this.setItemEquipDes(m.RogueUtils.getSkillDescription(e.id));
}
};
e.prototype.updateSkillHelper = function() {
this.skillHelper ? this.skillHelper.dispose() : this.skillHelper = new h.NewSSHelper();
this.skillHelper.parseData(u.RogueRoleInfo.skillDic);
};
e.prototype.onClickPageBtn = function(t) {
var e = t.node.tag1;
if (e != this.currentIndex) {
this.currentIndex = e;
this.checkPageItems();
this.changePage(e);
}
};
e.prototype.checkPageItems = function() {
if (!(this._itemDataList.length <= 0)) {
var t = d.RogueRoleModel.getNewTips("skill");
if (t) {
for (var e = this.layout.checkedEndIdx, o = [], i = 0; i <= e; i++) {
var s = this._itemDataList[i];
if (s) {
var n = s.id;
t.indexOf(n) >= 0 && o.push(n);
}
}
d.RogueRoleModel.setItemChecked(o, "skill");
}
}
};
e.prototype.changePage = function(t) {
var e = this.btnBg.getPosition();
e.y = this.btns[t].y;
this.btnBg.setPosition(e);
this.btns[t].getChildByName("TipIcon").active = !1;
var o = this.idx2Type(t);
this.showItemUI();
this.divisionItem(o);
this.load_recode();
};
e.prototype.idx2Type = function(t) {
var e;
switch (t) {
case 1:
e = "5";
break;

case 2:
e = "7";
break;

case 3:
e = "6";
break;

case 4:
e = "8";
break;

case 5:
e = "9";
break;

case 6:
e = "2";
break;

case 7:
e = "3";
break;

case 8:
e = "10";
break;

case 9:
e = "100";
break;

default:
e = "4";
}
return e;
};
e.prototype.divisionItem = function(t) {
this.selectedType = t;
this._itemDataList = this.skillHelper.getDataByType(this.selectedType);
for (var e = this._itemDataList.length - 1; e >= 0; --e) ;
var o = d.RogueRoleModel.getNewTips("skill");
o && this._itemDataList.sort(function(t, e) {
var i = o.indexOf(t.uID) + 1, s = o.indexOf(e.uID) + 1;
return i < s ? 1 : i > s ? -1 : 0;
});
};
e.prototype.load_recode = function() {
this._currentSelectItem = null;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.currentScrollIndex = -1;
this.layout.total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
var o = t.getComponent(l.RSkillItem), i = !0;
if (!o) {
i = !1;
o = t.addComponent(l.RSkillItem);
}
o.selectTag = !1;
t.active = !0;
o.setData(this._itemDataList[e], this.currentIndex, e, e, o.selectTag);
if (this._itemDataList[e].on) {
this.currentScrollIndex1 = e;
this._currentSelectItem1 = o;
}
i && o.start();
}
};
e.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this._currentSelectItem1 = null;
this.currentScrollIndex1 = -1;
this.setItemEquipDes("");
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.callOnClose = function() {
this.checkPageItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
return n([ M ], e);
}(a.UIComponent));
o.default = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/NewSSHelper": "NewSSHelper",
"../../../model3/RogueModel": "RogueModel",
"../../../model3/RogueRoleModel": "RogueRoleModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtils": "RogueUtils",
"./RSkillItem": "RSkillItem"
} ],