ONhookBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eff97IG0AdLIJahaOGMInsR", "ONhookBgUI");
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
o.ONhookBgUI = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../core/resmgr/ResMgr"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../../mgrs/BundleMgr"), p = t("../../models/InnManageModel"), h = t("../../utils/EvName"), u = t("../uicomponents/UIComponent"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.backBtn = null;
e.bgSprite = null;
e.midleBg = null;
e.midleNode = null;
e.labelTitle = null;
e.pathName = null;
e.scriptName = null;
e.callBack = null;
e.innBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.flag = 1;
this.pathName = null;
this.scriptName = null;
this.callBack = null;
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.bgSprite = this.getPathByNode("Bg");
this.midleBg = this.getPathByNode("Bg/midleBg");
this.midleNode = this.getPathByNode("Bg/midleNode");
this.labelTitle = this.getPathByNode("Bg/TopBg/Label-title");
this.labelTitle.active = !1;
this.innBtn = this.getPathByNode("Bg/TopBg/SimBtn");
this.addButtonListen(this.innBtn, this, this.onShowInn);
this.innBtn.active = p.InnManageModel.checkInnOpen();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
a.MessageCenter.on(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
a.MessageCenter.on(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
a.MessageCenter.off(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
a.MessageCenter.off(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {};
e.prototype.onBack = function() {
a.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
e.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
e.prototype.setChangeBg = function(t, e) {
if (t) {
(o = this.bgSprite.getComponent(cc.Sprite)).spriteFrame = s.ResMgr.commonAtlas.getSpriteFrame(t);
o.type = cc.Sprite.Type.SLICED;
o.spriteFrame.insetBottom = 3;
o.spriteFrame.insetTop = 3;
o.spriteFrame.insetRight = 2;
o.spriteFrame.insetLeft = 2;
}
if (e) {
var o;
(o = this.midleBg.getComponent(cc.Sprite)).spriteFrame = s.ResMgr.commonAtlas.getSpriteFrame(e);
o.type = cc.Sprite.Type.SLICED;
o.spriteFrame.insetBottom = 3;
o.spriteFrame.insetTop = 3;
o.spriteFrame.insetRight = 2;
o.spriteFrame.insetLeft = 2;
}
};
e.prototype.showChildLayer = function(t) {
var e = this;
t.pathName && c.default.prefabs.load("" + t.pathName, cc.Prefab, function(o, i) {
if (cc.isValid(e.midleNode, !0)) {
var n = cc.instantiate(i);
e.midleNode.addChild(n);
var r = n.getComponent(t.scriptName);
r ? r.setData(e.data) : n.addComponent(t.scriptName).setData(e.data);
}
});
};
e.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
e.prototype.showSwornUI = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.onShowInn = function() {
p.InnManageModel.openInn(!0);
};
e.prototype.hideInnBtn = function() {
this.innBtn.active = !1;
};
return r([ f ], e);
}(u.UIComponent);
o.ONhookBgUI = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../models/InnManageModel": "InnManageModel",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],