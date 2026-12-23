MainMenuUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e82d9lMqjZDiKooJHXngF3h", "MainMenuUI");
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
o.MainMenuUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/models/CrossServiceModel"), l = t("../../../scripts/models/RecastModel"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/core/resmgr/ResMgr"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/gui/guidUI/GuideMgr"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/MainMenuUI";
e.backBtn = null;
e.topMenu = null;
e.bgSprite = null;
e.midleSprite = null;
e.downNode = null;
e.midleNode = null;
e.hpLabel = null;
e.hpProgressBar = null;
e.hpMaxProgressBar = null;
e.ifLabel = null;
e.ifProgressBar = null;
e.sdLabel = null;
e.sdProgressBar = null;
e.topLine = null;
e.btns = [];
e.selectIndxe = 0;
e.viewName = "";
e.scriptName = "";
e.tipIcons = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.topMenu = this.getPathByNode("Bg/TopBg/topMenuNode");
this.downNode = this.getPathByNode("Bg/downNode");
this.midleNode = this.getPathByNode("Bg/midleNode");
this.bgSprite = this.getPathByNode("Bg");
this.midleSprite = this.getPathByNode("Bg/TopBg");
this.hpLabel = this.getPathByNode("Bg/TopBg/topMenuNode/HP/Label");
this.ifLabel = this.getPathByNode("Bg/TopBg/topMenuNode/IF/Label");
this.sdLabel = this.getPathByNode("Bg/TopBg/topMenuNode/SD/Label");
this.hpProgressBar = this.getPathByNode("Bg/TopBg/topMenuNode/HP/ProgressBar/bar");
this.ifProgressBar = this.getPathByNode("Bg/TopBg/topMenuNode/IF/ProgressBar/bar");
this.sdProgressBar = this.getPathByNode("Bg/TopBg/topMenuNode/SD/ProgressBar/bar");
this.hpMaxProgressBar = this.getPathByNode("Bg/TopBg/topMenuNode/HP/maxProgressBar");
this.topLine = this.getPathByNode("Bg/topLine");
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("ToggleGroup/Toggle" + (e + 1));
this.addButtonListen(o, this, this.onToggle, e);
this.btns.push(o);
var i = o.getChildByName("TipIcon");
i && this.tipIcons.push(i);
}
this.selectIndxe = this.data.tag;
this.btns[this.data.tag].getChildByName("Background").active = !1;
this.btns[this.data.tag].getChildByName("Checkmark").active = !0;
this.setHideTop();
this.setHideBack();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.SHOW_NEW_ITEMS, this.onAllCheckedEvent, this);
r.MessageCenter.on(p.EvName.MAIN_MENU_BUTTON_STATE, this.onBtnState, this);
r.MessageCenter.on(p.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, this.setBackButtonStateEvent, this);
r.MessageCenter.on(p.EvName.CHANG_MENU_PAGE, this.showChildLayerUI, this);
r.MessageCenter.on(p.EvName.CLOSE_MAIN_MENU, this.closeSelf, this);
r.MessageCenter.on(p.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
r.MessageCenter.on(p.EvName.HIDE_MAIN_MENU, this.onHideEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.SHOW_NEW_ITEMS, this.onAllCheckedEvent, this);
r.MessageCenter.off(p.EvName.MAIN_MENU_BUTTON_STATE, this.onBtnState, this);
r.MessageCenter.off(p.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, this.setBackButtonStateEvent, this);
r.MessageCenter.off(p.EvName.CHANG_MENU_PAGE, this.showChildLayerUI, this);
r.MessageCenter.off(p.EvName.CLOSE_MAIN_MENU, this.closeSelf, this);
r.MessageCenter.off(p.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
r.MessageCenter.off(p.EvName.HIDE_MAIN_MENU, this.onHideEvent, this);
};
e.prototype.onHideEvent = function(t, e) {
this.node.active = !e;
};
e.prototype.onTipSettingUpdate = function() {
this.updateNewTip();
};
e.prototype.onAllCheckedEvent = function() {
this.updateNewTip();
};
e.prototype.onBtnState = function(t, e) {
for (var o = 0; o < this.btns.length; o++) this.btns[o].getComponent(cc.Button).interactable = e;
};
e.prototype.start = function() {
this.changePageUI(this.data.tag, this.data.tag1);
m.GuideMgr.addGuidePage(this);
this.updateNewTip();
};
e.prototype.updateNewTip = function() {
this.tipIcons[0].active = d.InventoryModel.checkNewItems(1);
this.tipIcons[1].active = d.InventoryModel.checkNewItems(2);
};
e.prototype.clearBtns = function() {
for (var t = 0; t < 4; t++) {
this.btns[t].getChildByName("Background").active = !0;
this.btns[t].getChildByName("Checkmark").active = !1;
}
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (3 == e) {
if (c.CrossServiceModel.isEnterCrossServer()) return;
if (a.CopyTeamModel.judgeReadyState()) return;
} else 1 == e ? d.InventoryModel.setButtonChecked(1) : 2 == e && d.InventoryModel.setButtonChecked(2);
if (parseInt(e) != this.selectIndxe) {
this.selectIndxe = parseInt(e);
this.clearBtns();
this.btns[this.selectIndxe].getChildByName("Background").active = !1;
this.btns[this.selectIndxe].getChildByName("Checkmark").active = !0;
this.changePageUI(e, this.data.tag1);
}
};
e.prototype.changePageUI = function(t, e) {
null == e && (e = 0);
switch (t) {
case 0:
r.MessageCenter.dispatch(p.EvName.REMOVE_HANGUP_UI_EVENT);
this.viewName = "home/PropertyUI";
this.scriptName = "PropertyUI";
this.showChildLayerUI(null, {
index: t,
viewName: this.viewName,
scriptName: this.scriptName,
tag: e
});
break;

case 1:
r.MessageCenter.dispatch(p.EvName.REMOVE_HANGUP_UI_EVENT);
this.viewName = "itemsUI/ItemSystemUI";
this.scriptName = "ItemSystemUI";
this.showChildLayerUI(null, {
index: t,
viewName: this.viewName,
scriptName: this.scriptName,
tag: e
});
break;

case 2:
r.MessageCenter.dispatch(p.EvName.REMOVE_HANGUP_UI_EVENT);
this.viewName = "skillsUI/SkillSystemUI";
this.scriptName = "SkillSystemUI";
this.showChildLayerUI(null, {
index: t,
viewName: this.viewName,
scriptName: this.scriptName,
tag: e
});
break;

case 3:
l.RecastModel.reqCheckCastState();
break;

case 4:
r.MessageCenter.dispatch(p.EvName.REMOVE_HANGUP_UI_EVENT);
r.MessageCenter.dispatch(p.EvName.CLOSE_MAIN_MENU);
}
};
e.prototype.onBack = function() {
g.PopUpMgr.removePopUp(this.node);
};
e.prototype.closeSelf = function() {
g.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideTop = function() {
this.topMenu.active = !1;
};
e.prototype.setHideBack = function() {
this.backBtn.active = !1;
this.topLine.active = !1;
};
e.prototype.setChangeBg = function(t) {
var e = this.bgSprite.getComponent(cc.Sprite);
if (e) {
e.spriteFrame = u.ResMgr.commonAtlas.getSpriteFrame(t);
e.type = cc.Sprite.Type.SLICED;
var o = e.spriteFrame;
if (o) {
o.insetBottom = 3;
o.insetTop = 3;
o.insetRight = 2;
o.insetLeft = 2;
}
}
};
e.prototype.setChangeMidleBg = function(t) {
var e = this.midleSprite.getComponent(cc.Sprite);
if (e) {
e.spriteFrame = u.ResMgr.commonAtlas.getSpriteFrame(t);
e.type = cc.Sprite.Type.SLICED;
var o = e.spriteFrame;
if (o) {
o.insetBottom = 40;
o.insetTop = 15;
o.insetRight = 10;
o.insetLeft = 10;
}
}
};
e.prototype.setProgressBar = function() {};
e.prototype.setBackButtonStateEvent = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e;
};
e.prototype.showChildLayerUI = function(t, e) {
var o = this;
e.viewName && e.scriptName && cc.isValid(this.midleNode, !0) && f.default.prefabs.load("" + e.viewName, cc.Prefab, function(t, i) {
if (cc.isValid(o.midleNode, !0)) {
var s = cc.instantiate(i);
s.getComponent(e.scriptName).setData(e);
o.midleNode.addChild(s);
for (var n = 0; n < o.midleNode.children.length; n++) {
var r = o.midleNode.children[n];
if (s.uuid != r.uuid) {
r.removeFromParent();
r.destroy();
}
}
}
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
m.GuideMgr.deleteGuidePage(this.node.name);
};
return n([ v ], e);
}(h.UIComponent);
o.MainMenuUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],