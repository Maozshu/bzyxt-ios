MonBagCellRender2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9bb9auo0S5GPJm57Zfll6Dk", "MonBagCellRender2");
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
o.MonBagCellRender2 = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.txtList = [];
e.icon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.icon = this.getPathByNode("icon");
var e = this.getPathByNode("Name"), o = this.getPathByNode("num"), i = this.getPathByNode("label1"), s = this.getPathByNode("label2");
this.txtList.push(e);
this.txtList.push(o);
this.txtList.push(i);
this.txtList.push(s);
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this._data = t;
this.dataChanged();
};
e.prototype.dataChanged = function() {
var t = a.getItem(this._data.id, "dicegoods");
this.setSpriteFrameName(this.icon, "dafuweng/trade", t.pic, null, p.default.monolopBundle);
var e = this._data.num, o = t.weight, i = this._data.total / e;
this.txtList[0].getComponent(cc.Label).string = c.getText(t.goods);
this.txtList[1].getComponent(cc.Label).string = e.toString();
this.txtList[2].getComponent(cc.Label).string = o.toString();
this.txtList[3].getComponent(cc.Label).string = i.toFixed(0);
};
return n([ h ], e);
}(r.UIComponent));
o.MonBagCellRender2 = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0
} ],