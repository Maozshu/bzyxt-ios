GoodEvilLineItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5deec+dAP1L569M/WnRA+35", "GoodEvilLineItem");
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
o.GoodEvilLineItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/GoodEvilModel"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.layout = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
};
e.prototype.refresh = function() {
this.layout.removeAllChildren();
for (var t = 0, e = 3 * this.data; t < 3 && e < a.GoodEvilModel.shopData.length; t++, 
e++) {
var o = cc.instantiate(this.item);
o.getComponent("GoodEvilShopItem").setData(e);
this.layout.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ l(cc.Node) ], e.prototype, "layout", void 0);
n([ l(cc.Node) ], e.prototype, "item", void 0);
return n([ p ], e);
}(r.UIComponent);
o.GoodEvilLineItem = h;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],