MonopolyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb4fbRu7wJPjrgyu3pzPspC", "MonopolyUI");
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
o.MonopolyUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("./MonoplyStateMgr"), g = t("./MonolopCamera"), m = t("./MonolopJumpEffect"), f = t("../../../model3/MonopoModel"), y = t("../../../../scripts/models/ColorVerModel"), v = t("../../../../scripts/mgrs/GSceneMgr"), _ = t("../../../../scripts/models/UserModel"), M = t("../../../../scripts/mgrs/LayerMgr"), C = t("../../../../scripts/mgrs/LoginMgr"), I = cc._decorator.ccclass, b = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonopolyUI"
};
t.bgScroll = null;
t.dataMap = {};
t.coinTxt = null;
t.moneyTxt = null;
t.weightTxt = null;
t.weightBagAy = [];
t.mapCamera = null;
t.player = null;
t.allGridNode = [];
t.path = [];
t.curIndex = 0;
t.tipSpr = null;
t.diceAct = [];
t.screenWidth = 0;
t.screenHeight = 0;
t.cameraMgr = null;
t.diceNumTxt = null;
t.cardNumTxt = null;
t.diceData = {};
t.curDiceNum = 1;
t.diceCount = 0;
t.dogPath = [];
t.dogAction = null;
t.dogCurIdx = 0;
t.driveID = 0;
t.bufferValue = 0;
t.bBtn = null;
t.buffScrollView = null;
t.buffItem = null;
t.isClick = !1;
t.scrollview = null;
t.topCardNode = null;
t.bfDataArr = {};
t.bufLength = 0;
t.cLabel = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.coinTxt = this.getPathByNode("bg/dice_xb/label1");
this.moneyTxt = this.getPathByNode("bg/dice_lp/label1");
this.weightTxt = this.getPathByNode("bg/dice_bag/label1");
this.weightBagAy.push(this.getPathByNode("bg/dice_bag/bag1"));
this.weightBagAy.push(this.getPathByNode("bg/dice_bag/bag2"));
this.bgScroll = this.getPathByNode("bgScrollView/view/content");
this.scrollview = this.getPathByNode("bgScrollView");
var t = this.getPathByNode("bgNode/backBtn");
this.addButtonListen(t, this, this.closeBack);
var o = this.getPathByNode("bgNode/tipBtn");
this.addButtonListen(o, this, this.onTapTipCallBack);
var i = this.getPathByNode("bg/dice_xb");
this.addButtonListen(i, this, this.onCoinInfo);
var s = this.getPathByNode("bg/dice_lp");
this.addButtonListen(s, this, this.onMoneyInfo);
var n = this.getPathByNode("bg/dice_bag");
this.addButtonListen(n, this, this.bagWeightMsg);
var r = this.getPathByNode("bg/diceBtn");
this.addButtonListen(r, this, this.onTapDiceEvent, 0, 1.5);
var c = this.getPathByNode("bg/cardBtn");
this.addButtonListen(c, this, this.onTapCardEvent);
this.diceNumTxt = this.getPathByNode("bg/diceBtn/diceNum").getComponent(cc.Label);
this.cardNumTxt = this.getPathByNode("bg/cardBtn/cardNum").getComponent(cc.Label);
this.mapCamera = this.getPathByNode("Camera");
for (var p = 0; p < 4; p++) this.diceAct.push(this.getPathByNode("bg/diceAct" + p));
this.bBtn = this.getPathByNode("bg/checkmark");
this.addButtonListen(this.bBtn, this, this.onTapCallBack);
this.bBtn.active = f.MonopoModel.getDriverId() == f.MonopoModel.riderId;
var h = "hotair_show";
f.MonopoModel.hideState && (h = "hotair_hide");
this.setSpriteFrameName(this.bBtn, "dafuweng/trade", h, null, a.default.monolopBundle);
g.MonolopCamera.setInit(this.bgScroll, this.mapCamera);
this.buffScrollView = this.getPathByNode("bgbuffNode/bufferScroll/view/content");
this.buffItem = this.getPathByNode("bg/itembuff");
this.cLabel = this.getPathByNode("bg/cicleLabel").getComponent(cc.Label);
this.cLabel.string = l.getText("6000749").replace(/\[1\]/, f.MonopoModel.curCircleNum);
if (f.MonopoModel.getMonolopActiveState()) {
this.setSpriteFrameName(i, "dafuweng/dice_ui", "dice_xb", null, a.default.monolopBundle);
this.setSpriteFrameName(s, "dafuweng/dice_ui", "dice_lp", null, a.default.monolopBundle);
var u = this.getPathByNode("bg/dice_bag/bag1"), d = this.getPathByNode("bg/dice_bag/bag2"), m = f.MonopoModel.getWeightData();
this.setSpriteFrameName(u, "dafuweng/trade", "dice_bag", function() {
u.active = m[0] <= m[1];
}, a.default.monolopBundle);
this.setSpriteFrameName(d, "dafuweng/trade", "dice_bag_overweight", function() {
d.active = m[0] > m[1];
}, a.default.monolopBundle);
}
var y = this.getPathByNode("bgNode/rankbtn");
this.addButtonListen(y, this, this.onTapRankEvent);
if (C.LoginMgr.checkMiniGame()) {
i.getComponent(cc.Widget).top += 80;
s.getComponent(cc.Widget).top += 80;
n.getComponent(cc.Widget).top += 80;
}
};
o.prototype.onTapRankEvent = function() {
a.default.loadFrom(a.default.monolopBundle, "monopoly/MonolopRankUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
r.PopUpMgr.addPopUp(e, M.LayerMgr.popUpLayer);
});
};
o.prototype.start = function() {
var t = this;
this.showAllDatas();
a.default.loadFrom(a.default.monolopBundle, "monopoly/MonoloyMap", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
t.bgScroll.addChild(o);
o.addComponent("MonoloyMap");
});
};
o.prototype.showAllDatas = function() {
var t = f.MonopoModel.getWeightData();
this.coinTxt.getComponent(cc.Label).string = f.MonopoModel.getStartCoinNum().toString();
this.moneyTxt.getComponent(cc.Label).string = f.MonopoModel.getGiftItemNum().toString();
this.weightTxt.getComponent(cc.Label).string = t[0] + "/" + t[1];
this.curIndex = f.MonopoModel.currentGridIndex;
this.diceNumTxt.string = d.MonoplyState.getDiceNum().toString();
this.cardNumTxt.string = d.MonoplyState.getCardsNum().toString();
this.showBuffer();
this.weightBagAy[1].active = t[0] > t[1];
this.weightBagAy[0].active = t[0] <= t[1];
};
o.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.CREATE_MONOLOP_PLAYER, this.creatPlayer, this);
h.MessageCenter.on(u.EvName.MONOLOP_RESET_PLAYER, this.resetPlayerPox, this);
h.MessageCenter.on(u.EvName.DICE_START_ACTION_EVENT, this.onPlayStartEvent, this);
h.MessageCenter.on(u.EvName.MONOLOP_ROLE_MOVE, this.onRoleStartMove, this);
h.MessageCenter.on(u.EvName.MONOLOY_CHANGRROLE_EVENT, this.onChangeRoleCallBack, this);
h.MessageCenter.on(u.EvName.MONOLOY_BUFFER_EVENT, this.onShowBuffCallBack, this);
h.MessageCenter.on(u.EvName.DICE_MONEY_EVENT, this.onAllMoneyEvent, this);
h.MessageCenter.on(u.EvName.DOG_CHIRST_CREATE_EVENT, this.onDogCreateEvent, this);
h.MessageCenter.on(u.EvName.MONOLOY_DOG_MOVE_EVENT, this.onDogStartEvent, this);
h.MessageCenter.on(u.EvName.SET_MAP_POX_EVENT, this.onSetMapPoxEvent, this);
h.MessageCenter.on(u.EvName.CLOSE_SCROLL_MOVE, this.onCloseScrollMoveEvent, this);
h.MessageCenter.on(u.EvName.MONOLOY_DOG_DELETE_EVENT, this.onDogDeleteEvent, this);
h.MessageCenter.on(u.EvName.MONOLOY_MONEY_EVENT, this.onMoneyNumEvent, this);
h.MessageCenter.on(u.EvName.MONOLOP_MOVE_CIRCLE_EVENT, this.onCircleNumEvent, this);
};
o.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.CREATE_MONOLOP_PLAYER, this.creatPlayer, this);
h.MessageCenter.off(u.EvName.MONOLOP_RESET_PLAYER, this.resetPlayerPox, this);
h.MessageCenter.off(u.EvName.DICE_START_ACTION_EVENT, this.onPlayStartEvent, this);
h.MessageCenter.off(u.EvName.MONOLOP_ROLE_MOVE, this.onRoleStartMove, this);
h.MessageCenter.off(u.EvName.MONOLOY_CHANGRROLE_EVENT, this.onChangeRoleCallBack, this);
h.MessageCenter.off(u.EvName.MONOLOY_BUFFER_EVENT, this.onShowBuffCallBack, this);
h.MessageCenter.off(u.EvName.DICE_MONEY_EVENT, this.onAllMoneyEvent, this);
h.MessageCenter.off(u.EvName.DOG_CHIRST_CREATE_EVENT, this.onDogCreateEvent, this);
h.MessageCenter.off(u.EvName.MONOLOY_DOG_MOVE_EVENT, this.onDogStartEvent, this);
h.MessageCenter.off(u.EvName.SET_MAP_POX_EVENT, this.onSetMapPoxEvent, this);
h.MessageCenter.off(u.EvName.CLOSE_SCROLL_MOVE, this.onCloseScrollMoveEvent, this);
h.MessageCenter.off(u.EvName.MONOLOY_DOG_DELETE_EVENT, this.onDogDeleteEvent, this);
h.MessageCenter.off(u.EvName.MONOLOY_MONEY_EVENT, this.onMoneyNumEvent, this);
h.MessageCenter.off(u.EvName.MONOLOP_MOVE_CIRCLE_EVENT, this.onCircleNumEvent, this);
};
o.prototype.onCircleNumEvent = function() {
this.cLabel.string = l.getText("6000749").replace(/\[1\]/, f.MonopoModel.curCircleNum);
};
o.prototype.onMoneyNumEvent = function() {
this.coinTxt.getComponent(cc.Label).string = f.MonopoModel.getStartCoinNum().toString();
this.moneyTxt.getComponent(cc.Label).string = f.MonopoModel.getGiftItemNum().toString();
};
o.prototype.onDogDeleteEvent = function(t, e) {
var o = this;
if (e || this.dogCurIdx == this.curIndex) {
var i = cc.tween().by(1, {
position: cc.v3(600, 1500, 0)
}), s = cc.tween(this.node).call(function() {
if (o.dogAction) {
o.dogAction.removeFromParent(!0);
o.dogAction = null;
}
});
cc.tween(this.dogAction).sequence(i, s).start();
} else if (this.dogAction) {
this.dogAction.removeFromParent(!0);
this.dogAction = null;
}
};
o.prototype.onCloseScrollMoveEvent = function(t, e) {
e ? this.scrollview.pauseSystemEvents(!0) : this.scrollview.resumeSystemEvents(!0);
};
o.prototype.onSetMapPoxEvent = function(t, e) {
var o = e.index, i = e.type, s = {
x: this.allGridNode[o].x,
y: this.allGridNode[o].y
};
g.MonolopCamera.jumpToPlayer(s, !1);
0 == i ? h.MessageCenter.dispatch(u.EvName.CHIRST_GRID_FINISH, {
index: o,
b: !0
}) : 1 == i && h.MessageCenter.dispatch(u.EvName.DOG_CHIRST_CREATE_EVENT, o);
};
o.prototype.onDogStartEvent = function(t, e) {
this.dogPath = [];
var o = parseInt(e.robotCurrentDiceMapIndex);
this.dogPath = d.MonoplyState.getMoveGridDatas(this.dogCurIdx, o, 1);
this.dogPath.length && (f.MonopoModel.isMoveState = !0);
this.startDogAct();
};
o.prototype.startDogAct = function() {
this.dogAction && this.checkDogDirect();
};
o.prototype.onDogCreateEvent = function(t, e) {
var o = this.allGridNode[e];
this.dogCurIdx = e;
this.addDogAction(o);
f.MonopoModel.candyState ? this.scheduleOnce(function() {
f.MonopoModel.reqCandyData();
}, .5) : f.MonopoModel.reqCandyData();
};
o.prototype.onAllMoneyEvent = function() {
this.showAllDatas();
};
o.prototype.onTapCallBack = function() {
f.MonopoModel.isBuildState || f.MonopoModel.isMoveState || d.MonoplyState.hideBalloonReq();
};
o.prototype.onShowBuffCallBack = function() {
this.showBuffer();
};
o.prototype.showBuffer = function() {
cc.log("--------buffer---");
var t = f.MonopoModel.getAllBufferShow();
if (this.checkBuffIsNew()) {
this.bfDataArr = {};
this.bufLength = t.length;
this.buffScrollView.removeAllChildren(!0);
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.buffItem);
o.active = !0;
o.addComponent("BufferIcon").setData(t[e]);
this.buffScrollView.addChild(o);
t[e].hasOwnProperty("buffid") && t[e].hasOwnProperty("surplusRound") && (this.bfDataArr[t[e].buffid] = t[e].surplusRound);
}
}
};
o.prototype.checkBuffIsNew = function() {
for (var t = !1, e = f.MonopoModel.getAllBufferShow(), o = 0; o < e.length; o++) {
var i = e[o].buffid, s = e[o].surplusRound;
if (!this.bfDataArr.hasOwnProperty(i) || this.bfDataArr[i] != s) {
t = !0;
break;
}
}
this.bufLength != e.length && (t = !0);
return t;
};
o.prototype.resetPlayerPox = function() {
g.MonolopCamera.jumpToPlayer(this.player.getPosition());
};
o.prototype.onBalloonHideEvent = function(t) {
var e = "hotair_show";
f.MonopoModel.hideState && (e = "hotair_hide");
this.setSpriteFrameName(this.bBtn, "dafuweng/trade", e, null, a.default.monolopBundle);
this.bBtn.active = t;
};
o.prototype.onChangeRoleCallBack = function(t, e) {
this.onBalloonHideEvent(e == f.MonopoModel.riderId);
e == f.MonopoModel.riderId && f.MonopoModel.hideState && (e = 0);
if (this.driveID != e || this.bufferValue != f.MonopoModel.getBodyNumBuffer()) {
this.driveID = e;
this.bufferValue = f.MonopoModel.getBodyNumBuffer();
this.showRoleDress(e, this.player.getPosition());
}
};
o.prototype.showRoleDress = function(t, e) {
this.player && this.player.removeFromParent(!0);
this.player = 0 == t ? d.MonoplyState.getMonolopPlayerRole() : d.MonoplyState.getMonolopMountPlayerRole(t);
this.player.x = e.x;
this.player.y = e.y;
this.bgScroll.addChild(this.player, 1);
var o = new m.MonololopJumpEffect();
o.setData("dice_shop", this.openBuyShop.bind(this));
o.y = 130;
o.x = 90;
this.player.addChild(o);
};
o.prototype.creatPlayer = function(t, e) {
d.MonoplyState.endding(f.MonopoModel.currentGridIndex);
this.allGridNode = e;
var o = e[f.MonopoModel.currentGridIndex].getPosition(), i = f.MonopoModel.getDriverId();
this.onBalloonHideEvent(i == f.MonopoModel.riderId);
i == f.MonopoModel.riderId && f.MonopoModel.hideState && (i = 0);
this.driveID = i;
this.bufferValue = f.MonopoModel.getBodyNumBuffer();
this.showRoleDress(this.driveID, o);
this.showPlayerOrition();
cc.log("开始坐标位置" + o.x + "  y = " + o.y);
g.MonolopCamera.jumpToPlayer(this.player.getPosition());
f.MonopoModel.reqCheckResetLogin();
var s = f.MonopoModel.robotDog;
if (s.hasOwnProperty("eventId") && s.eventId > 0) {
this.dogCurIdx = s.robotCurrentDiceMapIndex;
var n = this.allGridNode[s.robotCurrentDiceMapIndex].getPosition();
this.addDogAction(n);
}
};
o.prototype.addDogAction = function(t) {
if (this.dogAction) {
if (this.dogAction.x != t.x || this.dogAction.y != t.y) {
this.dogAction.x = t.x;
this.dogAction.y = t.y;
}
} else {
this.dogAction = new cc.Node();
this.dogAction.addComponent("MonoDogAct");
this.dogAction.x = t.x;
this.dogAction.y = t.y;
this.bgScroll.addChild(this.dogAction, 1);
f.MonopoModel.isMoveState = !1;
h.MessageCenter.dispatch(u.EvName.CLOSE_SCROLL_MOVE, !1);
}
};
o.prototype.openBuyShop = function() {
this.checkControState() || f.MonopoModel.reqDiceShopData();
};
o.prototype.showPlayerOrition = function() {
var t = this.allGridNode[f.MonopoModel.currentGridIndex].getPosition();
this.tipSpr = new cc.Node();
this.tipSpr.addComponent(cc.Sprite);
this.tipSpr.x = t.x;
this.tipSpr.y = t.y;
this.bgScroll.addChild(this.tipSpr);
this.setSpriteFrameName(this.tipSpr, "dafuweng/dice_ui", "dice_in", null, a.default.monolopBundle);
var e = cc.tween().to(.5, {
scale: 1.3
}), o = cc.tween().to(.5, {
scale: 1
});
cc.tween(this.tipSpr).sequence(e, o).repeatForever().start();
};
o.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.dataMap = t;
};
o.prototype.onTapDiceEvent = function() {
if (!this.isClick && !this.checkControState()) {
this.isClick = !0;
d.MonoplyState.reqStartDice();
var t = this;
this.scheduleOnce(function() {
t.isClick = !1;
}, 1);
}
};
o.prototype.onTapCardEvent = function() {
this.checkControState() || d.MonoplyState.openCardCallBack();
};
o.prototype.checkControState = function() {
return !!f.MonopoModel.isBuildState || !!f.MonopoModel.isMoveState || f.MonopoModel.candyState > 0 || this.path.length > 0;
};
o.prototype.closeBack = function() {
r.PopUpMgr.removePopUp(this.node);
f.MonopoModel.destroy();
y.ColorVerModel.changeColorBeforeOut(null, function() {
var t = v.GSceneMgr.go2Scene(v.GSceneMgr.getCurSceneID(), cc.v3(_.UserModel.playerPos.x, _.UserModel.playerPos.y));
t instanceof Promise && t.then(function() {
h.MessageCenter.dispatch(u.EvName.SHOW_FOUTPEOPLE_EVENT);
});
});
};
o.prototype.onTapTipCallBack = function() {
c.default.show(l.getText(4843));
};
o.prototype.onCoinInfo = function() {
if (!f.MonopoModel.isBuildState) {
var t = f.MonopoModel.getBuildRewardNum(), e = f.MonopoModel.getBuildNum(), o = l.getText(4794).replace(/\[1\]/, f.MonopoModel.getStartCoinNum()) + "\n" + l.getText(4795).replace(/\[1\]/, t) + "\n" + l.getText(4796).replace(/\[1\]/, e);
c.default.show(o);
}
};
o.prototype.onMoneyInfo = function() {
if (!f.MonopoModel.isBuildState) {
var t = l.getText(4797) + "\n" + l.getText(4798).replace(/\[1\]/, f.MonopoModel.getGiftItemNum());
c.default.show(t);
}
};
o.prototype.bagWeightMsg = function() {
d.MonoplyState.openBagUI();
};
o.prototype.update = function(t) {
try {
if (this.path.length > 0) {
var e = Math.ceil(250 * t);
this.moveToFunc(e);
} else if (this.dogPath.length > 0) {
var o = Math.ceil(250 * t);
this.dogMoveToFunc(o);
}
} catch (t) {}
};
o.prototype.playerMoveFunc = function(t) {
var e = this.player.x, o = this.player.y, i = this.path[0].x, s = this.path[0].y, n = e + t, r = e - t, a = o + t, c = o - t, p = this.path[0].tag1;
cc.log("当前格子ID = " + p);
if (parseInt(e) == parseInt(i)) if (a < s) {
this.player.y += t;
g.MonolopCamera.update(2, this.player.getPosition(), -t);
} else if (c > s) {
this.player.y -= t;
g.MonolopCamera.update(2, this.player.getPosition(), t);
} else {
this.player.y = s;
this.curIndex = p;
this.path.splice(0, 1);
this.checkPlayerDirect();
d.MonoplyState.checkOriginGridState(p);
} else if (r > i) {
this.player.x -= t;
g.MonolopCamera.update(1, this.player.getPosition(), t);
} else if (n < i) {
this.player.x += t;
g.MonolopCamera.update(1, this.player.getPosition(), -t);
} else {
this.player.x = i;
this.curIndex = p;
this.path.splice(0, 1);
this.checkPlayerDirect();
d.MonoplyState.checkOriginGridState(p);
}
};
o.prototype.moveToFunc = function(t) {
this.playerMoveFunc(t);
this.playerStopEvent();
};
o.prototype.onRoleStartMove = function(t, e) {
this.path = e;
if (this.path.length > 0) {
this.tipSpr.active = !1;
this.startCheckRoleAct();
}
this.playerStopEvent();
};
o.prototype.onPlayStartEvent = function(t, e) {
this.diceNumTxt.string = d.MonoplyState.getDiceNum().toString();
this.cardNumTxt.string = d.MonoplyState.getCardsNum().toString();
this.diceData = e;
this.curDiceNum = this.diceData.dice.stepCounts.length;
var o = this.diceData.dice.stepCounts;
this.diceCount = 0;
for (var i = 0; i < o.length; i++) this.dicePlayAction(i, o[i]);
};
o.prototype.playerStopEvent = function() {
if (0 == this.path.length) {
this.tipSpr.active = !0;
this.tipSpr.x = this.player.x;
this.tipSpr.y = this.player.y;
this.showDriverAction(0);
f.MonopoModel.reqCheckGridEvent();
}
};
o.prototype.dicePlayAction = function(e, o) {
var i = this;
this.diceAct[e].active = !0;
var s = this.diceAct[e].getComponent(sp.Skeleton);
s.setAnimation(0, "atk00", !1);
s.setEventListener(function(n, r) {
var a = r.data.name;
if ("huan" == a) {
s.setAnimation(0, "atk0" + o.toString(), !1);
i.diceCount += 1;
i.enterMoveState();
} else "zhen" == a && 0 == e && Promise.resolve().then(function() {
return t("../../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playEffect("dice", !1);
});
});
};
o.prototype.enterMoveState = function() {
var t = this;
if (this.diceCount == this.curDiceNum) {
cc.log("移动前格子位置 ==== " + this.curIndex);
this.scheduleOnce(function() {
t.hideDiceState();
d.MonoplyState.endding(t.curIndex);
h.MessageCenter.dispatch(u.EvName.MONOLOY_START_EVENT, {
diceData: t.diceData,
type: 0
});
}, .5);
}
};
o.prototype.hideDiceState = function() {
for (var t = 0; t < this.diceAct.length; t++) this.diceAct[t].active = !1;
};
o.prototype.dogMoveToFunc = function(t) {
this.dogMoveFunc(t);
this.dogStopEvent();
};
o.prototype.dogStopEvent = function() {
if (0 == this.dogPath.length) {
var t = this.dogAction.getComponent("MonoDogAct");
t.refreshDogNum();
t.playActionName("Standby");
f.MonopoModel.isMoveState = !1;
h.MessageCenter.dispatch(u.EvName.CLOSE_SCROLL_MOVE, !1);
f.MonopoModel.dogMoveFinish();
}
};
o.prototype.dogMoveFunc = function(t) {
if (this.dogAction) {
var e = this.dogAction.x, o = this.dogAction.y, i = this.dogPath[0].x, s = this.dogPath[0].y, n = e + t, r = e - t, a = o + t, c = o - t, p = this.dogPath[0].tag1;
if (parseInt(e) == parseInt(i)) if (a < s) this.dogAction.y += t; else if (c > s) this.dogAction.y -= t; else {
this.dogAction.y = s;
this.dogCurIdx = p;
this.dogPath.splice(0, 1);
this.checkDogDirect();
} else if (r > i) this.dogAction.x -= t; else if (n < i) this.dogAction.x += t; else {
this.dogAction.x = i;
this.dogCurIdx = p;
this.dogPath.splice(0, 1);
this.checkDogDirect();
}
}
};
o.prototype.checkDogDirect = function() {
if (this.dogPath.length > 0) {
var t = this.dogPath[0], e = this.dogAction, o = this.dogAction.getComponent("MonoDogAct"), i = 1;
parseInt(t.x) == parseInt(e.x) && e.y < t.y ? i = 1 : parseInt(t.x) == parseInt(e.x) && e.y > t.y ? i = 2 : t.x < e.x && parseInt(e.y) == parseInt(t.y) ? i = 3 : t.x > e.x && parseInt(e.y) == parseInt(t.y) && (i = 4);
o.setActionDir(i);
}
};
o.prototype.checkPlayerDirect = function() {
if (this.path.length > 0) {
var t = this.path[0], e = this.player, o = this.player.getComponent("MonolopPlayer");
o || (o = this.player.getComponent("MonolopMount"));
parseInt(t.x) == parseInt(e.x) && e.y < t.y ? this.showDriverAction(1) : parseInt(t.x) == parseInt(e.x) && e.y > t.y ? this.showDriverAction(2) : t.x < e.x && parseInt(e.y) == parseInt(t.y) ? this.showDriverAction(3) : t.x > e.x && parseInt(e.y) == parseInt(t.y) && this.showDriverAction(4);
}
};
o.prototype.startCheckRoleAct = function() {
if (this.path.length > 0) {
var t = this.path[0], e = this.player, o = this.player.getComponent("MonolopPlayer");
o || (o = this.player.getComponent("MonolopMount"));
parseInt(t.x) == parseInt(e.x) && e.y < t.y ? this.showDriverAction(1) : parseInt(t.x) == parseInt(e.x) && e.y > t.y ? this.showDriverAction(2) : t.x < e.x && parseInt(e.y) == parseInt(t.y) ? this.showDriverAction(3) : t.x > e.x && parseInt(e.y) == parseInt(t.y) && this.showDriverAction(4);
}
};
o.prototype.showDriverAction = function(t) {
var e = this.player.getComponent("MonolopPlayer");
e || (e = this.player.getComponent("MonolopMount"));
e.showDriverAction(t);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.releasePrefabData({
bd: "monolopBundle",
prefab: "monopoly/SweetIcon"
});
this.releasePrefabData({
bd: "monolopBundle",
prefab: "monopoly/GridIcon"
});
};
return n([ I ], o);
}(p.UIComponent);
o.MonopolyUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/ColorVerModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonolopCamera": "MonolopCamera",
"./MonolopJumpEffect": "MonolopJumpEffect",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],