TrickPoolRecordUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f7a8DymftBpapd8DPgQiWY", "TrickPoolRecordUI");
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
o.TrickPoolRecordUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../model3/TrickLotteryModel"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.setReorderedData();
this.load_recode();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.setReorderedData = function() {
var t = a.TrickLotteryModel.history;
this.reorderedData = t.reverse();
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this.reorderedData.length);
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.reorderedData[e];
if (o) {
t.getComponent("TrickRecordItem").setData(o);
t.getComponent("TrickRecordItem").refresh();
}
};
n([ l(cc.Node) ], e.prototype, "content", void 0);
n([ l(cc.Node) ], e.prototype, "item", void 0);
return n([ p ], e);
}(r.UIComponent);
o.TrickPoolRecordUI = h;
cc._RF.pop();
}, {
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],