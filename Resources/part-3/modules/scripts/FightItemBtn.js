FightItemBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70e701G8NFKz6NU6yEIuw48", "FightItemBtn");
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
o.FightItemBtn = void 0;
var a = t("../../../core/events/CustomEvent"), s = t("../../../utils/EvName"), l = t("../../../gameconfigs/CFMgr"), c = t("../../../gameconfigs/LangMgr"), p = t("../../uicomponents/UIComponent"), h = cc._decorator, u = h.ccclass, f = h.property, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemName = null;
e.quantity = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemName = this.getPathByNode("item").getComponent(cc.Label);
};
e.prototype.setData = function(t) {
this.data = t;
};
e.prototype.onClick = function() {
var t = new a.CustomEvent(s.EvName.USED_ITEM_EVENT, !0);
t.data = this.data.id;
this.node.dispatchEvent(t);
};
e.prototype.start = function() {
var t = l.getItem(this.data.id, "item");
this.itemName.string = c.getText(t.Name);
this.quantity.string = this.data.cd > 0 ? "CD[" + this.data.cd + "]" : "x" + this.data.num;
var e = !(!this.data.avail || this.data.cd > 0);
this.getComponent(cc.Button).interactable = e;
this.itemName.node.color = this.quantity.node.color = e ? cc.color(0, 0, 0, 255) : cc.color(150, 150, 150, 255);
};
r([ f(cc.Label) ], e.prototype, "itemName", void 0);
r([ f(cc.Label) ], e.prototype, "quantity", void 0);
return r([ u ], e);
}(p.UIComponent);
o.FightItemBtn = d;
cc._RF.pop();
}, {
"../../../core/events/CustomEvent": "CustomEvent",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/EvName": "EvName",
"../../uicomponents/UIComponent": "UIComponent"
} ],