SkillSystemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4fe9a1lSppFk5NqCIncaJAm", "SkillSystemUI");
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
o.SkillSystemUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/IceBedModel"), h = t("../../../scripts/models/CrossServiceModel"), d = t("../../../scripts/models/CopyTeamModel"), u = t("../../../scripts/mgrs/LoginMgr"), g = t("../../../scripts/models/InventoryModel"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBgs = [];
e.selectIndex = 0;
e.martialAartsUI = null;
e.skillPracticeUI = null;
e.skillHealUI = null;
e.skillHealmpUI = null;
e.clickState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = [ 1294, 245, 246 ], o = 1; o < 4; o++) {
var i = this.getPathByNode("ToggleGroup/Toggle" + o);
this.addButtonListen(i, this, this.onToggle, o - 1);
i.getComponentInChildren(cc.Label).string = r.getText(e[o - 1]);
this.btnBgs.push(i);
}
this.martialAartsUI = this.getPathByNode("MartialAartsUI");
this.skillPracticeUI = this.getPathByNode("SkillPracticeUI");
this.skillHealUI = this.getPathByNode("SkillHealUI");
this.skillHealmpUI = this.getPathByNode("SkillHealmpUI");
this.btnBgs[0].getChildByName("Checkmark").active = !0;
this.btnBgs[0].getChildByName("TipIcon").active = g.InventoryModel.getNewItemList(2).length > 0;
if (u.LoginMgr.checkMiniGame() || u.LoginMgr.checkMiniH5()) {
this.skillPracticeUI.getChildByName("label1").getComponent(cc.Widget).top += 60;
this.skillPracticeUI.getChildByName("label2").getComponent(cc.Widget).top += 60;
this.skillHealUI.getChildByName("label1").getComponent(cc.Widget).top += 60;
this.skillHealUI.getChildByName("label2").getComponent(cc.Widget).top += 60;
}
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.SHOW_SKILL_CHILD_UI, this.showChildUIEvent, this);
a.MessageCenter.on(c.EvName.SHOW_NEW_ITEMS, this.onUpdateTip, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.SHOW_SKILL_CHILD_UI, this.showChildUIEvent, this);
a.MessageCenter.off(c.EvName.SHOW_NEW_ITEMS, this.onUpdateTip, this);
};
e.prototype.start = function() {
p.IceBedModel.setIceBed(0);
this.selectIndex = this.data.tag;
this.onChangePage(this.data.tag);
};
e.prototype.onToggle = function(t) {
if (!this.clickState) {
var e = t.node.tag1;
if (1 == e) {
if (h.CrossServiceModel.isEnterCrossServer()) return;
if (d.CopyTeamModel.judgeReadyState()) return;
}
if (e != this.selectIndex) {
this.btnBgs[this.selectIndex].getChildByName("Checkmark").active = !1;
this.selectIndex = e;
this.btnBgs[e].getChildByName("Checkmark").active = !0;
this.btnBgs[0].getChildByName("TipIcon").active = g.InventoryModel.getNewItemList(2).length > 0;
this.onChangePage(e);
}
}
};
e.prototype.onChangePage = function(t) {
var e = null, o = null;
switch (t) {
case 0:
e = "MartialAartsUI";
o = "MartialAartsUI";
break;

case 1:
e = "SkillStudyUI";
o = "SkillPracticeUI";
break;

case 2:
e = "SkillStudyUI";
o = "SkillHealUI";
}
if (e) {
var i = {
viewName: e,
scriptName: o
};
this.showChildLayerUI(i);
}
};
e.prototype.showChildLayerUI = function(t) {
if (t.viewName) switch (t.scriptName) {
case "MartialAartsUI":
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_BUTTON_STATE, !0);
this.skillPracticeUI.active = !1;
this.skillHealUI.active = !1;
this.skillHealmpUI.active = !1;
var e = this.martialAartsUI.getComponent(t.scriptName);
this.selectIndex = 0;
this.btnBgs[0].getChildByName("Checkmark").active = !0;
this.btnBgs[1].getChildByName("Checkmark").active = !1;
this.btnBgs[2].getChildByName("Checkmark").active = !1;
if (e) {
e.setData(t);
this.martialAartsUI.active = !0;
} else this.martialAartsUI.addComponent(t.scriptName).setData(t);
break;

case "SkillPracticeUI":
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_BUTTON_STATE, !0);
this.martialAartsUI.active = !1;
this.skillHealUI.active = !1;
this.skillHealmpUI.active = !1;
e = this.skillPracticeUI.getComponent(t.scriptName);
this.selectIndex = 1;
this.btnBgs[0].getChildByName("Checkmark").active = !1;
this.btnBgs[1].getChildByName("Checkmark").active = !0;
this.btnBgs[2].getChildByName("Checkmark").active = !1;
if (e) {
e.setData(t);
this.skillPracticeUI.active = !0;
} else this.skillPracticeUI.addComponent(t.scriptName).setData(t);
break;

case "SkillHealUI":
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_BUTTON_STATE, !0);
this.martialAartsUI.active = !1;
this.skillPracticeUI.active = !1;
this.skillHealmpUI.active = !1;
e = this.skillHealUI.getComponent(t.scriptName);
this.selectIndex = 2;
this.btnBgs[0].getChildByName("Checkmark").active = !1;
this.btnBgs[1].getChildByName("Checkmark").active = !1;
this.btnBgs[2].getChildByName("Checkmark").active = !0;
if (e) {
e.setData(t);
this.skillHealUI.active = !0;
} else this.skillHealUI.addComponent(t.scriptName).setData(t);
this.clickState = !1;
break;

case "SkillHealmpUI":
this.martialAartsUI.active = !1;
this.skillPracticeUI.active = !1;
this.skillHealUI.active = !1;
if (e = this.skillHealmpUI.getComponent(t.scriptName)) {
e.setData(t);
this.skillHealmpUI.active = !0;
this.skillHealmpUI.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_BUTTON_STATE, !1);
} else this.skillHealmpUI.addComponent(t.scriptName).setData(t);
this.clickState = !0;
}
};
e.prototype.showChildUIEvent = function(t, e) {
this.showChildLayerUI(e);
};
e.prototype.onUpdateTip = function() {
this.btnBgs[0].getChildByName("TipIcon").active = g.InventoryModel.getNewItemList(2).length > 0;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ f ], e);
}(l.UIComponent);
o.SkillSystemUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/IceBedModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],