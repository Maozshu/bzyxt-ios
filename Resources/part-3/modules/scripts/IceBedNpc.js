IceBedNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "89884myNQZKQJh61PgoeedT", "IceBedNpc");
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
o.IceBedNpc = void 0;
var a = t("./Npc"), s = t("../../models/MarryModel"), l = t("../../gameconfigs/CFMgr"), c = t("../../gameconfigs/LangMgr"), p = t("../../gui/uicomponents/Alert"), h = t("../../mgrs/BundleMgr"), u = t("../../core/ui/mgrs/PopUpMgr"), f = t("../../mgrs/LayerMgr"), d = t("../../models/IceBedModel"), g = cc._decorator.ccclass, m = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getImagePng = function() {
var t = s.MarryModel.bedLevel;
return t > 0 ? "npcs/" + l.getItem(t, "bedlevel").picture : "npcs/bed1";
};
e.prototype.reaction = function() {
var t = this, e = s.MarryModel.bedLevel;
if (e <= 0) {
var o = l.getItem(e + 1, "bedlevel"), i = c.getText("1207").replace(/\[1\]/, o.price);
i = (i = (i = i.replace(/\[2\]/, c.getText(o.name))).replace(/\[3\]/, c.getText(o.name))).replace(/\[4\]/, o.capacity);
p.default.show(i, [ {
name: c.getText("10839"),
flag: 0
}, {
name: c.getText("10840"),
flag: 1
} ], function(e) {
0 == e && t.onEnterBuyCallBack();
});
} else {
var n = l.getItem(e, "bedlevel");
h.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, f.LayerMgr.popUpLayer, 2, !1, 1);
o.addComponent("SpecialNpcUI").setNpcData(n, 1);
});
}
};
e.prototype.onEnterBuyCallBack = function() {
d.IceBedModel.sendUpgradeBed();
};
e.prototype.upgradeState = function() {
var t = s.MarryModel.bedLevel;
if (t > 0) {
var e = l.getItem(t, "bedlevel");
this.changeRprsntn(e.picture);
}
};
return r([ g ], e);
}(a.Npc);
o.IceBedNpc = m;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/IceBedModel": "IceBedModel",
"../../models/MarryModel": "MarryModel",
"./Npc": "Npc"
} ],