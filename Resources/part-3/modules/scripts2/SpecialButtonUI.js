SpecialButtonUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2bfa2fmoYhMU63gxiqyx7d3", "SpecialButtonUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gamescenes/maputils/MapUtils"), c = t("../../../scripts/mgrs/LayerMgr"), l = t("../../../scripts/models/ExploreEventModel"), p = t("../../../scripts/models/InventoryDB"), h = t("../../../scripts/models/TreasureModel"), d = t("../../../scripts/models/UserModel"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/vos/PlayerInfo"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/core/events/MessageCenter"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/mgrs/BundleMgr"), I = t("../teamSystem/CopyCollectReward"), b = cc._decorator, C = b.ccclass, _ = (b.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.jumpbtn = null;
e.explorebtn = null;
e.treasuresbtn = null;
e.scene = null;
e.camera = null;
e.jumpData = null;
e.out = cc.v3();
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addJumpBtn();
this.addTreasuresBtn();
this.camera = c.LayerMgr.camera;
};
e.prototype.start = function() {};
e.prototype.setScene = function(t) {
this.scene = t;
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.SHOW_JUMP_BTN, this.showJumpBtn, this);
m.MessageCenter.on(v.EvName.CLOSE_SPECIAL_BTN, this.closeSpecialBtn, this);
m.MessageCenter.on(v.EvName.ADD_ROLL_EVENT, this.addRollEvent, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.SHOW_JUMP_BTN, this.showJumpBtn, this);
m.MessageCenter.off(v.EvName.CLOSE_SPECIAL_BTN, this.closeSpecialBtn, this);
m.MessageCenter.off(v.EvName.ADD_ROLL_EVENT, this.addRollEvent, this);
};
e.prototype.addTreasuresBtn = function() {
this.treasuresbtn = new cc.Node();
this.treasuresbtn.setAnchorPoint(0, 0);
this.treasuresbtn.addComponent(cc.Sprite);
this.treasuresbtn.addComponent(cc.Button);
this.node.addChild(this.treasuresbtn);
this.addButtonListen(this.treasuresbtn, this, this.clickTreasuresBtn);
};
e.prototype.checkTreasuresBtn = function(t, e, o) {
if (1 == t) {
var i = a.MapUtils.mapGameCoorConvert(e.x, e.y), s = d.UserModel.getPlayerPos(), n = i.x - s.x, r = i.y - s.y, c = Math.sqrt(n * n + r * r);
if (1e3 == this.scene.id && c <= 100) {
var l = p.InventoryDB.getItemQuantity(o[0]) < o[1] ? "without" : "possess";
this.setSpriteFrame(this.treasuresbtn, "ui/treasure/" + l);
this.showTreasuresBtn();
} else this.treasuresbtn.active = !1;
} else this.treasuresbtn.active = !1;
};
e.prototype.showTreasuresBtn = function() {
var t = this.scene.player, e = t.getComponent("Player");
e || (e = t.getComponent("MountPlayer"));
e || (e = t.getComponent("PandaPlayer"));
var o = a.MapUtils.gameCoor2Grid(t.x, t.y, this.out);
if (this.scene.grid.getNode(o.x, o.y)) {
this.camera.getWorldToScreenPoint(cc.v3(e.node.x, e.node.y), o);
o.y + e.nonPic.getBoundingBox().height + 50 > this.node.height / 2 - this.treasuresbtn.getBoundingBox().height ? this.treasuresbtn.setPosition(cc.v3(o.x + 50, o.y + 50)) : this.treasuresbtn.setPosition(cc.v3(o.x - this.treasuresbtn.getBoundingBox().width / 2 + 30, o.y + e.nonPic.getBoundingBox().height));
this.treasuresbtn.active = !0;
}
};
e.prototype.clickTreasuresBtn = function() {
if (g.playerInfo.entity.hunger.remaining <= 0) {
u.default.show(r.getText("386"));
return !0;
}
var t = h.TreasureModel.itemNeeded;
if (p.InventoryDB.getItemQuantity(t[0]) < t[1]) {
u.default.show(r.getText("986"));
return !0;
}
h.TreasureModel.reqGetTreasure(h.TreasureModel.trmapID, 1);
this.treasuresbtn.active = !1;
};
e.prototype.addExploreBtn = function() {
if (l.ExploreEventModel.isExplore) {
this.explorebtn = new cc.Node();
this.explorebtn.setAnchorPoint(.5, 0);
this.explorebtn.addComponent(cc.Sprite);
this.node.addChild(this.explorebtn);
this.setSpriteFrame(this.explorebtn, "ui/mapExplore/explore");
this.explorebtn.addComponent(cc.Button);
this.addButtonListen(this.explorebtn, this, this.clickExploreBtn);
this.showExploreBtn(null, null);
}
};
e.prototype.showExploreBtn = function() {
if (l.ExploreEventModel.isExplore) {
var t = this.scene.player, e = t.getComponent("Player");
e || (e = t.getComponent("MountPlayer"));
e || (e = t.getComponent("PandaPlayer"));
var o = a.MapUtils.gameCoor2Grid(t.x, t.y, this.out), i = this.scene.grid.getNode(o.x, o.y);
if (i) if (this.scene.checkSceneExploreId(i.x, i.y)) this.explorebtn.active = !1; else {
this.camera.getWorldToScreenPoint(cc.v3(e.node.x, e.node.y), o);
this.explorebtn.setPosition(cc.v3(o.x, o.y + e.nonPic.getBoundingBox().height + 50));
this.explorebtn.active = !0;
}
}
};
e.prototype.clickExploreBtn = function() {
var t = this.scene.player, e = t.getComponent("Player");
e || (e = t.getComponent("MountPlayer"));
e || (e = t.getComponent("PandaPlayer"));
var o = a.MapUtils.gameCoor2Grid(t.x, t.y, this.out), i = this.scene.grid.getNode(o.x, o.y);
if (i) {
var s = this.scene.getSceneExploreId(i.x, i.y);
l.ExploreEventModel.isMapHasExploredIds(this.scene.id, s) ? this.scene.setSceneExploreId(0, i.x, i.y) : l.ExploreEventModel.reqExplore(this.scene.id, s, i.x, i.y);
}
this.explorebtn.active = !1;
};
e.prototype.addJumpBtn = function() {
this.jumpbtn = new cc.Node();
this.jumpbtn.setAnchorPoint(.5, 0);
this.jumpbtn.addComponent(cc.Sprite);
this.node.addChild(this.jumpbtn);
this.setSpriteFrame(this.jumpbtn, "ui/mapExplore/jump", !1);
this.jumpbtn.addComponent(cc.Button);
this.addButtonListen(this.jumpbtn, this, this.clickJumpBtn);
};
e.prototype.showJumpBtn = function(t, e) {
if (e) {
this.jumpData = e;
var o = this.scene.player, i = o.getComponent("Player");
i || (i = o.getComponent("MountPlayer"));
i || (i = o.getComponent("PandaPlayer"));
var s = cc.v3();
this.camera.getWorldToScreenPoint(cc.v3(i.node.x, i.node.y), s);
this.jumpbtn.setPosition(cc.v3(s.x, s.y + i.nonPic.getBoundingBox().height + 50));
this.jumpbtn.active = !0;
}
};
e.prototype.clickJumpBtn = function() {
m.MessageCenter.dispatch(v.EvName.JUMP_PLAYER, this.jumpData);
this.jumpbtn.active = !1;
};
e.prototype.addRollEvent = function(t, e) {
y.default.prefabs.load("fuben/roll", cc.Prefab, function(t, o) {
o.addRef();
var i = cc.instantiate(o), s = i.addComponent(I.CopyCollectReward);
c.LayerMgr.bulletTitleLayer.addChild(i);
s.setData(e.idx, e.itemID, e.data);
m.MessageCenter.dispatch(v.EvName.CHANGE_ROLL_EVENT, 0);
});
};
e.prototype.closeSpecialBtn = function() {
this.jumpbtn && (this.jumpbtn.active = !1);
this.treasuresbtn && (this.treasuresbtn.active = !1);
this.explorebtn && (this.explorebtn.active = !1);
};
e.prototype.update = function() {
this.scene && this.scene.player && (null != this.scene && 1e3 == this.scene.id && null != h.TreasureModel.trmapID && 0 != h.TreasureModel.trmapID && 1 == h.TreasureModel.getData ? this.checkTreasuresBtn(!0, h.TreasureModel.treasurePos, h.TreasureModel.itemNeeded) : this.checkTreasuresBtn(!1, null, null));
};
return n([ C ], e);
}(f.UIComponent));
o.default = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ExploreEventModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/TreasureModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/PlayerInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../teamSystem/CopyCollectReward": "CopyCollectReward"
} ],