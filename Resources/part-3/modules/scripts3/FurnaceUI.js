FurnaceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9885bmdwXBL059/0C37RGux", "FurnaceUI");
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
o.FurnaceUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/models/ActiveModel"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/mgrs/StoryDialogMgr"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/FurnaceUI";
e.backBtn = null;
e.furnaceBtn = null;
e.confirmBtn = null;
e.confirmBtnMask = null;
e.refiningLabel = null;
e.furnaceSpine = null;
e.mask = null;
e.Label2 = null;
e.iconBg = null;
e.iconArr = [];
e.selectIndex = 0;
e.refiningArr = [];
e.refiningNum = 1;
e.tempSelectIndex = 0;
e.successData = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mask = this.getPathByNode("mask");
this.mask.active = !1;
this.backBtn = this.getPathByNode("bg/UINode/backBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.furnaceBtn = this.getPathByNode("bg/UINode/furnaceBtn");
this.addButtonListen(this.furnaceBtn, this, this.onFurnaceBtn);
this.confirmBtn = this.getPathByNode("bg/UINode/confirmBtn");
this.confirmBtnMask = this.getPathByNode("bg/UINode/confirmBtn/mask");
this.addButtonListen(this.confirmBtn, this, this.onConfirmBtn);
this.refiningLabel = this.getPathByNode("bg/UINode/refiningLabel");
this.furnaceSpine = this.getPathByNode("bg/UINode/furnaceSpine");
this.Label2 = this.getPathByNode("bg/UINode/Label2");
this.iconBg = this.getPathByNode("bg/UINode/iconNode/iconBg");
};
e.prototype.start = function() {
var t = this;
this.furnaceSpine.getComponent(sp.Skeleton).setCompleteListener(function() {
t.setCompleteListener();
});
this.refiningArr = this.data.refiningArr;
this.refiningNum = this.data.refiningNum;
var e = this.confirmInitIndex();
this.updateRefiningLabel();
this.updateFurnaceSpine();
this.changeBtnState(e);
for (var o = 0; o < this.data.refiningArr.length; o++) {
var i = this.getPathByNode("bg/UINode/iconNode/icon" + (o + 1));
this.addButtonListen(i, this, this.onIconSelect, o);
i.addComponent("RefiningNode").setData(this.refiningArr[o][1], this.refiningArr[o][3]);
this.iconArr.push(i);
}
this.selectIconPos(e);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.CHANGE_FURNACE_UI_NUM, this.changeFurnaceNum, this);
u.MessageCenter.on(d.EvName.SUCCESS_REFINING, this.successFurnace, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.CHANGE_FURNACE_UI_NUM, this.changeFurnaceNum, this);
u.MessageCenter.off(d.EvName.SUCCESS_REFINING, this.successFurnace, this);
};
e.prototype.selectIconPos = function(t) {
if (t) this.iconBg.active = !1; else {
var e = this.iconArr[this.selectIndex].getPosition();
this.iconBg.active = !0;
this.iconBg.setPosition(e);
}
};
e.prototype.changeFurnaceNum = function(t, e) {
var o = this.selectIndex;
this.refiningArr[this.selectIndex][4] = e;
this.updateFurnaceSpine();
var i = this.confirmInitIndex();
this.selectIndex = o;
this.changeBtnState(i);
};
e.prototype.successFurnace = function(t, e) {
this.successData = e;
this.refiningNum = e.refiningNum;
this.tempSelectIndex = this.selectIndex;
this.refiningArr[this.selectIndex][3] = 1;
this.mask.active = !0;
this.furnaceSpine.getComponent(sp.Skeleton).setAnimation(0, "bailianlu_3", !1);
this.iconArr[this.selectIndex].getComponent("RefiningNode").setData(this.refiningArr[this.selectIndex][1], this.refiningArr[this.selectIndex][3]);
};
e.prototype.changeBtnState = function(t) {
var e, o = this.refiningArr[this.selectIndex], i = !(o[4] >= o[2]);
if (this.refiningNum) {
this.confirmBtn.getComponent(cc.Button).interactable = !i;
this.furnaceBtn.getComponent(cc.Button).interactable = i;
this.confirmBtnMask.active = i;
e = i ? r.getText("6000473") : r.getText("6000508");
} else {
this.furnaceBtn.getComponent(cc.Button).interactable = !1;
this.confirmBtn.getComponent(cc.Button).interactable = !1;
this.confirmBtnMask.active = !0;
e = r.getText("6000493");
}
if (t) {
this.confirmBtn.getComponent(cc.Button).interactable = !1;
this.confirmBtnMask.active = !0;
e = "";
}
this.Label2.getComponent(cc.Label).string = e;
};
e.prototype.confirmInitIndex = function() {
for (var t = !0, e = 0; e < this.refiningArr.length; e++) if (!this.refiningArr[e][3]) {
this.selectIndex = e;
t = !1;
break;
}
return t;
};
e.prototype.updateRefiningLabel = function() {
var t = this.refiningArr[this.selectIndex][1].split(","), e = a.getItem(t[0], "item"), o = r.getText(e.Name), i = t[1];
this.refiningLabel.getComponent(cc.Label).string = r.getText("6000474") + o + "*" + i;
};
e.prototype.updateFurnaceSpine = function() {
var t = this.furnaceSpine.getComponent(sp.Skeleton), e = this.refiningArr[this.selectIndex], o = e[4], i = e[2], s = e[3] ? 2 : 1;
1 == s && (s = o < i ? 1 : 2);
t.setAnimation(0, "bailianlu_" + s, !0);
};
e.prototype.onIconSelect = function(t) {
var e = t.node.tag1, o = this.refiningArr[e];
if (this.selectIndex != e && !o[3]) {
var i = this.confirmInitIndex();
this.selectIndex = e;
this.updateRefiningLabel();
this.updateFurnaceSpine();
this.changeBtnState(i);
this.selectIconPos(i);
}
};
e.prototype.onFurnaceBtn = function() {
h.ActiveModel.reqGetFiningResource(this.selectIndex + 1);
};
e.prototype.onConfirmBtn = function() {
0 == this.refiningNum ? p.default.show(r.getText("6000493")) : h.ActiveModel.reqRefiningFurnace(this.refiningArr[this.selectIndex][0]);
};
e.prototype.onBackBtn = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.setCompleteListener = function() {
if ("bailianlu_3" == this.furnaceSpine.getComponent(sp.Skeleton).animation) {
this.mask.active = !1;
var t = this.confirmInitIndex();
this.selectIndex = this.tempSelectIndex;
this.changeBtnState(t);
this.updateFurnaceSpine();
g.default.addShowRewardUI1(this.successData.rewardArray, 0, {});
}
};
return n([ f ], e);
}(l.UIComponent));
o.FurnaceUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],