MateriaFusionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a8341A/WttCBb0/JLXDbHvp", "MateriaFusionUI");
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
var r = t("../../../../../scripts/core/events/MessageCenter"), a = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../../scripts/mgrs/BundleMgr"), l = t("../../../../../scripts/mgrs/LayerMgr"), h = t("../../../../../scripts/mgrs/LoginMgr"), u = t("../../../../../scripts/models/StoreModel"), d = t("../../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../../scripts/gameconfigs/LangMgr"), f = t("../../../../../scripts/models/InventoryModel"), y = t("../../../../model3/DemonModel"), v = t("../../../../../scripts/mgrs/LocalStorageMgr"), _ = t("../../../../utils3/EvName3"), M = t("../../../../../scripts/gui/uicomponents/Alert"), C = t("../../../../../scripts/utils/EqUtils"), I = t("../../../../../scripts/utils/EvName"), b = cc._decorator.ccclass, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/MateriaFusionUI";
e.moneyNum = null;
e.YuanBaoNum = null;
e.selections = [];
e.icons = [];
e.bones = [];
e.btns = [];
e.costLabel = null;
e.fusion = null;
e.light = null;
e.knock = null;
e.reward = null;
e.animBtn = null;
e.skipBtn = null;
e.idleLayer = null;
e.box_0 = null;
e.box_1 = null;
e.boxPrg_0 = null;
e.boxPrg_1 = null;
e.boxPrgDes_0 = null;
e.boxPrgDes_1 = null;
e.tweens = [];
e.startT = 0;
e.selectBoxId = -1;
e.curIdx = -1;
e.mIds = [ 0, 0, 0 ];
e.tripleIds = [];
e.counter = 0;
e.state = 0;
e.rewardId = 0;
e.waiting = !1;
e._out = cc.v2();
e._atlas = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.fusion = this.getPathByNode("animLayer/fusion").getComponent(sp.Skeleton);
this.fusion.setCompleteListener(this.onFusionComplete.bind(this));
this.bones.push(this.fusion.findBone("Gf_yuan"));
this.bones.push(this.fusion.findBone("Gf_yuan2"));
this.bones.push(this.fusion.findBone("Gf_yuan3"));
this.light = this.getPathByNode("animLayer2/light").getComponent(sp.Skeleton);
this.knock = this.getPathByNode("animLayer2/knock").getComponent(sp.Skeleton);
this.knock.setCompleteListener(this.onKnockComplete.bind(this));
this.knock.setEventListener(this.onKnockEvt.bind(this));
this.reward = this.getPathByNode("animLayer/reward");
this.animBtn = this.getPathByNode("animLayer/openReward");
this.costLabel = this.getPathByNode("idleLayer/layout/cost").getComponent(cc.Label);
this.addButtonListen(this.animBtn, this, this.onClickAnim);
this.idleLayer = this.getPathByNode("idleLayer");
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("idleLayer/b" + (e + 1)), i = this.getPathByNode("idleLayer/icon" + (e + 1));
this.addButtonListen(o, this, this.onClickToChoose, e);
this.selections.push(o);
this.icons.push(i);
}
for (e = 0; e < 2; e++) {
var s = this.getPathByNode("idleLayer/c_" + (e + 1));
this.btns.push(s);
this.addButtonListen(s, this, this.onClickBtn, e);
}
var n = this.getPathByNode("UINode/backBtn"), r = this.getPathByNode("UINode/TipBtn");
this.skipBtn = this.getPathByNode("UINode1/skip");
this.skipBtn.active = !1;
this.box_0 = this.getPathByNode("UINode/prg_0/box");
this.box_1 = this.getPathByNode("UINode/prg_1/box");
this.addButtonListen(n, this, this.onClickBack);
this.addButtonListen(r, this, this.onClickTip);
this.addButtonListen(this.skipBtn, this, this.onClickSkip);
this.addButtonListen(this.box_0, this, this.onClickBox, 0);
this.addButtonListen(this.box_1, this, this.onClickBox, 1);
this.boxPrg_0 = this.getPathByNode("UINode/prg_0").getComponent(cc.ProgressBar);
this.boxPrg_1 = this.getPathByNode("UINode/prg_1").getComponent(cc.ProgressBar);
this.boxPrgDes_0 = this.getPathByNode("UINode/prg_0/label").getComponent(cc.Label);
this.boxPrgDes_1 = this.getPathByNode("UINode/prg_1/label").getComponent(cc.Label);
this.fusion.setAnimation(0, "Normal", !0);
this.miniCtrlUI();
this.updateBoxesPrg();
this.updateCost();
this.resetPage(!0);
this.idle();
this.addAtlasRef();
};
e.prototype.miniCtrlUI = function() {
var t = h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5(), e = this.getPathByNode("UINode/top"), o = this.getPathByNode("UINode/topMini");
e.active = !t;
o.active = t;
var i = t ? o : e, s = i.getChildByName("MoneyBack");
this.moneyNum = s.getChildByName("MoneyNum");
var n = s.getChildByName("spriteAdd");
this.addButtonListen(n, this, this.openGoldShopUI);
var r = i.getChildByName("YuanBaoBack");
this.YuanBaoNum = r.getChildByName("YuanBaoNum");
var a = r.getChildByName("spriteAdd");
this.addButtonListen(a, this, this.openYuanBaoShopUI);
this.updateMoeny();
};
e.prototype.update = function() {
for (var t = 0; t < this.icons.length; t++) {
var e = this.bones[t], o = e.getWorldScaleX() / 3.1247;
this._out.x = e.worldX;
this._out.y = e.worldY;
this.fusion.node.convertToWorldSpaceAR(this._out, this._out);
this.idleLayer.convertToNodeSpaceAR(this._out, this._out);
this.icons[t].setPosition(this._out);
this.icons[t].setScale(o);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(_.EvName3.CLOSE_SELECT_CRYSTAL, this.onChooseMateria, this);
r.MessageCenter.on(_.EvName3.MATERIA_FUSION_ENDED, this.onFusionEnded, this);
r.MessageCenter.on(I.EvName.USE_NEW_ITEM_EVENT, this.onOpenBox, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(_.EvName3.CLOSE_SELECT_CRYSTAL, this.onChooseMateria, this);
r.MessageCenter.off(_.EvName3.MATERIA_FUSION_ENDED, this.onFusionEnded, this);
r.MessageCenter.off(I.EvName.USE_NEW_ITEM_EVENT, this.onOpenBox, this);
};
e.prototype.onOpenBox = function() {
this.updateBoxesPrg();
};
e.prototype.onChooseMateria = function(t, e) {
this.changeSelectId(this.curIdx, e[1]);
};
e.prototype.onFusionEnded = function(t, e) {
if (e > 0) {
this.rewardId = e;
this.ctrlBtns(!1);
this.setItemSprite(this.reward, y.DemonModel.getCrystalItemId(e));
this.fire();
this.ctrlSkip(!0);
this.tripleIds.length = 0;
var o = y.DemonModel.getCrystalQuality(e) + 1, i = Math.floor(Math.random() * (o > 1 ? o - 1 : o)) + 1, s = i == o ? i : i + Math.floor(Math.random() * (o - i)) + 1;
this.tripleIds.push(i, s, o);
this.updateMoeny();
this.updateBoxesPrg();
} else {
this.rewardId = 0;
this.resetPage();
}
};
e.prototype.updateBoxesPrg = function() {
var t = g.getConstByID(573), e = g.getConstByID(574), o = f.InventoryModel.getFusionGuranteeNum(0), i = f.InventoryModel.getFusionGuranteeNum(1);
this.changeSpriteMaterial(this.box_0, o < t);
this.changeSpriteMaterial(this.box_1, i < e);
this.boxPrg_0.progress = o / t;
this.boxPrg_1.progress = i / e;
this.boxPrgDes_0.string = o + "/" + t;
this.boxPrgDes_1.string = i + "/" + e;
};
e.prototype.changeSelectId = function(t, e) {
this.mIds[t] = e;
var o = this.selections[t], i = e > 0;
o.getChildByName("mark").active = !i;
o.getChildByName("gembg").active = !1;
var s = o.getChildByName("name").getComponent(cc.Label);
s.node.opacity = 255;
var n = this.icons[t];
if (e > 0) {
y.DemonModel.setCrystalNameNode(s, e);
this.setItemSprite(n, y.DemonModel.getCrystalItemId(e));
} else {
s.string = "";
n.getComponent(cc.Sprite).spriteFrame = null;
}
this.updateCost();
};
e.prototype.updateCost = function() {
for (var t = !0, e = 0; e < this.mIds.length; e++) if (this.mIds[e] <= 0) {
t = !1;
break;
}
t && (this.costLabel.string = "" + this.calculateCost());
this.costLabel.node.parent.active = t;
};
e.prototype.calculateCost = function() {
var t = 0, e = {}, o = g.getTable("gemsprice");
for (var i in o) e[o[i].quality] = o[i].price;
for (var s = 0; s < this.mIds.length; s++) this.mIds[s] > 0 && (t += e[y.DemonModel.getCrystalQuality(this.mIds[s])]);
return t;
};
e.prototype.updateMoeny = function() {
this.moneyNum.getComponent(cc.Label).string = d.RoleBaseInfo.gold.toString();
this.YuanBaoNum.getComponent(cc.Label).string = d.RoleBaseInfo.yuanbao.toString();
};
e.prototype.ctrlBtns = function(t) {
for (var e = 0; e < this.btns.length; e++) this.btns[e].active = t;
this.getPathByNode("UINode").active = t;
var o = !0;
for (e = 0; e < this.mIds.length; e++) if (this.mIds[e] <= 0) {
o = !1;
break;
}
this.costLabel.node.parent.active = t && o;
};
e.prototype.fireEndCall = function() {
this.ctrlSelections(!1);
};
e.prototype.ctrlSelections = function(t) {
this.selections.forEach(function(t) {
var e = t.getChildByName("gembg");
e.opacity = 255;
e.active = !1;
});
this.icons.forEach(function(e) {
e.opacity = 255;
e.active = t;
});
};
e.prototype.ctrlSkip = function(t) {
this.skipBtn.active = t;
};
e.prototype.resetPage = function(t) {
void 0 === t && (t = !1);
this.tweens.forEach(function(t) {
return t.stop();
});
this.tweens.length = 0;
this.rewardId = 0;
this.ctrlBtns(!0);
this.ctrlSkip(!1);
this.ctrlSelections(!0);
this.idle();
if (t) for (var e = 0; e < 3; e++) this.changeSelectId(e, 0);
};
e.prototype.idle = function() {
this.state = 0;
this.fusion.timeScale = 1;
this.fusion.setAnimation(0, "Normal", !0);
this.reward.active = !1;
this.light.node.active = !1;
this.knock.node.active = !1;
};
e.prototype.genFireTweens = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = 1);
if (t < 2.25) {
this.tweens.forEach(function(t) {
return t.stop();
});
this.tweens.length = 0;
for (var o = 0; o < 3; o++) {
t < .3 && this.tweens.push(cc.tween(this.selections[o].getChildByName("name")).to((.3 - t) / e, {
opacity: 0
}).start());
var i = cc.tween(this.icons[o]);
t < 2 && i.delay((2 - t) / e);
i.to(Math.min(2.25 - t, .25) / e, {
opacity: 0
}).start();
this.tweens.push(i);
}
this.unschedule(this.fireEndCall.bind(this));
this.scheduleOnce(this.fireEndCall.bind(this), (2.25 - t) / e);
}
};
e.prototype.fire = function() {
this.startT = Date.now();
this.state = 1;
this.fusion.setAnimation(0, "GemFusion", !1);
this.light.node.active = !1;
this.knock.node.active = !1;
this.genFireTweens();
};
e.prototype.wait = function() {
this.ctrlSkip(!1);
this.state = 2;
this.counter = 0;
this.waiting = !0;
this.light.node.active = !1;
this.knock.node.active = !0;
this.knock.setAnimation(0, "stop", !0);
this.scheduleOnce(this.open.bind(this), 5);
};
e.prototype.open = function() {
if (this.waiting && this.rewardId > 0) {
this.state = 3;
this.waiting = !1;
this.reward.active = !0;
this.knock.node.active = !0;
var t = "knock" + (y.DemonModel.getCrystalQuality(this.rewardId) + 1);
this.knock.setAnimation(0, t, !1);
}
};
e.prototype.onFusionComplete = function() {
1 == this.state && this.wait();
};
e.prototype.onKnockComplete = function() {
var t = this;
if (3 == this.state) {
this.light.node.active = !1;
this.knock.node.active = !1;
p.default.prefabs.load("shopUI/demon/RewardMateriaUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("RewardMateriaUI");
a.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer, 1, !0, void 0, function() {
t.resetPage(!0);
});
s.showMateria(t.rewardId);
});
}
};
e.prototype.onKnockEvt = function(t, e) {
if ("hit" == e.data.name) {
this.light.node.active = !0;
var o = "light" + this.tripleIds[this.counter];
this.light.setAnimation(0, o, !1);
this.counter++;
}
};
e.prototype.onClickToChoose = function(t) {
var e = this;
if (!(this.state > 0)) {
var o = t.node.tag1;
this.curIdx = o;
p.default.prefabs.load("shopUI/demon/selectCrystal/SelectCrystalUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.addComponent("FusionSelectMateriaUI").setData([ o ].concat(e.mIds));
a.PopUpMgr.addPopUp(s, l.LayerMgr.popUpLayer);
});
}
};
e.prototype.onClickBtn = function(t) {
var e = this;
if (!(this.state > 0)) if (1 == t.node.tag1) {
for (var o = !0, i = 0; i < this.mIds.length; i++) if (this.mIds[i] <= 0) {
o = !1;
break;
}
if (o) {
var s = this.calculateCost();
d.RoleBaseInfo.gold >= s ? M.default.show(m.getText(6016065).replace(/\[1\]/, s.toString()), [ {
name: m.getText(332),
flag: 0
}, {
name: m.getText(333),
flag: 1
} ], function(t) {
0 == t && y.DemonModel.reqMateriaFusion(e.mIds);
}) : u.StoreModel.openChargeList();
} else M.default.show(m.getText(6015926));
} else this.autoSelect();
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
M.default.showScrollConten(m.getText(6013321));
};
e.prototype.onClickAnim = function() {
2 == this.state && this.open();
};
e.prototype.onClickSkip = function() {
if (this.state < 2 && this.rewardId > 0) {
this.fusion.timeScale = 5;
this.ctrlSkip(!1);
this.genFireTweens((Date.now() - this.startT) / 1e3, 5);
}
};
e.prototype.onClickBox = function(t) {
var e = t.node.tag1;
this.selectBoxId = e;
if (f.InventoryModel.getFusionGuranteeNum(e) >= g.getConstByID(0 == e ? 573 : 574)) {
var o = g.getConstByID(0 == e ? 575 : 576);
f.InventoryModel.batchType = 1;
f.InventoryModel.reqGetItemBox(o, 1);
} else M.default.show(m.getText(0 == e ? 6015961 : 6015962));
};
e.prototype.autoSelect = function() {
var t = f.InventoryModel.crystalDic, e = [], o = [], i = v.LocalStorageMgr.getItem("fusionExcludes");
i && (o = o.concat(i));
for (var s in t) if (!t[s].locked) {
var n = t[s].num - t[s].inlayEquipIds.length;
if (!(n <= 0)) {
var r = !0;
if (this.mIds.indexOf(parseInt(s)) >= 0) r = !1; else {
var a = t[s].attrMap, c = C.EqUtils.chaosAttrSplit(a);
for (var p in c) if (o.indexOf(p) >= 0) {
r = !1;
break;
}
}
if (r) for (var l = 0; l < n; l++) e.push([ parseInt(s), y.DemonModel.getCrystalQuality(s) ]);
}
}
var h = e.length;
if (!(h <= 0)) {
h = h > 3 ? 3 : h;
e.sort(function(t, e) {
return t[1] > e[1] ? 1 : t[1] < e[1] ? -1 : 0;
});
for (l = 0; l < h; l++) if (!(this.mIds[l] > 0)) {
var u = e.shift()[0];
this.changeSelectId(l, u);
}
}
};
e.prototype.openGoldShopUI = function() {
u.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.openYuanBaoShopUI = function() {
u.StoreModel.reqStoreList({
type: 8,
back: 1
});
};
e.prototype.addAtlasRef = function() {
var t = this;
cc.assetManager.getBundle("item").load("icon_item", cc.SpriteAtlas, function(e, o) {
o.addRef();
cc.isValid(t.node, !0) ? t._atlas = o : o.decRef();
});
};
e.prototype.decAtlasRef = function() {
if (this._atlas) {
this._atlas.decRef();
this._atlas = null;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.decAtlasRef();
};
return n([ b ], e);
}(c.UIComponent);
o.default = N;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../../scripts/models/InventoryModel": void 0,
"../../../../../scripts/models/StoreModel": void 0,
"../../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../../scripts/utils/EqUtils": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],