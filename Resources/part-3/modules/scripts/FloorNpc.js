FloorNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4963cHB075LdJGmyRizotRV", "FloorNpc");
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
o.FloorNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../../mgrs/BundleMgr"), p = t("../../models/TowerModel"), h = t("./Npc"), u = t("../../mgrs/LayerMgr"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cdState = !0;
e.npcType = 0;
return e;
}
e.prototype.setNpcID = function(t) {
this.npcType = t;
};
e.prototype.getImagePng = function() {
return "npcs/lh_nextfloor";
};
e.prototype.reaction = function() {
var t = this;
if (this.cdState) {
this.cdState = !1;
this.scheduleOnce(function() {
t.cdState = !0;
}, .1);
if (p.TowerModel.sweepState && 1 == this.npcType) p.TowerModel.reqCloseNewSweepTowerByLv(); else if (p.TowerModel.randomEventId > 0 && 0 == this.npcType) {
var e = a.getItem(p.TowerModel.randomEventId, "lh_event");
1 == parseInt(e.type) || 3 == parseInt(e.type) || 4 == parseInt(e.type) || 9 == parseInt(e.type) ? c.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, u.LayerMgr.topLayer);
i.addComponent("PromptUI").setData(s.getText(5068), !0, null, function() {
p.TowerModel.reqEnterTower(t.npcType);
});
}) : p.TowerModel.reqEnterTower(this.npcType);
} else p.TowerModel.reqEnterTower(this.npcType);
}
};
return r([ f ], e);
}(h.Npc);
o.FloorNpc = d;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/TowerModel": "TowerModel",
"./Npc": "Npc"
} ],