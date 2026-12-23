ItemSelectView: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c92b8YeaW9BXqGQTDtaFMZg", "ItemSelectView");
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
o.ItemSelectView = void 0;
var a = t("./FightItemBtn"), s = t("../../../gameconfigs/CFMgr"), l = t("../../uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggles = [];
e.content = null;
e.rendererPrefab = null;
e.allItems = null;
e.index = 0;
e.addingItem = !1;
e._curArr = null;
return e;
}
e.prototype.onToggleClick = function(t) {
var e = this.toggles.indexOf(t);
switch (e) {
case 0:
this.showTab(this.allItems);
break;

default:
this.showTab(this.genListByType(e));
}
};
e.prototype.setData = function(t) {
this.allItems = t;
};
e.prototype.start = function() {
this.showTab(this.allItems);
};
e.prototype.update = function() {
if (this.addingItem && this._curArr) {
var t = cc.instantiate(this.rendererPrefab);
this.content.addChild(t);
t.getComponent(a.FightItemBtn).setData(this._curArr[this.index++]);
this.index >= this._curArr.length && (this.addingItem = !1);
}
};
e.prototype.showTab = function(t) {
this.content.destroyAllChildren();
if (t && 0 !== t.length) {
this._curArr = t;
this.index = 0;
this.addingItem = !0;
}
};
e.prototype.genListByType = function(t) {
for (var e = [], o = {
1: [ 2, 6 ],
2: [ 3 ],
3: [ 24 ],
4: [ 23, 25, 33, 80 ]
}, i = 0; i < this.allItems.length; ++i) {
var n = this.allItems[i], r = s.getItem(n.id, "item");
o[t].indexOf(Number(r.Effect)) >= 0 && e.push(n);
}
return e;
};
r([ h(cc.Toggle) ], e.prototype, "toggles", void 0);
r([ h(cc.Node) ], e.prototype, "content", void 0);
r([ h(cc.Prefab) ], e.prototype, "rendererPrefab", void 0);
return r([ p ], e);
}(l.UIComponent);
o.ItemSelectView = u;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../uicomponents/UIComponent": "UIComponent",
"./FightItemBtn": "FightItemBtn"
} ],