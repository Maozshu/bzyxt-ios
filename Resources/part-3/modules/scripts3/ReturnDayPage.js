ReturnDayPage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "23519jTwB9GHomLUiM+T+QM", "ReturnDayPage");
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
o.ReturnDayPage = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.dayItem = null;
e.scroll = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.dayItem.removeFromParent(!1);
var e = a.getTable("Return_SevenDay");
for (var o in e) {
var i = cc.instantiate(this.dayItem);
i.getComponent("ReturnDayItem").setData(e[o].id);
this.scroll.content.addChild(i);
i.zIndex = e[o].id;
}
};
e.prototype.refresh = function() {
this.scroll.content.children.forEach(function(t) {
t.getComponent("ReturnDayItem").refresh();
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.dayItem.destroy();
};
n([ l(cc.Node) ], e.prototype, "dayItem", void 0);
n([ l(cc.ScrollView) ], e.prototype, "scroll", void 0);
return n([ p ], e);
}(r.UIComponent);
o.ReturnDayPage = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],