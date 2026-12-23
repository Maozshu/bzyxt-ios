TrickLotteryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e01ce2kHDVHvIQvsfSlXrDj", "TrickLotteryUI");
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
o.TrickLotteryUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/models/StoreModel"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../model3/TrickExModel"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("../../../model3/TrickLotteryModel"), m = t("../../../../scripts/gameconfigs/LangMgr"), f = t("../../../../scripts/core/events/MessageCenter"), y = t("../../../../scripts/utils/EvName"), v = t("../../../../scripts/models/UserModel"), _ = t("../../../model3/LotteryRebateModel"), M = t("../../../../scripts/models/RoleOtherInfo"), C = t("../../../../scripts/models/RumorModel"), I = t("../../../../scripts/mgrs/TimeMgr"), b = t("../../../utils3/EvName3"), N = cc._decorator, T = N.ccclass, R = N.property, P = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.mask = null;
e.skillSp = null;
e.ticketIcon = null;
e.ticketNum = null;
e.btnTicketAdd = null;
e.btnExplain = null;
e.btnPermanentPool = null;
e.limitedTimePoolLayout = null;
e.btnLimitedTimePool = null;
e.btnShop = null;
e.btnPool = null;
e.tanHao = null;
e.btnRebate = null;
e.rebateTanHao = null;
e.playerNode = null;
e.upSkillLabel = null;
e.btnRate = null;
e.indexTogLayout = null;
e.indexTogs = [];
e.indexTog = null;
e.btnLeft = null;
e.btnRight = null;
e.remainTimes = null;
e.btnGetOne = null;
e.getOneFree = null;
e.getOneIcon = null;
e.getOneNum = null;
e.btnGetTen = null;
e.getTenIcon = null;
e.getTenNum = null;
e.indexLay = null;
e.topLayer = null;
e.bottomLayer = null;
e.midMask = null;
e.upArrow = null;
e.upSkillTip = null;
e.optionalLabel = null;
e.index = 0;
e.pools = [];
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickLotteryUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.indexTog.removeFromParent(!1);
this.btnLimitedTimePool.removeFromParent(!1);
this.ticketNum = this.getPathByNode("UINode/ticket/num").getComponent(cc.Label);
this.upSkillLabel = this.getPathByNode("topLayer/pop/upSkill").getComponent(cc.Label);
this.remainTimes = this.getPathByNode("bottomLayer/remainTimes").getComponent(cc.RichText);
this.getOneFree = this.getPathByNode("bottomLayer/btnGetOne/free").getComponent(cc.Label);
this.getOneNum = this.getPathByNode("bottomLayer/btnGetOne/oneNum").getComponent(cc.Label);
this.getTenNum = this.getPathByNode("bottomLayer/btnGetTen/tenNum").getComponent(cc.Label);
this.indexLay = this.getPathByNode("bottomLayer/indexLay");
this.topLayer = this.getPathByNode("topLayer");
this.bottomLayer = this.getPathByNode("bottomLayer");
this.midMask = this.getPathByNode("middleLayer/mask");
this.upArrow = this.getPathByNode("topLayer/pop/arrow");
this.upSkillTip = this.getPathByNode("topLayer/pop/up_arrow");
this.optionalLabel = this.getPathByNode("topLayer/pop/optionalLabel").getComponent(cc.Label);
this.midMask.active = !1;
cc.tween(this.upArrow).by(.5, {
position: cc.v3(0, 20)
}).by(.5, {
position: cc.v3(0, -20)
}).union().repeatForever().start();
var e = this.getPathByNode("topLayer/pop");
this.addButtonListen(e, this, this.onClickPop);
this.addButtonListen(this.btnTicketAdd, this, this.onClickTicketAdd);
this.addButtonListen(this.btnExplain, this, this.onClickExplain);
this.addButtonListen(this.btnShop, this, this.onClickShop);
this.addButtonListen(this.btnPool, this, this.onClickPool);
this.addButtonListen(this.btnRebate, this, this.onClickRebate);
this.addButtonListen(this.btnRate, this, this.onClickRate);
this.addButtonListen(this.btnLeft, this, this.onClickLeft);
this.addButtonListen(this.btnRight, this, this.onClickRight);
this.addButtonListen(this.btnGetOne, this, this.onClickGetOne);
this.addButtonListen(this.btnGetTen, this, this.onClickGetTen);
this.setTicketSprite(this.ticketIcon);
this.refresh();
var o = v.UserModel.getPlayerRole();
o.getComponent("Player").showFashionAnim = !1;
this.playerNode.addChild(o);
this.setPermanentPool();
this.loadLimitedTimePoolIds();
this.refreshAfterSetPool();
};
e.prototype.setPool = function(t, e) {
var o = t.getChildByName("Background");
this.changeSpriteMaterial(o, e != g.TrickLotteryModel.lotteryId);
var i = c.getItem(e, "skill_Trick_Lotterymachine"), s = cc.assetManager.getBundle("skillGrasp");
this.setSpriteFrame(o, "resources/GraspUI/" + i.pic, !0, null, s);
o.getChildByName("name").getComponent(cc.Label).string = m.getText(i.name);
this.addButtonListen(t, this, this.onClickPools, e);
};
e.prototype.setPermanentPool = function() {
this.setPool(this.btnPermanentPool, 1);
this.pools.push(this.btnPermanentPool);
};
e.prototype.refreshAfterSetPool = function() {
this.index = 0;
this.refreshUpSkillLabel();
this.loadTogs();
};
e.prototype.refreshUpSkillLabel = function() {
var t = this.getSkill(), e = c.getItem(g.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine"), o = "", i = "";
if (3 == e.type && t <= 0) i = m.getText(6016212); else if (t > 0) {
var s = c.getItem(t, "skill");
o = m.getText(s.Name);
}
this.upSkillLabel.string = o;
this.upSkillTip.active = o.length > 0;
this.optionalLabel.string = i;
this.updateOptionalShow(3 == e.type);
};
e.prototype.loadLimitedTimePoolIds = function() {
for (var t = g.TrickLotteryModel.lotteryArr, e = 0; e < t.length; e++) if (c.getItem(t[e], "skill_Trick_Lotterymachine").type > 1) {
var o = cc.instantiate(this.btnLimitedTimePool);
this.setPool(o, t[e]);
this.limitedTimePoolLayout.addChild(o);
this.pools.push(o);
}
};
e.prototype.onClickPools = function(t) {
g.TrickLotteryModel.lotteryId != t.node.tag1 && g.TrickLotteryModel.changeLotteryMachine(t.node.tag1);
};
e.prototype.setBtnRebate = function() {
this.btnRebate.active = M.RoleOtherInfo.activityList.includes(65);
this.btnRebate.active && (this.rebateTanHao.active = _.LotteryRebateModel.hasCanTask);
};
e.prototype.isHasFree = function() {
return 1 == g.TrickLotteryModel.isFree;
};
e.prototype.getTicketNum = function() {
return p.RoleBaseInfo.getItemNum(g.TrickLotteryModel.getTicketId());
};
e.prototype.showChargeTip = function() {
h.default.show(m.getText(1455), [ {
flag: 0,
name: m.getText("333")
}, {
flag: 1,
name: m.getText("9061")
} ], function(t) {
1 == t && l.StoreModel.reqStoreList({
type: 1,
back: 0
});
});
};
e.prototype.getSkill = function() {
return g.TrickLotteryModel.upSkills[this.index];
};
e.prototype.onClickGetOne = function() {
!this.isHasFree() && this.getTicketNum() < g.TrickLotteryModel.lotteryData.onePrice[1] ? this.showChargeTip() : g.TrickLotteryModel.reqLottery(1, this.getSkill());
};
e.prototype.onClickGetTen = function() {
this.getTicketNum() < g.TrickLotteryModel.lotteryData.tenPrice[1] ? this.showChargeTip() : g.TrickLotteryModel.reqLottery(2, this.getSkill());
};
e.prototype.onClickPop = function() {
3 == c.getItem(g.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine").type && (this.getSkill() <= 0 || g.TrickLotteryModel.checkIdxSwitchable(this.index)) && g.TrickLotteryModel.openOptionalTrickPool(this.index);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.indexTog.destroy();
this.btnLimitedTimePool.destroy();
};
e.prototype.addEventListeners = function() {
f.MessageCenter.on(y.EvName.TRICK_LOTTERY_END, this.refresh, this);
f.MessageCenter.on(y.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.refreshTanHao, this);
f.MessageCenter.on(y.EvName.TRICK_EXCHANGE, this.refreshTanHao, this);
f.MessageCenter.on(y.EvName.GET_LOTTERY_REBATE_REWARD, this.onGetRebateReward, this);
f.MessageCenter.on(y.EvName.CHANGE_TRICK_LOTTERY_DATA, this.onChangeLottery, this);
f.MessageCenter.on(b.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.removeEventListeners = function() {
f.MessageCenter.off(y.EvName.TRICK_LOTTERY_END, this.refresh, this);
f.MessageCenter.off(y.EvName.GET_TRICK_ACHIEVEMENT_REWARD, this.refreshTanHao, this);
f.MessageCenter.off(y.EvName.TRICK_EXCHANGE, this.refreshTanHao, this);
f.MessageCenter.off(y.EvName.GET_LOTTERY_REBATE_REWARD, this.onGetRebateReward, this);
f.MessageCenter.off(y.EvName.CHANGE_TRICK_LOTTERY_DATA, this.onChangeLottery, this);
f.MessageCenter.off(b.EvName3.SKILL_UP_EVT, this.onSkillUpSuccess, this);
};
e.prototype.onSkillUpSuccess = function() {
this.refreshUpSkillLabel();
this.switchAction();
};
e.prototype.onChangeLottery = function() {
this.refreshAfterSetPool();
for (var t = 0; t < this.pools.length; t++) {
var e = this.pools[t].getChildByName("Background");
this.changeSpriteMaterial(e, this.pools[t].tag1 != g.TrickLotteryModel.lotteryId);
}
this.switchAction();
};
e.prototype.onGetRebateReward = function() {
this.ticketNum.string = this.getTicketNum().toString();
this.setBtnRebate();
};
e.prototype.refreshTanHao = function() {
this.tanHao.active = g.TrickLotteryModel.canGetAchievementReward();
};
e.prototype.setTicketSprite = function(t) {
var e = cc.assetManager.getBundle("skillGrasp");
this.setSpriteFrame(t, "resources/GraspUI/" + g.TrickLotteryModel.getTicketId(), !0, null, e);
};
e.prototype.loadTogs = function() {
this.indexTogLayout.removeAllChildren();
this.indexTogs = [];
for (var t = 0; t < g.TrickLotteryModel.upSkills.length; t++) {
var e = cc.instantiate(this.indexTog);
this.indexTogLayout.addChild(e);
e.getComponent(cc.Toggle).checkEvents[0].customEventData = t.toString();
this.indexTogs.push(e.getComponent(cc.Toggle));
}
};
e.prototype.getIllustrateData = function() {
var t = this.getSkill();
if (t > 0) {
var e = c.getTable("illustartion");
for (var o in e) if (e[o].skillid == t) return e[o];
}
return null;
};
e.prototype.setSkillSprite = function() {
var t = this.getIllustrateData();
if (t) {
var e = {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
}[t.type] + "/" + t.picture, o = cc.assetManager.getBundle("common_s");
cc.sys.platform == cc.sys.BYTEDANCE_GAME && o && o.getInfoWithPath("illustrate/" + e, cc.Texture2D) ? e = "illustrate/" + e : o = cc.assetManager.getBundle("illustrate");
var i = o.get(e + "", cc.SpriteFrame);
i ? this.skillSp.getComponent(cc.Sprite).spriteFrame = i : this.setSpriteFrame(this.skillSp, e, !0, void 0, o);
} else this.skillSp.getComponent(cc.Sprite).spriteFrame = null;
};
e.prototype.switchAction = function() {
var t = this;
this.setSkillSprite();
this.mask.active = !0;
this.mask.opacity = 0;
this.skillSp.opacity = 0;
this.skillSp.scale = 1;
cc.tween(this.mask).to(.2, {
opacity: 255
}).call(function() {
t.indexTogs[t.index].isChecked = !0;
}).to(.2, {
opacity: 0
}).call(function() {
t.indexTogs[t.index].isChecked = !0;
if (t.skillSp.getComponent(cc.Sprite).spriteFrame) {
t.skillSp.opacity = 255;
cc.tween(t.skillSp).parallel(cc.tween().to(.8, {
scale: 1.4
}), cc.tween().to(.8, {
opacity: 0
})).call(function() {
t.mask.active = !1;
}).start();
} else t.scheduleOnce(function() {
t.mask.active = !1;
}, .8);
}).start();
};
e.prototype.onClickRight = function() {
this.index++;
this.index > g.TrickLotteryModel.upSkills.length - 1 && (this.index = 0);
this.switchAction();
};
e.prototype.onClickLeft = function() {
this.index--;
this.index < 0 && (this.index = g.TrickLotteryModel.upSkills.length - 1);
this.switchAction();
};
e.prototype.onClickRate = function() {
var t = this, e = this.getSkill();
e > 0 ? cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickRateUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("TrickRateUI").setData(e, t.index);
r.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer);
}) : 3 == c.getItem(g.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine").type && g.TrickLotteryModel.openOptionalTrickPool(this.index);
};
e.prototype.onClickRebate = function() {
_.LotteryRebateModel.getData();
};
e.prototype.onClickPool = function() {
u.TrickExModel.showPool();
};
e.prototype.onClickShop = function() {
u.TrickExModel.reqTrickExchangeData();
};
e.prototype.onClickExplain = function() {
var t = c.getItem(g.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine");
t && h.default.show(m.getText(t.information));
};
e.prototype.onClickTicketAdd = function() {
l.StoreModel.reqStoreList({
type: 1,
back: 0
});
};
e.prototype.showGetOne = function() {
var t = this.isHasFree();
this.getOneFree.node.active = t;
this.getOneIcon.active = !t;
this.getOneNum.node.active = !t;
if (!t) {
this.setTicketSprite(this.getOneIcon);
var e = g.TrickLotteryModel.lotteryData.onePrice[1];
this.getOneNum.string = e.toString();
var o = this.getTicketNum();
this.getOneNum.node.color = o >= e ? cc.Color.WHITE : cc.Color.RED;
}
};
e.prototype.showGetTen = function() {
this.setTicketSprite(this.getTenIcon);
var t = g.TrickLotteryModel.lotteryData.tenPrice[1];
this.getTenNum.string = t.toString();
var e = this.getTicketNum();
this.getTenNum.node.color = e >= t ? cc.Color.WHITE : cc.Color.RED;
};
e.prototype.refresh = function() {
this.ticketNum.string = this.getTicketNum().toString();
this.refreshTanHao();
this.setBtnRebate();
var t = c.getItem(g.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine"), e = m.getText(6000424);
e = "<outline color=#000000 width=2><color=#E8D73E>" + (e = e.replace(/\[1\]/, g.TrickLotteryModel.remainTimes.toString())) + "</color></outline>";
var o = m.getText(6000521);
o = "<outline color=#000000 width=2><color=#E8D73E>" + o + "</color></outline>";
var i = m.getText([ 6000433, 6000434, 6000435, 6000436, 6000437 ][t.Floors_quality - 1]), s = e + (i = "<outline color=#ffffff width=2><color=#B8258D>" + i + "</color></outline>") + o;
this.remainTimes.string = s;
this.showGetOne();
this.showGetTen();
};
e.prototype.onCheckIndexToggle = function(t) {
this.index = parseInt(t.checkEvents[0].customEventData);
this.refreshUpSkillLabel();
};
e.prototype.updateOptionalShow = function(t) {
if (t) {
for (var e = !0, o = g.TrickLotteryModel.upSkills, i = 0; i < o.length; i++) o[i] > 0 && (e = !1);
var s = this.getSkill() <= 0;
this.midMask.active = s;
if (e) {
if (this.indexLay.parent !== this.bottomLayer) {
this.indexLay.removeFromParent(!1);
this.bottomLayer.addChild(this.indexLay);
}
} else if (s && this.indexLay.parent !== this.topLayer) {
this.indexLay.removeFromParent(!1);
this.topLayer.addChild(this.indexLay);
}
this.upArrow.active = s;
} else {
this.midMask.active = !1;
this.upArrow.active = !1;
}
};
e.prototype.update = function() {
for (var t = g.TrickLotteryModel.machineEndTimeMap, e = 0; e < this.limitedTimePoolLayout.children.length; e++) {
var o = this.limitedTimePoolLayout.children[e], i = t[o.tag1] ? Math.floor(Math.max(t[o.tag1] - I.TimeMgr.getSTimestamp(), 0) / 1e3) : 0;
this.limitedTimePoolLayout.children[e].getChildByName("Background").getChildByName("remainTime").getComponent(cc.Label).string = C.RumorModel.showSecond2DayTime(i);
}
};
n([ R(cc.Node) ], e.prototype, "mask", void 0);
n([ R(cc.Node) ], e.prototype, "skillSp", void 0);
n([ R(cc.Node) ], e.prototype, "ticketIcon", void 0);
n([ R(cc.Node) ], e.prototype, "btnTicketAdd", void 0);
n([ R(cc.Node) ], e.prototype, "btnExplain", void 0);
n([ R(cc.Node) ], e.prototype, "btnPermanentPool", void 0);
n([ R(cc.Node) ], e.prototype, "limitedTimePoolLayout", void 0);
n([ R(cc.Node) ], e.prototype, "btnLimitedTimePool", void 0);
n([ R(cc.Node) ], e.prototype, "btnShop", void 0);
n([ R(cc.Node) ], e.prototype, "btnPool", void 0);
n([ R(cc.Node) ], e.prototype, "tanHao", void 0);
n([ R(cc.Node) ], e.prototype, "btnRebate", void 0);
n([ R(cc.Node) ], e.prototype, "rebateTanHao", void 0);
n([ R(cc.Node) ], e.prototype, "playerNode", void 0);
n([ R(cc.Node) ], e.prototype, "btnRate", void 0);
n([ R(cc.Node) ], e.prototype, "indexTogLayout", void 0);
n([ R(cc.Node) ], e.prototype, "indexTog", void 0);
n([ R(cc.Node) ], e.prototype, "btnLeft", void 0);
n([ R(cc.Node) ], e.prototype, "btnRight", void 0);
n([ R(cc.Node) ], e.prototype, "btnGetOne", void 0);
n([ R(cc.Node) ], e.prototype, "getOneIcon", void 0);
n([ R(cc.Node) ], e.prototype, "btnGetTen", void 0);
n([ R(cc.Node) ], e.prototype, "getTenIcon", void 0);
return n([ T ], e);
}(a.UIComponent);
o.TrickLotteryUI = P;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/LotteryRebateModel": "LotteryRebateModel",
"../../../model3/TrickExModel": "TrickExModel",
"../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../utils3/EvName3": "EvName3"
} ],