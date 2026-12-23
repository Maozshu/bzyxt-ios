ColorMstNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c636ekF2qhFhqR1rgy59sow", "ColorMstNpc");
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
o.ColorMstNpc = void 0;
var a = t("./Npc"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../models/TowerModel"), p = t("../../mgrs/LayerMgr"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.setChildNode = function() {
var t = this;
l.default.colorBd.load("langhuanpic/elite_2", cc.SpriteFrame, function(e, o) {
var i = new cc.Node();
i.setAnchorPoint(.5, 0);
i.setScale(cc.v3(1));
i.addComponent(cc.Sprite).spriteFrame = o;
t.node.addChild(i);
});
l.default.colorBd.load("langhuanpic/elite_1", cc.SpriteFrame, function(e, o) {
var i = new cc.Node();
i.setAnchorPoint(.5, 0);
i.setScale(cc.v3(1));
i.addComponent(cc.Sprite).spriteFrame = o;
t.node.addChild(i);
});
};
e.prototype.reaction = function() {
var t = c.TowerModel.elitMasterData;
this._npcData.AttributeType = t[2];
this._npcData.hasOwnProperty("jineng") && this._npcData.jineng.length && (this._npcData.jineng[1] = t[1]);
this._npcData.hasOwnProperty("qinggong") && this._npcData.qinggong.length && (this._npcData.qinggong[1] = t[1]);
this._npcData.hasOwnProperty("neigong") && this._npcData.neigong.length && (this._npcData.neigong[1] = t[1]);
var e = {
npcSceneID: this.sceneID,
npcID: this._npcID,
npcData: this._npcData
}, o = this._npcData;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
s.PopUpMgr.addPopUp(n, p.LayerMgr.popUpLayer, 2, !1, 1);
n.addComponent("ConvstnBoard").setNpcData(e, o);
});
};
return r([ h ], e);
}(a.Npc);
o.ColorMstNpc = u;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/TowerModel": "TowerModel",
"./Npc": "Npc"
} ],