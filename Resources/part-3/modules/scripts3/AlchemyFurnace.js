AlchemyFurnace: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2fa9aTl7bFKn7mcuICLYPPL", "AlchemyFurnace");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/mgrs/LoginMgr"), d = t("../../../scripts/models/StoreModel"), g = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/utils/EvName"), f = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../model3/AlchemyModel"), v = t("../../../scripts/mgrs/TimeMgr"), _ = t("../../../scripts/models/InventoryDB"), M = t("../../../scripts/mgrs/SoundMgr"), C = t("../../../scripts/models/ActiveModel"), I = cc._decorator, b = I.ccclass, N = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.iLayerNode = null;
e.AdlayerNode = null;
e.rBtn = null;
e.lBtn = null;
e.startBtn = null;
e.proBar = null;
e.tLabel = null;
e.deslabel1 = null;
e.deslabel2 = null;
e.adButton = null;
e.moneyNum = null;
e.YuanBaoNum = null;
e.addBtn = null;
e.addBtn2 = null;
e.titleBtnAy = [];
e.selectSprAy = [];
e.selectIconAy = [];
e.selectNodeAy = [];
e.selectNameAy = [];
e.selectPriceAy = [];
e.selectIdx = -1;
e.curAlchemyType = 0;
e.probarAy = [];
e.actTimeLabel = null;
e.alchemyTimeLabel = null;
e.successSpr = null;
e.curAlchemyData = {};
e.pfBgNode = null;
e.pfDesLabel = null;
e.pfNameLabel = null;
e.newSpriteNode = null;
e.alchemyStrLabel = null;
e.actTimeNode = null;
e.bgSpriteNode = null;
e.addLabel = null;
e.actAlchemyNode = null;
e.quitState = !1;
e.playAction = null;
e.overSpr = null;
e.upgradeButton = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("frame/UINode1/TipBtn");
this.iLayerNode = this.getPathByNode("frame/idelLayer");
this.AdlayerNode = this.getPathByNode("frame/AddLayer");
this.rBtn = this.getPathByNode("frame/rButton");
this.lBtn = this.getPathByNode("frame/LButton");
this.startBtn = this.getPathByNode("frame/idelLayer/startBtn");
this.proBar = this.getPathByNode("frame/AddLayer/topbar_g/ProgressBar").getComponent(cc.ProgressBar);
this.bgSpriteNode = this.getPathByNode("frame/AddLayer/bgSprite");
this.deslabel1 = this.getPathByNode("frame/AddLayer/desLabel").getComponent(cc.Label);
this.deslabel2 = this.getPathByNode("frame/AddLayer/bgSprite/desLabel1").getComponent(cc.Label);
this.adButton = this.getPathByNode("frame/AddLayer/bgSprite/Button");
this.addLabel = this.getPathByNode("frame/AddLayer/bgSprite/Button/Background/Label").getComponent(cc.Label);
this.actTimeLabel = this.getPathByNode("frame/idelLayer/timeNode1/tLabel").getComponent(cc.Label);
this.alchemyTimeLabel = this.getPathByNode("frame/AddLayer/timeNode2/tLabel").getComponent(cc.Label);
this.successSpr = this.getPathByNode("frame/AddLayer/finishSpr");
this.actTimeNode = this.getPathByNode("frame/idelLayer/timeNode1");
this.actAlchemyNode = this.getPathByNode("frame/AddLayer/timeNode2");
this.playAction = this.getPathByNode("frame/actSpine");
this.titleBtnAy.push(this.getPathByNode("frame/titleBtn1"));
this.titleBtnAy.push(this.getPathByNode("frame/titleBtn2"));
var o = this.getPathByNode("frame/UINode1/trickBtnBack"), i = this.getPathByNode("frame/actSpine/openReward");
this.overSpr = this.getPathByNode("frame/actSpine/overTip");
this.upgradeButton = this.getPathByNode("frame/AddLayer/upgradeBtn");
for (var s = this.getPathByNode("frame/AddLayer/upgradeBtn/btn"), n = 0; n < 4; n++) {
var r = this.getPathByNode("frame/AddLayer/topbar_g/probar" + Number(n + 1).toString());
this.probarAy.push(r);
}
this.pfBgNode = this.getPathByNode("frame/idelLayer/alchemybg");
this.pfDesLabel = this.getPathByNode("frame/idelLayer/alchemybg/desLabel").getComponent(cc.Label);
this.newSpriteNode = this.getPathByNode("frame/idelLayer/startBtn/newSpr");
this.alchemyStrLabel = this.getPathByNode("frame/idelLayer/startBtn/Label").getComponent(cc.Label);
this.addButtonListen(o, this, this.onBackCallBack);
this.addButtonListen(e, this, this.onTipCallBack);
this.addButtonListen(this.rBtn, this, this.onSelectCallBack, 0);
this.addButtonListen(this.lBtn, this, this.onSelectCallBack, 1);
this.addButtonListen(this.startBtn, this, this.onSelectCallBack, 2);
this.addButtonListen(this.adButton, this, this.onAddCallBack);
this.addButtonListen(i, this, this.onOpenReward);
this.addButtonListen(s, this, this.onUpgradeCallBack);
this.loadCheckMini();
this.setConfigBaseNode();
this.curAlchemyType = y.AlchemyType.Common;
y.AlchemyModel.alchemyDataList.hasOwnProperty(y.AlchemyType.SevenDay) && (this.curAlchemyType = y.AlchemyType.SevenDay);
this.setcurrentAlchemyData(this.curAlchemyType);
this.setGearConfigData();
};
e.prototype.onUpgradeCallBack = function() {
var t = y.AlchemyModel.alchemyDataList[this.curAlchemyType].id;
if (t < 3) {
var e = y.AlchemyModel.gearConfigList[t + 1], o = this;
p.default.prefabs.load("comUI/MasterAlertUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
r.PopUpMgr.addPopUp(n, l.LayerMgr.topLayer);
var a = n.addComponent("MasterAlertUI"), c = h.getText(6001877).replace(/\[1\]/, h.getText(e.FormulaTitle)), p = h.getText(e.FormulaTxt), u = y.AlchemyModel.needYuanBaoNum(t);
a.setDataFunc(c, p, [ 1194, 2017 ], null, function() {
f.RoleBaseInfo.yuanbao >= u ? y.AlchemyModel.reqUpgradeAlchemy(o.curAlchemyType) : o.showCheckShopUI();
}, u);
});
}
};
e.prototype.showcurProgress = function() {
for (var t = y.AlchemyModel.alchemyDataList[this.curAlchemyType], e = t.gear, o = 0; o < this.probarAy.length; o++) this.probarAy[o].getComponent(cc.Button).interactable = !(e >= o);
var i = t.id, s = t.state;
this.upgradeButton.active = i < 3 && (3 == s || 4 == s);
};
e.prototype.setData = function() {
this.quitState = !0;
};
e.prototype.showBurningState = function() {
3 == y.AlchemyModel.alchemyDataList[this.curAlchemyType].state && this.changePlayActionFunc("burning");
};
e.prototype.changePlayActionFunc = function(t) {
var e = this.playAction.getComponent(sp.Skeleton), o = this;
this.overSpr.active = !1;
M.SoundMgr.stopEffect("burn");
switch (t) {
case "idol":
case "burning":
e.setAnimation(0, t, !0);
"burning" == t && M.SoundMgr.playEffect("burn", !0);
break;

case "FireSeed":
var i = y.AlchemyModel.alchemyDataList[this.curAlchemyType].state;
e.setAnimation(0, t, !1);
e.setCompleteListener(function() {
o.changePlayActionFunc(4 == i ? "reward" : "burning");
});
break;

case "reward":
e.setAnimation(0, t, !0);
break;

case "open":
var s = "open" + y.AlchemyModel.idx2Key(this.curAlchemyType, this.selectIdx);
e.setAnimation(0, s, !1);
e.setCompleteListener(function() {
o.changePlayActionFunc("idol");
});
M.SoundMgr.playEffect("ge_reward", !1);
this.overSpr.active = !0;
}
};
e.prototype.start = function() {
var t = !!y.AlchemyModel.alchemyDataList.hasOwnProperty(y.AlchemyType.SevenDay), e = y.AlchemyModel.alchemyDataList;
if (t && e.hasOwnProperty(y.AlchemyType.Common)) {
this.rBtn.active = !1;
this.lBtn.active = !0;
} else {
this.rBtn.active = !1;
this.lBtn.active = !1;
}
if (t) {
this.titleBtnAy[0].active = !1;
this.titleBtnAy[1].active = !0;
}
cc.tween(this.upgradeButton).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
this.showBurningState();
};
e.prototype.onOpenReward = function() {
var t = y.AlchemyModel.alchemyDataList[this.curAlchemyType];
if (4 == t.state) if (t.mendNum > 0) {
var e = this, o = y.AlchemyModel.getNextProNum(this.curAlchemyType, t.id), i = t.price, s = h.getText("6001868").replace(/\[1\]/, o).replace(/\[2\]/, i);
p.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
i.addComponent("PromptUI").setDataFunc(s, [ "6001869", "6001870" ], e.onBuyReward.bind(e), e.onGetAllReward.bind(e));
});
} else this.onGetAllReward();
};
e.prototype.onBuyReward = function() {
if (y.AlchemyModel.alchemyDataList[this.curAlchemyType].price > f.RoleBaseInfo.gold) a.default.show(h.getText(6003087), [ {
flag: 0,
name: h.getText(634)
}, {
flag: 1,
name: h.getText(333)
} ], function(t) {
0 == t && d.StoreModel.reqStoreList({
type: 2,
back: 1
});
}, "", !1); else {
g.MessageCenter.dispatch(m.EvName.ALCHEMY_PLAY_ACTION_EVENT, {
state: "open"
});
y.AlchemyModel.reqGetReward(this.curAlchemyType, 1);
}
};
e.prototype.onGetAllReward = function() {
g.MessageCenter.dispatch(m.EvName.ALCHEMY_PLAY_ACTION_EVENT, {
state: "open"
});
y.AlchemyModel.reqGetReward(this.curAlchemyType);
};
e.prototype.showConfigTipUI = function(t) {
void 0 === t && (t = !0);
this.pfBgNode.active = t;
if (this.selectIdx >= 0) {
var e = y.AlchemyModel.gearConfigList, o = y.AlchemyModel.idx2Key(this.curAlchemyType, this.selectIdx);
if (parseInt(o) >= 0) {
var i = e[o];
this.pfDesLabel.string = h.getText(i.FormulaTxt);
}
}
};
e.prototype.update = function() {
if (this.curAlchemyType > 0) {
var t = v.TimeMgr.getSTimestamp(), e = y.AlchemyModel.alchemyDataList[this.curAlchemyType];
if (e.endTime > 0 && e.endTime - t > 0) {
var o = Math.floor((e.endTime - t) / 1e3);
1 == e.state || 2 == e.state ? this.actTimeLabel.getComponent(cc.Label).string = _.InventoryDB.getDayDurationTime(o) : this.alchemyTimeLabel.getComponent(cc.Label).string = _.InventoryDB.getDayDurationTime(o);
} else {
this.actTimeLabel.getComponent(cc.Label).string = "00:00:00";
this.alchemyTimeLabel.getComponent(cc.Label).string = "00:00:00";
}
}
};
e.prototype.setGearConfigData = function() {
for (var t = this.curAlchemyData.type, e = y.AlchemyModel.gearConfigList, o = y.AlchemyModel.configMap[t], i = 0; i < this.selectNodeAy.length; i++) if (i < o.length) {
var s = e[o[i]];
this.selectNodeAy[i].active = !0;
this.selectPriceAy[i].string = s.GetYuanbao.toString();
this.selectNameAy[i].string = h.getText(s.FormulaTitle.toString());
} else this.selectNodeAy[i].active = !1;
};
e.prototype.setcurrentAlchemyData = function(t) {
var e = y.AlchemyModel.alchemyDataList[t];
this.curAlchemyData = e;
var o = e.state, i = e.endTime, s = e.gear, n = e.freeNum, r = y.AlchemyModel.gearConfigList;
switch (o) {
case 1:
this.pfBgNode.active = !1;
this.iLayerNode.active = !0;
this.AdlayerNode.active = !1;
this.newSpriteNode.active = !1;
this.resetConfigState();
this.actTimeNode.active = i > 0;
this.alchemyStrLabel.string = h.getText("6001856");
this.changePlayActionFunc("idol");
break;

case 2:
this.newSpriteNode.active = !0;
this.pfBgNode.active = !1;
this.iLayerNode.active = !0;
this.AdlayerNode.active = !1;
this.resetConfigState();
this.actTimeNode.active = i > 0;
this.alchemyStrLabel.string = h.getText("6001790");
this.changePlayActionFunc("idol");
break;

case 3:
var a = r[e.id].GearTxt;
this.iLayerNode.active = !1;
this.AdlayerNode.active = !0;
this.bgSpriteNode.active = !0;
this.successSpr.active = !1;
if (s < a.length) {
var c = h.getText(a[s]).replace(/\[1\]/, y.AlchemyModel.getGoldNum(t, e.id));
c = c.replace(/\[2\]/, y.AlchemyModel.getNextProNum(t, e.id));
this.deslabel1.string = c;
} else this.deslabel1.string = "";
this.adButton.active = !0;
if (n > 0) {
this.addLabel.string = h.getText("6001789");
this.deslabel2.string = h.getText("6001853");
} else {
this.adButton.active = !1;
this.deslabel2.string = h.getText("6001854");
}
this.proBar.progress = e.curNum / y.AlchemyModel.getPfMaxNum(e.id);
this.actAlchemyNode.active = i > 0;
this.showcurProgress();
break;

case 4:
r[e.id].GearTxt;
this.iLayerNode.active = !1;
this.AdlayerNode.active = !0;
this.bgSpriteNode.active = !1;
this.successSpr.active = !0;
this.deslabel1.string = "";
this.proBar.progress = e.curNum / y.AlchemyModel.getPfMaxNum(e.id);
this.actAlchemyNode.active = i > 0;
this.changePlayActionFunc("reward");
this.showcurProgress();
}
};
e.prototype.onBackCallBack = function() {
this.quitState ? r.PopUpMgr.removePopUp(this.node) : g.MessageCenter.dispatch(m.EvName.BACK_ALCHEMY_UI_EVENT, !1);
};
e.prototype.setConfigBaseNode = function() {
for (var t = 0; t < 3; t++) {
var e = this.getPathByNode("frame/idelLayer/bLayout/b" + Number(t + 1).toString() + "/head_2"), o = this.getPathByNode("frame/idelLayer/bLayout/b" + Number(t + 1).toString() + "/Label1").getComponent(cc.Label), i = this.getPathByNode("frame/idelLayer/bLayout/b" + Number(t + 1).toString() + "/num1").getComponent(cc.Label), s = this.getPathByNode("frame/idelLayer/bLayout/b" + Number(t + 1).toString() + "/icon" + Number(t + 1).toString()), n = this.getPathByNode("frame/idelLayer/bLayout/b" + Number(t + 1).toString());
this.selectSprAy.push(e);
this.selectNameAy.push(o);
this.selectPriceAy.push(i);
this.selectIconAy.push(s);
this.selectNodeAy.push(n);
this.addButtonListen(n, this, this.onSelectConfigCallBack, t);
}
};
e.prototype.onSelectConfigCallBack = function(t) {
var e = t.node.tag1;
if (this.selectIdx != e) {
this.resetConfigState(e);
this.showConfigTipUI();
}
};
e.prototype.resetConfigState = function(t) {
void 0 === t && (t = -1);
this.selectIdx = t;
for (var e = 0; e < 3; e++) this.selectSprAy[e].active = t == e;
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(m.EvName.START_GOING_GEAR, this.onStartGoingEvent, this);
g.MessageCenter.on(m.EvName.ALCHEMY_GET_REWARD, this.onGetReward, this);
g.MessageCenter.on(m.EvName.ALCHEMY_PLAY_ACTION_EVENT, this.onPlayActionCallBack, this);
g.MessageCenter.on(m.EvName.ALCHEMY_CLEAR_SEVENT_EVENT, this.onCloseCurrentCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(m.EvName.START_GOING_GEAR, this.onStartGoingEvent, this);
g.MessageCenter.off(m.EvName.ALCHEMY_GET_REWARD, this.onGetReward, this);
g.MessageCenter.off(m.EvName.ALCHEMY_PLAY_ACTION_EVENT, this.onPlayActionCallBack, this);
g.MessageCenter.off(m.EvName.ALCHEMY_CLEAR_SEVENT_EVENT, this.onCloseCurrentCallBack, this);
};
e.prototype.onCloseCurrentCallBack = function(t, e) {
this.curAlchemyType = 0;
delete y.AlchemyModel.alchemyDataList[e];
var o = y.AlchemyModel.alchemyDataList;
if (C.ActiveModel.isNullMap(o)) {
g.MessageCenter.dispatch(m.EvName.BACK_ALCHEMY_UI_EVENT, !0);
this.quitState && r.PopUpMgr.removePopUp(this.node);
g.MessageCenter.dispatch(m.EvName.ALCHEMY_HIDE_BTN_EVENT);
} else {
this.titleBtnAy[0].active = 1 == e;
this.titleBtnAy[1].active = 1 != e;
this.showFurnaceAct(1 == e ? 1 : 0);
this.rBtn.active = !1;
this.lBtn.active = !1;
}
};
e.prototype.onPlayActionCallBack = function(t, e) {
e.hasOwnProperty("state") && this.changePlayActionFunc(e.state);
};
e.prototype.onGetReward = function(t, e) {
p.default.prefabs.load("storeUI/AlchemyReward", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
r.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
i.addComponent("AlchemyReward").setData(e);
});
};
e.prototype.onStartGoingEvent = function() {
this.setcurrentAlchemyData(this.curAlchemyType);
this.updateMoeny();
};
e.prototype.updateMoeny = function() {
this.moneyNum.getComponent(cc.Label).string = f.RoleBaseInfo.gold.toString();
this.YuanBaoNum.getComponent(cc.Label).string = f.RoleBaseInfo.yuanbao.toString();
};
e.prototype.loadCheckMini = function() {
var t = u.LoginMgr.checkMiniGame() || u.LoginMgr.checkMiniH5(), e = this.getPathByNode("frame/UINode2"), o = this.getPathByNode("frame/UINode2Mini");
e.active = !t;
o.active = t;
var i = t ? o : e, s = i.getChildByName("MoneyBack");
this.moneyNum = s.getChildByName("MoneyNum");
this.addBtn = s.getChildByName("spriteAdd");
this.addButtonListen(this.addBtn, this, this.openGoldShopUI);
var n = i.getChildByName("YuanBaoBack");
this.YuanBaoNum = n.getChildByName("YuanBaoNum");
this.addBtn2 = n.getChildByName("spriteAdd");
this.addButtonListen(this.addBtn2, this, this.openYuanBaoShopUI);
this.updateMoeny();
};
e.prototype.openGoldShopUI = function() {
d.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.openYuanBaoShopUI = function() {
d.StoreModel.reqStoreList({
type: 8,
back: 1
});
};
e.prototype.onTipCallBack = function() {
a.default.show(h.getText("6001793"));
};
e.prototype.setCurrentType = function(t) {
this.curAlchemyType = 0 == t ? y.AlchemyType.SevenDay : y.AlchemyType.Common;
var e = y.AlchemyModel.alchemyDataList;
if (e.hasOwnProperty(y.AlchemyType.SevenDay) && e.hasOwnProperty(y.AlchemyType.Common)) {
this.rBtn.active = 0 != t;
this.lBtn.active = 1 != t;
}
this.setcurrentAlchemyData(this.curAlchemyType);
this.setGearConfigData();
this.showConfigTipUI(!1);
this.showBurningState();
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1;
switch (e) {
case 0:
case 1:
this.titleBtnAy[0].active = 1 == e;
this.titleBtnAy[1].active = 0 == e;
cc.log("当前的炉子" + e);
this.showFurnaceAct(e);
break;

case 2:
if (1 == this.curAlchemyData.state) return;
if (-1 == this.selectIdx) a.default.show(h.getText("6001806")); else {
var o = y.AlchemyModel.gearConfigList[y.AlchemyModel.idx2Key(this.curAlchemyType, this.selectIdx)], i = h.getText("6001791").replace(/\[1\]/, h.getText(o.FormulaTitle)).replace(/\[2\]/, o.GetYuanbao);
if (f.RoleBaseInfo.yuanbao >= parseInt(o.GetYuanbao)) {
var s = this;
p.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
o.addComponent("PromptUI").setData(i, !0, null, s.onStartPractice.bind(s));
});
} else this.showCheckShopUI();
}
}
};
e.prototype.onStartPractice = function() {
var t = y.AlchemyModel.idx2Key(this.curAlchemyType, this.selectIdx);
y.AlchemyModel.reqBuyFormulaMsg(parseInt(t), this.curAlchemyType);
};
e.prototype.onAddCallBack = function() {
y.AlchemyModel.alchemyDataList[this.curAlchemyType].freeNum > 0 && y.AlchemyModel.reqAddAlchemyFormula(this.curAlchemyType);
};
e.prototype.showFurnaceAct = function(t) {
var e = this, o = cc.winSize.width;
1 == t && (o = -o);
var i = cc.tween().to(.2, {
position: cc.v3(o, this.playAction.y, 0)
}), s = cc.tween().call(function() {
e.playAction.x = 0;
e.setCurrentType(t);
});
cc.tween(this.playAction).sequence(i, s).start();
};
e.prototype.showCheckShopUI = function() {
a.default.show(h.getText(8845), [ {
flag: 0,
name: h.getText(9061)
}, {
flag: 1,
name: h.getText(3387)
} ], function(t) {
0 == t && d.StoreModel.reqStoreList({
type: 8,
back: 1
});
}, "", !1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
M.SoundMgr.stopEffect("burn");
this.quitState = !1;
};
return n([ b ], e);
}(c.UIComponent));
o.default = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AlchemyModel": "AlchemyModel"
} ],