MonoplyStateMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3799fzYPAFIBIXLAuhqwgS3", "MonoplyStateMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MonoplyState = void 0;
var i = t("../../../../scripts/core/events/MessageCenter"), s = t("../../../../scripts/utils/EvName"), n = t("../../../../scripts/gameconfigs/CFMgr"), r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/mgrs/LayerMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/StoreModel"), u = t("../../../model3/MonopoModel"), d = t("../../../../scripts/utils/LayerMask"), g = t("../../../../scripts/utils/MadUtilsTS"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/mgrs/SoundMgr"), y = t("./MonolopCamera"), v = t("../../../../scripts/models/ActiveModel"), _ = t("../../../../scripts/models/RoleOtherInfo"), M = function() {
function e() {
this.curIndex = 0;
this.itemArray = [];
this.pathss = {};
this.ePlaying = !1;
this.eventData = {};
this.contNum = 0;
this.lockMoveState = !1;
}
e.prototype.init = function() {
this.curIndex = 0;
this.itemArray = [];
this.ePlaying = !1;
this.eventData = {};
this.contNum = 0;
i.MessageCenter.on(s.EvName.MONOLOY_START_EVENT, this.onStartCallBack, this);
i.MessageCenter.on(s.EvName.MONOLOY_RANDOM_EVENT, this.onRandomEventCallBack, this);
i.MessageCenter.on(s.EvName.MONOLOY_SPECIAL_EVENT, this.onSpecialEventCallBack, this);
i.MessageCenter.on(s.EvName.MONOLOY_MAPRESET_EVENT, this.onResetMapCallBack, this);
i.MessageCenter.on(s.EvName.CHECK_GRIY_INFO, this.checkGridInfo, this);
i.MessageCenter.on(s.EvName.CHECK_BUID_INFO, this.checkBuildInfo, this);
i.MessageCenter.on(s.EvName.MACHINE_UPGRADE_EVENT, this.onUpgradeCallBack, this);
i.MessageCenter.on(s.EvName.SWEER_CHANGE_POX, this.onSweetChangeCallBack, this);
i.MessageCenter.on(s.EvName.DICE_ROLE_MOVE_EVENT, this.onPlayerMoveEvent, this);
};
e.prototype.onPlayerMoveEvent = function(t, e) {
var o = {
diceData: e,
type: 1
};
i.MessageCenter.dispatch(s.EvName.MONOLOY_START_EVENT, o);
};
e.prototype.onUpgradeCallBack = function(t, e) {
y.MonolopCamera.jumpToPlayer(e, !1);
};
e.prototype.onSweetChangeCallBack = function(t, e) {
u.MonopoModel.isMoveState = !0;
i.MessageCenter.dispatch(s.EvName.CLOSE_SCROLL_MOVE, !0);
y.MonolopCamera.jumpToPlayer(e, !1);
i.MessageCenter.dispatch(s.EvName.CHIRST_MAN_PLAY);
};
e.prototype.reqStartDice = function() {
this.curIndex = u.MonopoModel.currentGridIndex;
u.MonopoModel.reqDiceData();
};
e.prototype.reqUseDiceCard = function(t) {
this.curIndex = u.MonopoModel.currentGridIndex;
i.MessageCenter.dispatch(s.EvName.MONOLOP_USE_CARD);
u.MonopoModel.reqUseDiceCard(t);
};
e.prototype.endding = function(t) {
this.curIndex = t;
};
e.prototype.onStartCallBack = function(t, e) {
var o, n = e.diceData, r = e.type, a = parseInt(n.dice.diceMapIndex), c = parseInt(n.dice.moveDirection);
if ((o = this.getMoveGridDatas(this.curIndex, a, c)).length > 0) {
u.MonopoModel.isMoveState = !0;
i.MessageCenter.dispatch(s.EvName.CLOSE_SCROLL_MOVE, !0);
} else {
u.MonopoModel.isMoveState = !1;
i.MessageCenter.dispatch(s.EvName.CLOSE_SCROLL_MOVE, !1);
}
i.MessageCenter.dispatch(s.EvName.MONOLOP_ROLE_MOVE, o);
0 == r && this.checkWeightWalk(n.dice);
};
e.prototype.onRandomEventCallBack = function(t, e) {
this.wordShowEffect(e);
};
e.prototype.wordShowEffect = function(t) {
var e = t, o = cc.view.getVisibleSize(), i = new cc.Node();
i.addComponent(cc.Label);
i.addComponent(cc.LabelOutline);
i.setPosition(cc.v3(0, .25 * o.height - 35 * this.itemArray.length));
i.color = cc.color(0, 0, 0, 255);
i.getComponent(cc.Label).fontSize = e.type > 0 ? 25 : 35;
i.setAnchorPoint(.5, 0);
a.LayerMgr.popUpLayer1.addChild(i);
i.getComponent(cc.Label).string = e.txtStr;
var s = i.getComponent(cc.LabelOutline);
s.color = cc.color(255, 255, 255, 255);
s.width = 3;
var n = this;
cc.tween(i).by(4, {
position: cc.v3(0, 300, 0)
}).call(function() {
if (n.itemArray.length > 0) {
a.LayerMgr.popUpLayer1.removeChild(i);
n.itemArray.splice(0, 1);
}
}).start();
this.itemArray.push(i);
};
e.prototype.onSpecialEventCallBack = function(t, e) {
cc.log("随机前进或者后退");
p.default.loadFrom(p.default.monolopBundle, "monopoly/RandomSpecialEvent", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
c.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer);
o.addComponent("RandomSpecialEvent").setData(e);
});
};
e.prototype.getWordOutLineText = function(t, e) {
void 0 === e && (e = 25);
var o = new cc.Node();
o.addComponent(cc.Label);
o.addComponent(cc.LabelOutline);
o.color = cc.color(0, 0, 0, 255);
o.getComponent(cc.Label).fontSize = e;
o.setAnchorPoint(.5, 0);
o.getComponent(cc.Label).string = t;
var i = o.getComponent(cc.LabelOutline);
i.color = cc.color(255, 255, 255, 255);
i.width = 3;
return o;
};
e.prototype.onResetMapCallBack = function() {
y.MonolopCamera.resetPox();
};
e.prototype.getMoveGridDatas = function(t, e, o) {
var i = [], s = u.MonopoModel.allGridNode;
if (1 == o) if (e - t > 0) for (var n = t + 1; n <= e; n++) i.push(s[n]); else {
for (var r = t + 1; r <= 69; r++) i.push(s[r]);
for (var a = 0; a <= e; a++) i.push(s[a]);
} else if (2 == o) if (t - e > 0) for (var c = t - 1; c >= e; c--) i.push(s[c]); else {
for (var p = t - 1; p >= 0; p--) i.push(s[p]);
for (var l = 69; l >= e; l--) i.push(s[l]);
}
return i;
};
e.prototype.checkWeightWalk = function(t) {
for (var e = t.isWeight, o = 0, i = 0; i < t.stepCounts.length; i++) o += t.stepCounts[i];
var s = t.stepCount;
if (e && s != o) {
var n = r.getText(7578).replace(/\[1\]/, t.stepCount);
this.wordShowEffect({
type: 1,
txtStr: n
});
}
};
e.prototype.openCardCallBack = function() {
u.MonopoModel.isMoveState || u.MonopoModel.isBuildState || (u.MonopoModel.getCardsDataList().length > 0 ? p.default.monolopBundle.load("dafuweng/kapaifg", sp.SkeletonData, function() {
p.default.loadFrom(p.default.monolopBundle, "monopoly/SelectCardBagUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
c.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer, 1, !0);
e.addComponent("SelectCardBagUI");
});
}) : m.default.show(r.getText(4773), [ {
flag: 0,
name: r.getText("4992")
} ], function() {
u.MonopoModel.reqDiceShopData();
}));
};
e.prototype.getDiceNum = function() {
return l.RoleBaseInfo.getItemNum(7426);
};
e.prototype.getCardsNum = function() {
var t = n.getTable("dicecardshow"), e = 0;
for (var o in t) {
var i = l.RoleBaseInfo.getItemNum(Number(o));
0 != t[o].type && (e += i);
}
return e;
};
e.prototype.reqOpenDiceShopItem = function(t, e, o) {
7427 == e && l.RoleBaseInfo.gold < o ? m.default.show(r.getText(535), [ {
flag: 0,
name: r.getText(332)
}, {
flag: 1,
name: r.getText(333)
} ], function(t) {
0 == t && h.StoreModel.reqStoreList();
}) : 7427 != e && u.MonopoModel.getGiftItemNum() < o ? m.default.show(r.getText(4887)) : u.MonopoModel.reqBuyDiceShopItem(t);
};
e.prototype.showBuildUpUI = function(t, e) {
u.MonopoModel.isMoveState = !0;
i.MessageCenter.dispatch(s.EvName.CLOSE_SCROLL_MOVE, !0);
p.default.loadFrom(p.default.monolopBundle, "monopoly/NewBuildUpUI", cc.Prefab).then(function(o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, a.LayerMgr.popUpLayer);
i.addComponent("NewBuildUpUI").setData(e, t);
});
};
e.prototype.showSelectBoxUI = function(t) {
p.default.loadFrom(p.default.monolopBundle, "monopoly/MonopoSelectBox", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer);
o.addComponent("MonolopSelectBox").setData(t);
});
};
e.prototype.getMonolopPlayerRole = function() {
var t = cc.instantiate(p.default.prefabs.get("Player", cc.Prefab));
g.MadUtilsTS.changeLayerFor(t, d.LayerMask.default);
var e = t.addComponent("MonolopPlayer");
e.startActName = "stand_F";
this.curIndex >= 35 && this.curIndex <= 45 && (e.scaleXX = -1);
return t;
};
e.prototype.getMonolopMountPlayerRole = function(t) {
var e = cc.instantiate(p.default.prefabs.get("MontPlayer", cc.Prefab));
g.MadUtilsTS.changeLayerFor(e, d.LayerMask.default);
var o = e.addComponent("MonolopMount");
this.curIndex >= 35 && this.curIndex <= 45 && (o.scaleXX = -1);
o.setMountID(t);
return e;
};
e.prototype.checkGridInfo = function(t, e) {
var o = u.MonopoModel.currentCellData[0], i = e.dataInfo[0], s = e.idx;
s == u.MonopoModel.currentGridIndex ? 3 == o && u.MonopoModel.checkRewardGetFinish(u.MonopoModel.currentCellData[3]) && this.showSelectBoxUI(u.MonopoModel.currentCellData[3]) : p.default.loadFrom(p.default.monolopBundle, "monopoly/GridsInfoShowUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
c.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer, 1, !0);
e.addComponent("GridsInfoShowUI").setData(i, s);
});
};
e.prototype.checkBuildInfo = function(t, e) {
var o = e.idx;
if (u.MonopoModel.currentGridIndex == o) this.showBuildUpUI(o, e.dataInfo); else {
var i = u.MonopoModel.buildData[o];
i.cellLv > 0 && i.starCoin > 0 ? u.MonopoModel.reqObtainBuild(o) : p.default.loadFrom(p.default.monolopBundle, "monopoly/MachineShowUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
c.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer, 1, !0);
e.addComponent("MachineShowUI").setData(o);
});
}
};
e.prototype.getDogCurSteps = function() {
return u.MonopoModel.robotDog.maxSteps - u.MonopoModel.robotDog.robotSteps;
};
e.prototype.reqUseCard = function(t) {
if (7427 == t) p.default.loadFrom(p.default.monolopBundle, "monopoly/SetMoveStep", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
c.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer);
e.addComponent("SetMoveStep");
}); else {
i.MessageCenter.dispatch(s.EvName.MONOLOP_USE_CARD);
i.MessageCenter.dispatch(s.EvName.MONOLOY_MAPRESET_EVENT);
u.MonopoModel.reqUseCard(t);
}
};
e.prototype.hideBalloonReq = function() {
u.MonopoModel.hideState = !u.MonopoModel.hideState;
i.MessageCenter.dispatch(s.EvName.MONOLOY_CHANGRROLE_EVENT, u.MonopoModel.getDriverId());
};
e.prototype.playCoinEffect = function(t) {
if (t) {
if (!this.ePlaying) {
f.SoundMgr.playEffect("dfwmoney", !1);
this.ePlaying = !0;
}
} else this.ePlaying = !1;
};
e.prototype.openTurntable = function() {
p.default.common.load("prefabs/uispineAct/DDchoujiang", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MonolopTurntable");
c.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer);
});
};
e.prototype.checkOriginGridState = function(t) {
this.endding(t);
u.MonopoModel.judgeDogAndPlayerGrid(t);
if (0 == t) {
var e = u.MonopoModel.originRefreshData;
if (!v.ActiveModel.isNullMap(e)) {
var o = [];
for (var a in e) {
var c = e[a][0];
2 != c && 3 != c && 0 != c || o.push(Number(a));
}
i.MessageCenter.dispatch(s.EvName.REFRESH_GRID_FINISH, o);
var p = {
type: 0,
txtStr: r.getText(5020)
};
if (u.MonopoModel.isStartAward > 0) {
var l = n.getConstByID(215);
p.txtStr = r.getText(4767).replace(/\[1\]/, l);
}
i.MessageCenter.dispatch(s.EvName.MONOLOP_MOVE_CIRCLE_EVENT);
i.MessageCenter.dispatch(s.EvName.MONOLOY_RANDOM_EVENT, p);
u.MonopoModel.isStartAward = 0;
u.MonopoModel.originRefreshData = {};
}
}
};
e.prototype.getNormalRoleData = function() {
var t = _.RoleOtherInfo.getRoleCoatBaseData();
u.MonopoModel.getBodyNumBuffer() > 0 && (t.head = -4);
return t;
};
e.prototype.openBagUI = function() {
p.default.loadFrom(p.default.monolopBundle, "monopoly/MonopolyBagShowUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
c.PopUpMgr.addPopUp(e, a.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.openChargeList = function() {
m.default.show(r.getText("535"), [ {
flag: 0,
name: r.getText("289")
} ], function() {
Promise.resolve().then(function() {
return t("../../../../scripts/models/StoreModel");
}).then(function(t) {
t.StoreModel.reqStoreList({
type: 2,
back: 1,
bgmusic: "jinglebells"
});
});
});
};
return e;
}();
o.MonoplyState = new M();
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/LayerMask": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonolopCamera": "MonolopCamera"
} ],