RedPacketRewardItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3767eahwMtN1q7uo7lerRRb", "RedPacketRewardItem");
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
o.ConsumeRewardItem = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../model3/RedPacketModel"), c = t("../../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../../scripts/gameconfigs/LangMgr"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.num = null;
e.nameLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = a.RedPacketModel.consumeRewardArr[this.data];
this.num = this.getPathByNode("bg/num").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.setSpriteFrameName(this.icon, "precious", "precious" + e[0], null, cc.assetManager.getBundle("store"));
this.num.string = e[1];
var o = c.getItem(parseInt(e[0]), "item");
this.nameLabel.string = p.getText(o.Name);
};
n([ u(cc.Node) ], e.prototype, "icon", void 0);
return n([ h ], e);
}(r.UIComponent);
o.ConsumeRewardItem = d;
cc._RF.pop();
}, {
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/RedPacketModel": "RedPacketModel"
} ],