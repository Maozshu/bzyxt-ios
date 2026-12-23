PromptUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "abf4bsu+fhFfrNSoILqGgOs", "PromptUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PromptUI = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../mgrs/LayerMgr"), c = t("../uicomponents/UIComponent"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/PromptUI";
e.text = null;
e.colorText = null;
e.enterBtn = null;
e.backBtn = null;
e.btnImg = null;
e.sv = null;
e.item = null;
e.btnStr = "";
e.flag = !0;
e.callClose = null;
e.callBackFunc = null;
e.maxNum = 3;
e.ctrlType = 0;
e.popupLayer = null;
e.topLayer = null;
e.endT = 0;
e.bChangeBtn = !1;
e.btnArray = [];
e.strID = "332";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.enterBtn = this.getPathByNode("Bg/EnterBtn");
this.addButtonListen(this.enterBtn, this, this.onEnterBtn);
this.backBtn = this.getPathByNode("Bg/BackBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.text = this.getPathByNode("Bg/TextLabel");
this.colorText = this.getPathByNode("Bg/ScrollView/view/content/colorLabel");
this.btnImg = this.getPathByNode("Bg/EnterBtn/Background");
this.sv = this.getPathByNode("Bg/ScrollView");
this.sv.active = !1;
this.item = this.getPathByNode("Bg/ScrollView/view/content/item");
this.popupLayer = l.LayerMgr.popUpLayer;
this.topLayer = l.LayerMgr.topLayer;
};
e.prototype.start = function() {
this.btnStr = s.getText(332);
this.endT = 1e3 * this.maxNum + Date.now();
1 == this.flag && this.initTimeShow();
this.bChangeBtn && this.initNewTimeShow();
};
e.prototype.setData = function(t, e, o, i, n, r) {
void 0 === o && (o = null);
void 0 === i && (i = null);
void 0 === n && (n = null);
void 0 === r && (r = null);
this.text.getComponent(cc.Label).string = t;
this.callBackFunc = o;
this.callClose = void 0 === i ? null : i;
if (n) {
this.sv.active = !0;
this.item.getComponent(cc.Label).string = n;
}
this.flag = e;
if (r) {
this.sv.active = !0;
this.item.active = !1;
this.colorText.active = !0;
this.colorText.getComponent(cc.RichText).string = r;
}
};
e.prototype.onEnterBtn = function() {
a.PopUpMgr.removePopUp(this.node);
this.callClose && this.callClose();
this.callClose = null;
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
this.callBackFunc && this.callBackFunc();
this.callBackFunc = null;
};
e.prototype.setEnterBtn = function() {
this.backBtn.active = !1;
this.enterBtn.setPosition(cc.v3(0, this.enterBtn.position.y, 0));
this.setClickTime();
};
e.prototype.setClickTime = function(t) {
void 0 === t && (t = 3);
this.maxNum = t;
this.flag = !0;
};
e.prototype.initTimeShow = function() {
this.enterBtn.getComponentInChildren(cc.Label).string = s.getText(this.strID) + "(" + this.maxNum + ")";
this.enterBtn.getComponent(cc.Button).interactable = !1;
this.btnImg.color = cc.color(150, 150, 150, 255);
};
e.prototype.updateTime = function() {
this.maxNum--;
if (this.maxNum <= 0) {
this.enterBtn.getComponentInChildren(cc.Label).string = s.getText(this.strID);
this.enterBtn.getComponent(cc.Button).interactable = !0;
this.btnImg.color = cc.color(255, 255, 255, 255);
} else {
this.enterBtn.getComponentInChildren(cc.Label).string = s.getText(this.strID) + "(" + this.maxNum + ")";
this.enterBtn.getComponent(cc.Button).interactable = !1;
this.btnImg.color = cc.color(150, 150, 150, 255);
}
};
e.prototype.update = function() {
var t = this.endT - Date.now();
this.maxNum > 0 && Math.ceil(t < 0 ? 0 : t / 1e3) != this.maxNum && this.updateTime();
};
e.prototype.setTimeCtrl = function(t) {
this.ctrlType = t;
};
e.prototype.setDataFunc = function(t, e, o, i) {
void 0 === e && (e = []);
void 0 === o && (o = null);
void 0 === i && (i = null);
this.text.getComponent(cc.Label).string = t;
this.btnArray = e;
this.bChangeBtn = !0;
this.callBackFunc = o;
this.callClose = void 0 === i ? null : i;
this.flag = !1;
};
e.prototype.initNewTimeShow = function() {
if (this.btnArray.length > 0) {
this.backBtn.getComponentInChildren(cc.Label).string = s.getText(this.btnArray[0]);
this.enterBtn.getComponentInChildren(cc.Label).string = s.getText(this.btnArray[1]) + "(" + this.maxNum + ")";
this.enterBtn.getComponent(cc.Button).interactable = !1;
this.btnImg.color = cc.color(150, 150, 150, 255);
this.strID = this.btnArray[1];
}
};
return r([ p ], e);
}(c.UIComponent);
o.PromptUI = h;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../uicomponents/UIComponent": "UIComponent"
} ],