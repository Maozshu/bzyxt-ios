JigsawUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9e55biIVrxDj49GMduLfORY", "JigsawUI");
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
o.JigsawUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/models/RumorModel"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../../scripts/mgrs/TimeMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../../scripts/models/StoreModel"), v = t("../../../../scripts/models/HalloweenShopModel"), _ = t("../../../../scripts/mgrs/BundleMgr"), M = t("../../../model3/JigsawModel"), C = cc._decorator, I = C.ccclass, b = C.property, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnTip = null;
e.remainTime = null;
e.progress = null;
e.proNum = null;
e.allPro = null;
e.bagItem = null;
e.boxItem = null;
e.boxLayout1 = null;
e.boxLayout2 = null;
e.completePreview = null;
e.completeNode = null;
e.btnComplete = null;
e.picLayout = null;
e.picItem = null;
e.guaranteeTimes = null;
e.btnRandom = null;
e.btnSelect = null;
e.icon1 = null;
e.num1 = null;
e.icon2 = null;
e.num2 = null;
e.itemIcon = null;
e.itemNum = null;
e.btnShop = null;
e.taskAndGiftNode = null;
e.btnTask = null;
e.taskRemainTime = null;
e.taskCareful = null;
e.btnGift = null;
e.giftRemainTime = null;
e.costId1 = 0;
e.costId2 = 0;
e.itemId = 9892;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bagItem.removeFromParent(!1);
this.picItem.removeFromParent(!1);
this.boxItem.removeFromParent(!1);
this.costId1 = u.getConstByID(555);
this.costId2 = u.getConstByID(556);
this.remainTime = this.getPathByNode("remainTime").getComponent(cc.Label);
this.proNum = this.getPathByNode("proNum").getComponent(cc.Label);
this.allPro = this.getPathByNode("allPro").getComponent(cc.Label);
this.guaranteeTimes = this.getPathByNode("guaranteeTimes").getComponent(cc.Label);
this.num1 = this.getPathByNode("num1").getComponent(cc.Label);
this.num2 = this.getPathByNode("num2").getComponent(cc.Label);
this.itemNum = this.getPathByNode("itemNode/itemNum").getComponent(cc.Label);
this.taskRemainTime = this.getPathByNode("taskAndGiftNode/taskRemainTime").getComponent(cc.Label);
this.giftRemainTime = this.getPathByNode("taskAndGiftNode/giftRemainTime").getComponent(cc.Label);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnComplete, this, this.onClickComplete);
this.addButtonListen(this.btnRandom, this, this.onClickRandom);
this.addButtonListen(this.btnSelect, this, this.onClickSelect);
this.addButtonListen(this.btnShop, this, this.onClickShop);
this.addButtonListen(this.btnTask, this, this.onClickTask);
this.addButtonListen(this.btnGift, this, this.onClickGift);
this.refreshPro();
this.loadBagItems();
this.refreshAll();
this.loadPics();
this.loadBoxs();
this.refreshCompleteNode();
this.refreshBtnLight();
this.setItems();
this.refreshItems();
this.refreshGuaranteeTimes();
this.taskCareful.active = M.JigsawModel.taskRed;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
l.MessageCenter.on(p.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
l.MessageCenter.on(p.EvName.JIGSAW_RECEIVE_AWARD, this.onReceiveAward, this);
l.MessageCenter.on(p.EvName.JIGSAW_SUBMIT_ITEM, this.onSubmitItem, this);
l.MessageCenter.on(p.EvName.JIGSAW_RECEIVE_TASK_AWARD, this.onReceiveTaskAward, this);
l.MessageCenter.on(p.EvName.JIGSAW_RECEIVE_COMPLETE_AWARD, this.onReceiveCompleteAward, this);
l.MessageCenter.on(p.EvName.REFRESH_GIFT_DATA, this.onBuyGift, this);
l.MessageCenter.on(p.EvName.EXCHANGE_ITEM_SHOP, this.onExchangeItem, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
l.MessageCenter.off(p.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
l.MessageCenter.off(p.EvName.JIGSAW_RECEIVE_AWARD, this.onReceiveAward, this);
l.MessageCenter.off(p.EvName.JIGSAW_SUBMIT_ITEM, this.onSubmitItem, this);
l.MessageCenter.off(p.EvName.JIGSAW_RECEIVE_TASK_AWARD, this.onReceiveTaskAward, this);
l.MessageCenter.off(p.EvName.JIGSAW_RECEIVE_COMPLETE_AWARD, this.onReceiveCompleteAward, this);
l.MessageCenter.off(p.EvName.REFRESH_GIFT_DATA, this.onBuyGift, this);
l.MessageCenter.off(p.EvName.EXCHANGE_ITEM_SHOP, this.onExchangeItem, this);
};
e.prototype.onExchangeItem = function() {
this.refreshItems();
};
e.prototype.onBuyGift = function() {
this.refreshItems();
};
e.prototype.refreshGuaranteeTimes = function() {
this.guaranteeTimes.node.active = !M.JigsawModel.allLight();
if (this.guaranteeTimes.node.active) {
var t = u.getConstByID(559) - M.JigsawModel.getLightTimesInGroup();
this.guaranteeTimes.string = t > 0 ? d.getText(6011412).replace(/\[1\]/g, t) : d.getText(6011413);
}
};
e.prototype.refreshAfterLight = function() {
this.refreshPro();
this.refreshAll();
this.refreshCompleteNode();
this.refreshBtnLight();
this.refreshItems();
this.refreshGuaranteeTimes();
};
e.prototype.onReceiveTaskAward = function() {
this.refreshTaskCareful();
this.refreshItems();
};
e.prototype.refreshTaskCareful = function() {
this.taskCareful.active = M.JigsawModel.isHaveCanReceiveTask();
};
e.prototype.onSubmitItem = function() {
this.refreshTaskCareful();
};
e.prototype.onReceiveCompleteAward = function() {
this.loadPics();
this.loadBoxs();
this.refreshAll();
this.refreshCompleteNode();
this.completePreview.getComponent("JigsawPreviewItem").refresh();
this.refreshBtnLight();
this.refreshGuaranteeTimes();
};
e.prototype.onReceiveAward = function() {
this.refreshAll();
};
e.prototype.onRandomLight = function() {
this.refreshAfterLight();
};
e.prototype.onSpecifyLight = function() {
this.refreshAfterLight();
};
e.prototype.refreshItems = function() {
this.num1.string = f.RoleBaseInfo.getItemNum(this.costId1).toString();
this.num2.string = f.RoleBaseInfo.getItemNum(this.costId2).toString();
this.itemNum.string = f.RoleBaseInfo.getItemNum(this.itemId).toString();
};
e.prototype.setItem = function(t, e) {
this.setItemSprite(e, t);
var o = u.getItem(t, "item");
this.addButtonListen(e, this, function() {
_.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, e.getComponent(cc.Sprite).spriteFrame);
a.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer, 1, !0);
});
});
};
e.prototype.setItems = function() {
this.setItem(this.costId1, this.icon1);
this.setItem(this.costId2, this.icon2);
this.setItem(this.itemId, this.itemIcon);
};
e.prototype.onClickShop = function() {
v.HalloweenShopModel.reqExchangeItemDatas(74);
};
e.prototype.refreshAll = function() {
this.allPro.string = d.getText(6010717).replace(/\[1\]/g, M.JigsawModel.group - 1 + (this.isGroupAllLight() ? 1 : 0));
};
e.prototype.isGroupAllLight = function() {
var t = u.getTable("anniversary_jigsaw_cell");
for (var e in t) if (t[e].group == M.JigsawModel.group && !M.JigsawModel.lightPics[e]) return !1;
return !0;
};
e.prototype.getProMax = function() {
var t = u.getTable("anniversary_jigsaw_award"), e = 0;
for (var o in t) 3 == t[o].type && (e = Math.max(e, t[o].parameter));
return e;
};
e.prototype.loadBagItems = function() {
var t = u.getTable("anniversary_jigsaw_award");
for (var e in t) {
var o = t[e];
if (3 == o.type) {
var i = cc.instantiate(this.bagItem);
i.x = parseInt(o.parameter) / this.getProMax() * this.progress.node.width;
i.addComponent("JigsawRewardItem").setData(parseInt(e));
i.getChildByName("num").getComponent(cc.Label).string = o.parameter;
this.progress.node.children[0].addChild(i);
}
}
};
e.prototype.refreshPro = function() {
var t = M.JigsawModel.pro;
this.proNum.string = t.toString();
this.progress.progress = t / this.getProMax();
};
e.prototype.onClickSelect = function() {
f.RoleBaseInfo.getItemNum(this.costId2) < 1 ? c.default.show(d.getText("1455")) : M.JigsawModel.showLightUpUI(2);
};
e.prototype.onClickComplete = function() {
M.JigsawModel.receiveAward(this.getCompleteBoxId());
};
e.prototype.onClickRandom = function() {
f.RoleBaseInfo.getItemNum(this.costId1) < 1 ? c.default.show(d.getText("1455")) : M.JigsawModel.showCountUI();
};
e.prototype.onClickTask = function() {
M.JigsawModel.getTaskData();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.bagItem.destroy();
this.picItem.destroy();
this.boxItem.destroy();
M.JigsawModel.assets[0].decRef();
M.JigsawModel.assets[1].decRef();
};
e.prototype.onClickGift = function() {
y.StoreModel.openDayGiftShop();
};
e.prototype.getCompleteBoxId = function() {
var t = u.getTable("anniversary_jigsaw_award"), e = 0;
for (var o in t) if (1 == t[o].type) {
var i = t[o].parameter.split(",");
if (i.length > 1 && u.getItem(parseInt(i[0]), "anniversary_jigsaw_cell").group == M.JigsawModel.group) if (e < M.JigsawModel.hengNum + M.JigsawModel.shuNum) e++; else if (e < M.JigsawModel.hengNum + M.JigsawModel.shuNum + M.JigsawModel.completeNum) return parseInt(o);
}
};
e.prototype.isShowCompleteNode = function() {
return this.isGroupAllLight() && !M.JigsawModel.receivedRewards.includes(this.getCompleteBoxId());
};
e.prototype.refreshCompleteNode = function() {
this.completeNode.active = this.isShowCompleteNode();
};
e.prototype.refreshBtnLight = function() {
this.btnRandom.getComponent(cc.Button).interactable = !this.isShowCompleteNode();
this.btnSelect.getComponent(cc.Button).interactable = !this.isShowCompleteNode();
};
e.prototype.loadBoxs = function() {
this.boxLayout1.destroyAllChildren();
this.boxLayout2.destroyAllChildren();
var t = u.getTable("anniversary_jigsaw_award"), e = 0;
for (var o in t) if (1 == t[o].type) {
var i = t[o].parameter.split(",");
if (i.length > 1 && u.getItem(parseInt(i[0]), "anniversary_jigsaw_cell").group == M.JigsawModel.group) if (e < M.JigsawModel.hengNum + M.JigsawModel.shuNum) {
var s = cc.instantiate(this.boxItem);
s.y = 0;
s.addComponent("JigsawRewardItem").setData(parseInt(o));
e < M.JigsawModel.hengNum ? this.boxLayout1.addChild(s) : this.boxLayout2.addChild(s);
e++;
} else if (e < M.JigsawModel.hengNum + M.JigsawModel.shuNum + M.JigsawModel.completeNum) {
this.completePreview.getComponent("JigsawPreviewItem").setData(parseInt(o));
e++;
}
}
};
e.prototype.loadPics = function() {
this.picLayout.destroyAllChildren();
var t = u.getTable("anniversary_jigsaw_cell");
for (var e in t) if (t[e].group == M.JigsawModel.group) {
var o = cc.instantiate(this.picItem);
o.getComponent("JigsawPicItem").setData(parseInt(e));
this.picLayout.addChild(o);
}
};
e.prototype.update = function() {
var t = Math.floor(Math.max(M.JigsawModel.endtime - g.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = d.getText(6000296).replace(/\[1\]/g, h.RumorModel.showSecond2DayTime(t));
var e = Math.floor(Math.max(M.JigsawModel.endtime1 - g.TimeMgr.getSTimestamp(), 0) / 1e3);
this.taskAndGiftNode.active = e > 0;
if (this.taskAndGiftNode.active) {
this.taskRemainTime.string = h.RumorModel.showSecond2DayTime(e);
this.giftRemainTime.string = h.RumorModel.showSecond2DayTime(e);
}
};
e.prototype.onClickTip = function() {
c.default.show(d.getText(6007988));
};
n([ b(cc.Node) ], e.prototype, "btnTip", void 0);
n([ b(cc.ProgressBar) ], e.prototype, "progress", void 0);
n([ b(cc.Node) ], e.prototype, "bagItem", void 0);
n([ b(cc.Node) ], e.prototype, "boxItem", void 0);
n([ b(cc.Node) ], e.prototype, "boxLayout1", void 0);
n([ b(cc.Node) ], e.prototype, "boxLayout2", void 0);
n([ b(cc.Node) ], e.prototype, "completePreview", void 0);
n([ b(cc.Node) ], e.prototype, "completeNode", void 0);
n([ b(cc.Node) ], e.prototype, "btnComplete", void 0);
n([ b(cc.Node) ], e.prototype, "picLayout", void 0);
n([ b(cc.Node) ], e.prototype, "picItem", void 0);
n([ b(cc.Node) ], e.prototype, "btnRandom", void 0);
n([ b(cc.Node) ], e.prototype, "btnSelect", void 0);
n([ b(cc.Node) ], e.prototype, "icon1", void 0);
n([ b(cc.Node) ], e.prototype, "icon2", void 0);
n([ b(cc.Node) ], e.prototype, "itemIcon", void 0);
n([ b(cc.Node) ], e.prototype, "btnShop", void 0);
n([ b(cc.Node) ], e.prototype, "taskAndGiftNode", void 0);
n([ b(cc.Node) ], e.prototype, "btnTask", void 0);
n([ b(cc.Node) ], e.prototype, "taskCareful", void 0);
n([ b(cc.Node) ], e.prototype, "btnGift", void 0);
return n([ I ], e);
}(r.UIComponent);
o.JigsawUI = N;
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
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],