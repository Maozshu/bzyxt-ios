RogueRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6bbc8L1Ni5DHY1BXN1s150a", "RogueRewardUI");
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
o.RogueRewardUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/models/StoreModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/utils/EvName"), d = t("../../../model3/RogueModel"), g = t("../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../scripts/gameconfigs/CFMgr"), f = t("../../../../scripts/mgrs/BundleMgr"), y = t("../../../../scripts/mgrs/LayerMgr"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/reward/RogueRewardUI";
e.btnBack = null;
e.btnTip = null;
e.again = null;
e.goldNum = null;
e.btnAdd = null;
e.layout = null;
e.bookItem = null;
e.treasureItem = null;
e.btnChange = null;
e.useGoldNode = null;
e.changeNum = null;
e.free = null;
e.useItem = null;
e.addIcon = null;
e.addNum = null;
e.addItemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addItemId = m.getConstByID(547);
this.bookItem.removeFromParent(!1);
this.treasureItem.removeFromParent(!1);
this.again = this.getPathByNode("UINode/again").getComponent(cc.Label);
this.goldNum = this.getPathByNode("UINode/goldBg/goldNum").getComponent(cc.Label);
this.changeNum = this.getPathByNode("UINode/btnChange/useGoldNode/changeNum").getComponent(cc.Label);
this.free = this.getPathByNode("UINode/btnChange/free");
this.useItem = this.getPathByNode("UINode/btnChange/useItem").getComponent(cc.Label);
this.addNum = this.getPathByNode("UINode/addNum").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnAdd, this, this.onClickBtnAdd);
this.addButtonListen(this.btnChange, this, this.onClickChange);
this.addButtonListen(this.addIcon, this, this.onClickAdd);
this.addButtonListen(this.addNum.node, this, this.onClickAdd);
if (d.RogueModel.nowTrunkData.zdc - d.RogueModel.nowTrunkData.zd.length > 0 || d.RogueModel.pointId <= 0) {
this.again.node.active = !0;
0 == d.RogueModel.pointId && (this.again.string = g.getText(6008070));
}
this.refresh();
this.setItemSprite(this.addIcon, this.addItemId);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.bookItem.destroy();
this.treasureItem.destroy();
};
e.prototype.onClickTip = function() {
c.default.show(g.getText(6003730));
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.refresh = function() {
this.goldNum.string = h.RoleBaseInfo.gold.toString();
this.loadItems();
var t = 0 == d.RogueModel.refreshCZPrice;
this.free.active = t;
this.useItem.node.active = !t && h.RoleBaseInfo.getItemNum(this.addItemId) > 0;
this.addIcon.active = this.useItem.node.active;
this.addNum.node.active = this.addIcon.active;
this.addNum.node.active && (this.addNum.string = h.RoleBaseInfo.getItemNum(this.addItemId).toString());
this.useGoldNode.active = !t && h.RoleBaseInfo.getItemNum(this.addItemId) <= 0;
this.useGoldNode.active && (this.changeNum.string = d.RogueModel.refreshCZPrice.toString());
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.ROGUE_REFRESH_OUTFITTING, this.onRefresh, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.ROGUE_REFRESH_OUTFITTING, this.onRefresh, this);
};
e.prototype.onRefresh = function() {
this.refresh();
};
e.prototype.onClickChange = function() {
d.RogueModel.refreshCZPrice > 0 && h.RoleBaseInfo.getItemNum(this.addItemId) <= 0 && h.RoleBaseInfo.gold < d.RogueModel.refreshCZPrice ? c.default.show(g.getText(9223)) : d.RogueModel.refreshOutfitting();
};
e.prototype.onClickBtnAdd = function() {
l.StoreModel.openGoldShop();
};
e.prototype.onClickAdd = function() {
var t = this, e = m.getItem(this.addItemId, "item");
f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(e, t.addIcon.getComponent(cc.Sprite).spriteFrame);
a.PopUpMgr.addPopUp(s, y.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.loadItems = function() {
this.layout.destroyAllChildren();
if (d.RogueModel.isHaveOutfitting()) for (var t = d.RogueModel.nowTrunkData.zd[0], e = 0; e < t.length; e++) {
var o = void 0;
if (t[e].toString().includes("b_")) {
o = cc.instantiate(this.treasureItem);
var i = t[e].toString(), s = parseInt(i.replace("b_", ""));
o.getComponent("RogueTreasureReward").setData([ e, s, this.node ]);
} else (o = cc.instantiate(this.bookItem)).getComponent("RogueBookReward").setData([ e, t[e], this.node ]);
this.layout.addChild(o);
}
};
n([ M(cc.Node) ], e.prototype, "btnBack", void 0);
n([ M(cc.Node) ], e.prototype, "btnTip", void 0);
n([ M(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ M(cc.Node) ], e.prototype, "layout", void 0);
n([ M(cc.Node) ], e.prototype, "bookItem", void 0);
n([ M(cc.Node) ], e.prototype, "treasureItem", void 0);
n([ M(cc.Node) ], e.prototype, "btnChange", void 0);
n([ M(cc.Node) ], e.prototype, "useGoldNode", void 0);
n([ M(cc.Node) ], e.prototype, "addIcon", void 0);
return n([ _ ], e);
}(p.UIComponent);
o.RogueRewardUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],