MonopolyBagShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "954d1i3i0ZKXIFDBnMRrdvO", "MonopolyBagShowUI");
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
o.MonopolyBagShowUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/MonopoModel"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonopolyBagShowUI"
};
e.shopDataArr = [];
e.shopView = null;
return e;
}
e.prototype.onLoad = function() {
this.shopDataArr = [];
t.prototype.onLoad.call(this);
this.shopView = this.getPathByNode("bg/shopList/view/content");
};
e.prototype.start = function() {
this.shopDataArr = a.MonopoModel.getCurBagData();
this.shopView.getComponent("UISuperLayout").total(this.shopDataArr.length);
};
e.prototype.onRefreshSellEvent = function(t, e) {
if (this.shopDataArr[e]) {
t.active = !0;
t.addComponent("MonBagCellRender2").setData(this.shopDataArr[e]);
}
};
return n([ p ], e);
}(r.UIComponent));
o.MonopolyBagShowUI = l;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],