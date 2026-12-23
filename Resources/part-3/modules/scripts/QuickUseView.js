QuickUseView: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b97e68Uv85GP7yXKpYNG8Sb", "QuickUseView");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.QuickUseView = void 0;
var a = t("./FightItemBtn"), s = cc._decorator, l = s.ccclass, c = s.property, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.rendererPrefab = null;
e.noneLabel = null;
e.allItems = null;
e.index = 0;
e.addingItem = !1;
return e;
}
e.prototype.setData = function(t) {
this.allItems = t;
};
e.prototype.start = function() {
this.addingItem = this.allItems.length > 0;
this.allItems.length <= 0 && (this.noneLabel.active = !0);
};
e.prototype.update = function() {
if (this.addingItem) {
var t = cc.instantiate(this.rendererPrefab);
t.getComponent(a.FightItemBtn).setData(this.allItems[this.index++]);
this.content.addChild(t);
this.index >= this.allItems.length && (this.addingItem = !1);
}
};
r([ c(cc.Node) ], e.prototype, "content", void 0);
r([ c(cc.Prefab) ], e.prototype, "rendererPrefab", void 0);
r([ c(cc.Node) ], e.prototype, "noneLabel", void 0);
return r([ l ], e);
}(cc.Component);
o.QuickUseView = p;
cc._RF.pop();
}, {
"./FightItemBtn": "FightItemBtn"
} ],