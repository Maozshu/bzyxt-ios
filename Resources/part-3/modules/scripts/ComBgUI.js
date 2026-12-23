ComBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bf2c8aoAh1MyqHH0qMT/iZL", "ComBgUI");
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
o.ComBgUI = void 0;
var a = t("../uicomponents/UIComponent"), s = t("../../core/resmgr/ResMgr"), l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("../../core/ui/mgrs/PopUpMgr"), h = t("../../models/UserModel"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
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
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(c.EvName.CHANGE_ROLE_INFO, this.setProgressBar, this);
l.MessageCenter.on(c.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, this.setBackButtonStateEvent, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(c.EvName.CHANGE_ROLE_INFO, this.setProgressBar, this);
l.MessageCenter.off(c.EvName.ON_COMUI_BG_BACK_BUTTON_STATE, this.setBackButtonStateEvent, this);
};
e.prototype.onBack = function() {
p.PopUpMgr.removePopUp(this.node);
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
e.spriteFrame = s.ResMgr.commonAtlas.getSpriteFrame(t);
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
e.spriteFrame = s.ResMgr.commonAtlas.getSpriteFrame(t);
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
e.prototype.start = function() {};
e.prototype.setProgressBar = function() {
var t = "", e = 0;
t = Math.floor(h.UserModel.entity.hp.remaining) + "/" + Math.floor(h.UserModel.entity.hp.limit) + "(" + Math.floor(h.UserModel.entity.hp.limit / h.UserModel.entity.hp.finalValue * 100) + "%)";
this.hpLabel.getComponent(cc.Label).string = t;
e = h.UserModel.entity.hp.remaining / h.UserModel.entity.hp.finalValue;
this.hpProgressBar.getComponent(cc.Sprite).fillRange = Math.floor(100 * e) / 100;
e = h.UserModel.entity.hp.limit / h.UserModel.entity.hp.finalValue;
this.hpMaxProgressBar.getComponent(cc.Sprite).fillRange = Math.floor(100 * e) / 100;
t = Math.floor(h.UserModel.entity.mp.remaining) + "/" + Math.floor(h.UserModel.entity.mp.limit);
this.ifLabel.getComponent(cc.Label).string = t;
e = h.UserModel.entity.mp.remaining / h.UserModel.entity.mp.finalValue;
this.ifProgressBar.getComponent(cc.Sprite).fillRange = Math.floor(100 * e) / 100;
t = Math.floor(h.UserModel.entity.hunger.remaining) + "/" + Math.floor(h.UserModel.entity.hunger.finalValue);
this.sdLabel.getComponent(cc.Label).string = t;
e = h.UserModel.entity.hunger.remaining / h.UserModel.entity.hunger.finalValue;
this.sdProgressBar.getComponent(cc.Sprite).fillRange = Math.floor(100 * e) / 100;
};
e.prototype.setBackButtonStateEvent = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e;
};
e.prototype.update = function() {};
return r([ u ], e);
}(a.UIComponent);
o.ComBgUI = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../models/UserModel": "UserModel",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],