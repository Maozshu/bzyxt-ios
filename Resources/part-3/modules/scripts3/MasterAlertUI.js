MasterAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c8b1ccMA4RO8pDaWTgcW8q0", "MasterAlertUI");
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
o.MasterAlertUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/MasterAlertUI";
e.text = null;
e.enterBtn = null;
e.backBtn = null;
e.sv = null;
e.item = null;
e.callClose = null;
e.callBackFunc = null;
e.btnTextAy = [];
e.btnList = [];
e.iconPay = null;
e.numLabel = null;
e.titleLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.enterBtn = this.getPathByNode("Bg/EnterBtn");
this.addButtonListen(this.enterBtn, this, this.onEnterBtn);
this.backBtn = this.getPathByNode("Bg/BackBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.text = this.getPathByNode("Bg/TextLabel");
this.sv = this.getPathByNode("Bg/ScrollView");
this.sv.active = !1;
this.item = this.getPathByNode("Bg/ScrollView/view/content/item");
this.btnTextAy.push(this.getPathByNode("Bg/EnterBtn/Background/Label"));
this.btnTextAy.push(this.getPathByNode("Bg/BackBtn/Background/Label"));
this.iconPay = this.getPathByNode("Bg/payIcon");
this.numLabel = this.getPathByNode("Bg/payLabel").getComponent(cc.Label);
this.titleLabel = this.getPathByNode("Bg/TextLabel");
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e, o) {
void 0 === e && (e = null);
void 0 === o && (o = null);
this.callBackFunc = e;
this.callClose = void 0 === o ? null : o;
if (t) {
this.sv.active = !0;
this.item.getComponent(cc.Label).string = t;
}
};
e.prototype.setDataFunc = function(t, e, o, i, s, n) {
void 0 === t && (t = "");
void 0 === o && (o = []);
void 0 === i && (i = null);
void 0 === s && (s = null);
void 0 === n && (n = 0);
this.callBackFunc = i;
this.callClose = void 0 === s ? null : s;
if (e) {
this.sv.active = !0;
this.item.getComponent(cc.Label).string = e;
}
this.btnList = o;
this.titleLabel.active = !0;
this.titleLabel.getComponent(cc.Label).string = t;
this.setSpriteFrame(this.iconPay, "yuanbao", !0, null, cc.assetManager.getBundle("store"));
this.numLabel.string = n.toString();
for (var r = 0; r < this.btnList.length; r++) this.btnTextAy[r].getComponent(cc.Label).string = c.getText(this.btnList[r]);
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
return n([ p ], e);
}(r.UIComponent);
o.MasterAlertUI = l;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],