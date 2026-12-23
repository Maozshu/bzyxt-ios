checkBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1ef33Mz/q9EioJdBe0bX2xh", "checkBtn");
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
o.checkBtn = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/resmgr/ResMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleName = "";
e.mBtn = null;
e.nameLabel = null;
e.tipIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Background/Label");
this.addButtonListen(this.node, this, this.onClickEvent);
};
e.prototype.start = function() {
this.nameLabel.getComponent(cc.Label).string = l.getText(this.titleName);
};
e.prototype.onClickEvent = function() {
a.MessageCenter.dispatch(c.EvName.CHECK_NPC_BTN_TYPE, this.titleName);
};
e.prototype.setNameTitle = function(t) {
this.titleName = t;
};
e.prototype.showRedTip = function(t) {
if (this.tipIcon) this.tipIcon.active = t; else if (t) {
var e = new cc.Node("Tip"), o = e.addComponent(cc.Sprite), i = p.ResMgr.commonAtlas.getSpriteFrame("icon_careful"), s = i.getOriginalSize();
o.type = cc.Sprite.Type.SIMPLE;
o.sizeMode = cc.Sprite.SizeMode.CUSTOM;
o.trim = !1;
o.spriteFrame = i;
e.setContentSize(.8 * s.width, .8 * s.height);
e.setPosition(70, 20);
this.node.addChild(e);
this.tipIcon = e;
}
};
return n([ h ], e);
}(r.UIComponent);
o.checkBtn = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],