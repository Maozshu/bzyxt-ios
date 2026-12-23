WareHouseNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "79feax/Ek9LfYvK0q8w1EV1", "WareHouseNpc");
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
o.WareHouseNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../mgrs/BundleMgr"), l = t("../../models/MarryModel"), c = t("../../core/ui/mgrs/PopUpMgr"), p = t("./Npc"), h = t("../../mgrs/LayerMgr"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getImagePng = function(t) {
return t ? "npcs/" + t : "npcs/" + a.getItem(l.MarryModel.storageLevel, "warehouse").picture;
};
e.prototype.reaction = function() {
var t = a.getItem(l.MarryModel.storageLevel, "warehouse");
s.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, 2, !0, 1);
i.addComponent("SpecialNpcUI").setNpcData(t, 0);
});
};
e.prototype.upgradeState = function() {
var t = a.getItem(l.MarryModel.storageLevel, "warehouse");
this.changeRprsntn(t.picture);
};
return r([ u ], e);
}(p.Npc);
o.WareHouseNpc = f;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/MarryModel": "MarryModel",
"./Npc": "Npc"
} ],