RogueCrossStartUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2c316THmUZIYLp+E10od00W", "RogueCrossStartUI");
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
o.RogueCrossStartUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/RogueModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../utils3/RogueUtil"), u = t("../../../../scripts/mgrs/BattleMgr"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/crossLevel/RogueCrossStartUI";
e.btnBack = null;
e.title = null;
e.pic = null;
e.npcPic = null;
e.layout = null;
e.des = null;
e.scroll = null;
e.content = null;
e.item = null;
e.trunkId = 1;
e.type = p.RogueModel.trunkType.battle;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.des = this.getPathByNode("bg/layout/des").getComponent(cc.RichText);
this.addButtonListen(this.btnBack, this, this.onClickBack);
var e = c.getItem(p.RogueModel.getTrunkId(), "Rogue_trunk");
this.type = e.type;
this.title.string = l.getText(e.name);
this.setSpriteFrame(this.pic, "ui/rogue/" + e.picture);
if (this.type == p.RogueModel.trunkType.event) {
var o = c.getItem(p.RogueModel.nowTrunkData.n, "npc");
this.setSpriteFrame(this.npcPic, "npcs/" + o.ModelID.toString(), !0, null, g.default.colorBd);
}
this.layout.getComponent(cc.Widget).updateAlignment();
this.des.string = l.getText(e.start);
this.des._updateRichText();
this.scroll.height = this.layout.height - this.des.node.height - this.layout.getComponent(cc.Layout).spacingY;
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickItem = function(t) {
var e = !0, o = t.node.tag1;
if (this.type == p.RogueModel.trunkType.event) {
var i = c.getItem(p.RogueModel.getTrunkId(), "Rogue_trunk").trigger.split("|")[o];
if (!h.RogueUtil.isCanChooseEventOption(i)) {
d.default.show(l.getText(6002705));
return;
}
p.RogueModel.eventOption(o);
} else if (0 == o) if (this.type == p.RogueModel.trunkType.battle || this.type == p.RogueModel.trunkType.boss) h.RogueUtil.isHaveOutwitOrEliminate() ? h.RogueUtil.showOutwit(this.type) : u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n
}); else if (this.type == p.RogueModel.trunkType.businessman) {
e = !1;
h.RogueUtil.showEx();
} else this.type == p.RogueModel.trunkType.pvp && (h.RogueUtil.isHaveOutwitOrEliminate() ? h.RogueUtil.showOutwit(this.type) : p.RogueModel.isPvP ? u.BattleMgr.startRoguePVPFight({}) : u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n
})); else 1 == o && (this.type == p.RogueModel.trunkType.battle ? this.showBossDes() : this.type == p.RogueModel.trunkType.businessman ? h.RogueUtil.showStoreEnd(1) : this.type == p.RogueModel.trunkType.boss ? this.showBossDes() : this.type == p.RogueModel.trunkType.pvp && (p.RogueModel.isPvP ? p.RogueModel.lookOther(p.RogueModel.nowTrunkData.n) : this.showBossDes()));
e && r.PopUpMgr.removePopUp(this.node);
};
e.prototype.showBossDes = function() {
var t = c.getItem(p.RogueModel.nowTrunkData.n, "npc");
t && g.default.prefabs.load("rogue/crossLevel/RogueCheckNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 2, !0, 1);
i.addComponent("RogueCheckNpc").setNpcID(t, 88, !0);
});
};
e.prototype.loadItems = function() {
var t = c.getItem(p.RogueModel.getTrunkId(), "Rogue_trunk");
this.content.removeAllChildren();
for (var e = 0; e < t.choose.length; e++) {
var o = cc.instantiate(this.item);
this.addButtonListen(o, this, this.onClickItem, e);
o.getChildByName("title").getComponent(cc.RichText).string = l.getText(t.choose[e]);
o.getChildByName("content").getComponent(cc.RichText).string = l.getText(t.choose2[e]);
this.content.addChild(o);
}
};
n([ v(cc.Node) ], e.prototype, "btnBack", void 0);
n([ v(cc.Node) ], e.prototype, "pic", void 0);
n([ v(cc.Node) ], e.prototype, "npcPic", void 0);
n([ v(cc.Node) ], e.prototype, "layout", void 0);
n([ v(cc.Node) ], e.prototype, "scroll", void 0);
n([ v(cc.Node) ], e.prototype, "content", void 0);
n([ v(cc.Node) ], e.prototype, "item", void 0);
return n([ y ], e);
}(a.UIComponent);
o.RogueCrossStartUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BattleMgr": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],