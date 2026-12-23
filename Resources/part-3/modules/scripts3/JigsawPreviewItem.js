JigsawPreviewItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58bb2DkFCxBbq7ApXNix7kD", "JigsawPreviewItem");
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
o.JigsawPreviewItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EvName"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/JigsawModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.get = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.get = this.getPathByNode("get");
};
e.prototype.start = function() {
var t = p.getItem(this.data, "anniversary_jigsaw_award");
this.setSpriteFrame(this.node, "anniversary_jigsaw/" + t.icon, !0, null, cc.assetManager.getBundle("active"));
this.addButtonListen(this.node, this, this.onClickReward);
this.refresh();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(a.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
c.MessageCenter.on(a.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(a.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
c.MessageCenter.off(a.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.onRandomLight = function() {
this.refresh();
};
e.prototype.onSpecifyLight = function() {
this.refresh();
};
e.prototype.refresh = function() {
var t = p.getItem(this.data, "anniversary_jigsaw_award");
this.setSpriteFrame(this.node, "anniversary_jigsaw/" + t.icon, !0, null, cc.assetManager.getBundle("active"));
var e = l.JigsawModel.getAwardState(this.data);
switch (e) {
case 0:
this.changeSpriteMaterial(this.node, !0);
this.get.active = !1;
break;

case 1:
this.changeSpriteMaterial(this.node, !1);
this.get.active = !1;
break;

case 2:
this.changeSpriteMaterial(this.node, !1);
this.get.active = !0;
}
this.getPathByNode("allCareful") && (this.getPathByNode("allCareful").active = 1 == e);
};
e.prototype.onClickReward = function() {
l.JigsawModel.showPreviewUI(this.data, l.JigsawModel.getAwardState(this.data));
};
return n([ u ], e);
}(r.UIComponent));
o.JigsawPreviewItem = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],