HomePartnerCover: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a7125IS44xBNYUrN8Hk6YUz", "HomePartnerCover");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.prefabName = "partnerUI/HomePartnerCover";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn = this.getPathByNode("btn");
};
e.prototype.showAnim = function(t, e) {
var o = this, i = this.btn.getScale(cc.v2());
this.btn.setScale(0, 0);
this.node.getComponent(cc.Widget).updateAlignment();
var s = this.node.convertToNodeSpaceAR(t);
cc.tween(this.btn).to(.8, {
scaleX: i.x,
scaleY: i.y
}).delay(1).to(.5, {
x: s.x,
y: s.y
}).call(function() {
e && e();
p.PopUpMgr.removePopUp(o.node);
}).start();
};
e.prototype.showCover = function(t) {
var e = this.btn.getChildByName("cover").getChildByName("playNode"), o = a.getItem(t, "Friend");
if (o) {
var i = c.default.common, s = "";
if (1 == o.type) {
i = c.default.constCBd;
s = "npcs/" + a.getItem(o.content, "propose").married_model;
} else s = "ui/FriendNpc/" + o.content;
this.setSpriteFrame(e, s, !0, void 0, i);
}
};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],