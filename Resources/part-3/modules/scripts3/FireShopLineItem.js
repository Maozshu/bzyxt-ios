FireShopLineItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "546cdb6UBRIRrX4Lqqtx6GA", "FireShopLineItem");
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
o.FireShopLineItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/FireModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.layout = null;
e.item = null;
e.mask = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.mask, this, this.onClickMask);
for (var e = c.FireModel.shopData, o = this.data, i = 0; i < e[o].length; i++) {
var s = cc.instantiate(this.item);
s.getComponent("FireShopItem").setData([ o, i ]);
this.layout.addChild(s);
}
this.refresh();
};
e.prototype.onClickMask = function() {
r.default.show(p.getText(6000514));
};
e.prototype.refresh = function() {
this.layout.children.forEach(function(t) {
t.getComponent("FireShopItem").refresh();
});
this.mask.active = this.data > c.FireModel.maxUnlockLv;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ u(cc.Node) ], e.prototype, "layout", void 0);
n([ u(cc.Node) ], e.prototype, "item", void 0);
n([ u(cc.Node) ], e.prototype, "mask", void 0);
return n([ h ], e);
}(a.UIComponent);
o.FireShopLineItem = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/FireModel": "FireModel"
} ],