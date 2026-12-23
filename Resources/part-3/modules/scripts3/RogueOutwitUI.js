RogueOutwitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e19391DQT5Db6xnSCaQe3r/", "RogueOutwitUI");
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
o.RogueOutwitUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/RogueModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../utils3/RogueUtil"), u = t("../../../../scripts/mgrs/BattleMgr"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/crossLevel/RogueOutwitUI";
e.content = null;
e.item = null;
e.btnNotUse = null;
e.type = p.RogueModel.trunkType.battle;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.type = this.data;
this.loadItems();
this.btnNotUse.active = p.RogueModel.season >= 4;
this.addButtonListen(this.btnNotUse, this, this.onClickNotUse);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
for (var t = h.RogueUtil.getOutwitSkillArr(), e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
this.setItem(o, t[e]);
this.content.addChild(o);
}
if (h.RogueUtil.getEliminateTreasureId() > 0) {
o = cc.instantiate(this.item);
this.setItem1(o);
this.content.addChild(o);
}
};
e.prototype.onClickNotUse = function() {
var t = this;
d.default.show(l.getText(6011431), [ {
flag: 0,
name: l.getText("332")
}, {
flag: 1,
name: l.getText("333")
} ], function(e) {
if (0 == e) {
t.type == p.RogueModel.trunkType.battle || t.type == p.RogueModel.trunkType.boss ? u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n
}) : t.type == p.RogueModel.trunkType.pvp && (p.RogueModel.isPvP ? u.BattleMgr.startRoguePVPFight({}) : u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n
}));
r.PopUpMgr.removePopUp(t.node);
}
});
};
e.prototype.onClickUse1 = function() {
h.RogueUtil.getNowEnemyElites().length > 0 ? p.RogueModel.useTreasure(h.RogueUtil.getEliminateTreasureId()) : u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n
});
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickUse = function(t) {
this.type == p.RogueModel.trunkType.battle || this.type == p.RogueModel.trunkType.boss ? u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n,
outwitSkill: t.node.tag1
}) : this.type == p.RogueModel.trunkType.pvp && (p.RogueModel.isPvP ? u.BattleMgr.startRoguePVPFight({
outwitSkill: t.node.tag1
}) : u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n,
outwitSkill: t.node.tag1
}));
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setItem = function(t, e) {
this.addButtonListen(t.getChildByName("btnUse"), this, this.onClickUse, e);
var o = c.getItem(e, "skill");
t.getChildByName("name").getComponent(cc.Label).string = l.getText(o.Name);
t.getChildByName("des").getComponent(cc.Label).string = l.getText(o.Description);
};
e.prototype.setItem1 = function(t) {
this.addButtonListen(t.getChildByName("btnUse"), this, this.onClickUse1);
t.getChildByName("name").getComponent(cc.Label).string = l.getText(6003863);
t.getChildByName("des").getComponent(cc.Label).string = l.getText(6003864);
t.getChildByName("noElite").active = h.RogueUtil.getNowEnemyElites().length <= 0;
};
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
n([ f(cc.Node) ], e.prototype, "btnNotUse", void 0);
return n([ m ], e);
}(a.UIComponent);
o.RogueOutwitUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BattleMgr": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],