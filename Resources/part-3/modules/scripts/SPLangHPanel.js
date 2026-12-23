SPLangHPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e764906JXtGV6N38FWrySp1", "SPLangHPanel");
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
o.SPLangHPanel = void 0;
var a = t("../../../models/TowerModel"), s = t("./PveSvrBtPanel"), l = t("../../../gameconfigs/CFMgr"), c = t("../../../utils/EvName"), p = t("../BattlePanelMediator"), h = t("../../../models/ItemQuickUseModel"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.on(c.EvName.BUY_REVIVE_RESULT, function() {
e.getComponent(p.BattlePanelMediator).battleDisplay.rebirth();
}, this);
};
e.prototype.createItemList = function() {
var e = t.prototype.createItemList.call(this), o = this.bs.entityA, i = a.TowerModel.getTowerUseItems();
for (var n in i) {
var r = l.getItem(n, "item");
if ((2 == r.Effect || 3 == r.Effect || 6 == r.Effect || 25 == r.Effect || 23 == r.Effect || 24 == r.Effect || 33 == r.Effect) && i[n].numbers > 0) {
var s = {
id: parseInt(n),
num: i[n].numbers,
cd: o.getItemCD(n),
avail: !0
};
e.push(s);
}
}
return e;
};
e.prototype.getQuickItemList = function() {
return h.ItemQuickUseModel.langHFightUseItems(this.bs.entityA);
};
return r([ u ], e);
}(s.PveSvrBtPanel);
o.SPLangHPanel = f;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/ItemQuickUseModel": "ItemQuickUseModel",
"../../../models/TowerModel": "TowerModel",
"../../../utils/EvName": "EvName",
"../BattlePanelMediator": "BattlePanelMediator",
"./PveSvrBtPanel": "PveSvrBtPanel"
} ],