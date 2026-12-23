RogueFloorBuffUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f12b66HE9FPsILCmHgQzivc", "RogueFloorBuffUI");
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
o.RogueFloorBuffUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../utils3/RogueUtil"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/floorBuff/RogueFloorBuffUI";
e.icon = null;
e.nameLabel = null;
e.des = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
var e = a.getItem(p.RogueUtil.getFloorBuffId(), "rogue_floorbuff");
this.setSpriteFrameName(this.icon, "ui/rogue/floorbuff", e.icon);
this.nameLabel.string = c.getText(e.name);
this.des.string = c.getText(e.description);
};
n([ u(cc.Node) ], e.prototype, "icon", void 0);
return n([ h ], e);
}(r.UIComponent);
o.RogueFloorBuffUI = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../utils3/RogueUtil": "RogueUtil"
} ],