HalloweenModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0a0411AC9VHUbl3uL+0EEjR", "HalloweenModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HalloweenModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("./RoleOtherInfo"), s = t("../mgrs/StoryDialogMgr"), l = t("../gui/uicomponents/Alert"), c = t("../gameconfigs/LangMgr"), p = t("./StoreModel"), h = t("../net/NetMgr"), u = t("../gameconfigs/CFMgr"), f = t("./vos/RoleBaseInfo"), d = t("../mgrs/GSceneMgr"), g = t("./UserModel"), m = function() {
function t() {
this.showTipFlag = 0;
this.boxNum = 0;
this.entrX = 0;
this.entrY = 0;
this.boxMap = {};
this.curFloorNum = 0;
this.sceneId = 0;
this.selectIndex = 0;
this.paperNum = 0;
this.award = {};
this.cardState = 0;
this.goldAy = [];
}
t.prototype.init = function() {
this.showTipFlag = 0;
this.boxNum = 0;
this.entrX = 0;
this.entrY = 0;
this.boxMap = {};
this.curFloorNum = 0;
this.sceneId = 0;
this.selectIndex = 0;
this.paperNum = 0;
this.award = {};
this.cardState = 0;
this.goldAy = [];
i.MessageCenter.on(n.HttpConst.PASS_CARD_DATA, this.onGetPassCardData, this);
i.MessageCenter.on(n.HttpConst.PASS_CARD_REWARD, this.onGetPassCardReward, this);
i.MessageCenter.on(n.HttpConst.BUY_INVITATIONCARD, this.onBuyInvitationCard, this);
i.MessageCenter.on(n.HttpConst.GET_TREASURE_FLOOR, this.onGetTreasureFloor, this);
i.MessageCenter.on(n.HttpConst.ENTER_NEXT_FLOOR, this.onEnterNextFloor, this);
i.MessageCenter.on(n.HttpConst.GET_TREASURE_AWARD, this.onGetTreasureAward, this);
i.MessageCenter.on(n.HttpConst.CAN_BUYACTIVITY_NUM, this.onCanBuyActivityNum, this);
i.MessageCenter.on(n.HttpConst.BUY_ACTIVITY_NUM, this.onBuyActivityNum, this);
};
t.prototype.onGetPassCardData = function(t, e) {
if (1 == e.eRet) {
this.cardState = parseInt(e.passCard.p);
this.paperNum = e.passCard.n;
this.award = e.passCard.award;
this.goldAy = e.goldArr;
i.MessageCenter.dispatch(r.EvName.PASSCARD_DATA_EVENT, e);
} else if (2 == e.eRet) {
a.RoleOtherInfo.passCardAction = 0;
i.MessageCenter.dispatch(r.EvName.UPDATE_PASSCARD_DATA_EVENT, {});
}
};
t.prototype.onGetPassCardReward = function(t, e) {
if (1 == e.eRet) {
this.award[e.awardArr[0]] = e.awardArr[1];
s.default.addShowRewardUI1(e.rewardArray, 0, {});
} else 4 == e.eRet && l.default.show(c.getText(1093));
};
t.prototype.onBuyInvitationCard = function(t, e) {
if (1 == e.eRet) {
this.cardState = e.pass_levelID;
i.MessageCenter.dispatch(r.EvName.PAY_GOLD_INVITE, e.pass_levelID);
} else 4 == e.eRet ? l.default.show(c.getText(1093)) : 2 == e.eRet && l.default.show(c.getText(535), [ {
flag: 0,
name: c.getText(10839)
}, {
flag: 1,
name: c.getText(10840)
} ], function(t) {
0 == t && p.StoreModel.reqStoreList({
type: 2,
back: 0
});
}, "", !1);
};
t.prototype.onGetTreasureFloor = function(t, e) {
1 == e.eRet ? this.reqEnterTreasure(e.floor) : l.default.show(c.getText(1093));
};
t.prototype.onEnterNextFloor = function(t, e) {
if (1 == e.eRet) {
this.curFloorNum = e.floor;
this.setBoxDataMap(e.boxArr);
this.enterToScene(e.boxNum, e.isStatus);
} else l.default.show(c.getText(1093));
};
t.prototype.onGetTreasureAward = function(t, e) {
if (1 == e.eRet) {
this.boxNum = e.boxNum;
this.showTipFlag = e.isStatus;
for (var o in this.boxMap) if (this.boxMap[o].idx == this.selectIndex) {
this.boxMap[o].st = 1;
break;
}
i.MessageCenter.dispatch(r.EvName.OPEN_TREASURE_EVENT, this.selectIndex);
s.default.addShowRewardUI1(e.rewardArray, 0, {});
} else if (4 == e.eRet) l.default.show(c.getText(1093)); else if (2 == e.eRet) {
l.default.show(c.getText(920));
this.boxNum = e.boxNum;
this.showTipFlag = e.isStatus;
for (var o in this.boxMap) if (this.boxMap[o].idx == this.selectIndex) {
this.boxMap[o].st = 1;
break;
}
i.MessageCenter.dispatch(n.HttpConst.INVENTORY_CHNG, e.itemObj);
i.MessageCenter.dispatch(r.EvName.OPEN_TREASURE_EVENT, this.selectIndex);
} else 3 == e.eRet && l.default.show(c.getText(1455));
};
t.prototype.onCanBuyActivityNum = function(t, e) {
1 == e.eRet ? s.default.addBuyItemUI({
itemId: 0,
price: e.gold
}, 18) : 2 == e.eRet && l.default.show(c.getText(1093));
};
t.prototype.onBuyActivityNum = function(t, e) {
if (1 == e.eRet) {
this.paperNum = e.activeNum;
s.default.addShowRewardUI1(e.rewardArray, 0);
i.MessageCenter.dispatch(r.EvName.UPDATE_SCORE_EVENT, {});
i.MessageCenter.dispatch(r.EvName.REFRESH_CHARGE_SHOP_GOLD, {});
} else 2 == e.eRet ? l.default.show(c.getText(1093)) : l.default.show(c.getText("535"), [ {
flag: 0,
name: c.getText("289")
} ], function() {
p.StoreModel.reqStoreList({
type: 2,
back: 0
});
});
};
t.prototype.reqCanBuyScore = function() {
h.NetMgr.http.sendReqWithMask(n.HttpConst.CAN_BUYACTIVITY_NUM, {});
};
t.prototype.reqBuyActivityScore = function(t) {
h.NetMgr.http.sendReqWithMask(n.HttpConst.BUY_ACTIVITY_NUM, {
itemNum: t
});
};
t.prototype.reqGetInviteData = function() {
h.NetMgr.http.sendReqWithMask(n.HttpConst.PASS_CARD_DATA, {});
};
t.prototype.reqUpGradeCard = function(t) {
h.NetMgr.http.sendReqWithMask(n.HttpConst.BUY_INVITATIONCARD, {
pass_levelID: t
});
};
t.prototype.reqGetInviteReward = function(t) {
h.NetMgr.http.sendReqWithMask(n.HttpConst.PASS_CARD_REWARD, {
passID: t
});
};
t.prototype.reqGetTowerNum = function(t) {
var e = this;
this.sceneId = t;
var o = u.getConstByID("221");
this.curFloorNum > 0 ? f.RoleBaseInfo.getItemNum(o) > 0 ? l.default.show(c.getText(5067), [ {
name: c.getText("332"),
flag: 0
}, {
name: c.getText("333"),
flag: 1
} ], function(t) {
0 == t && e.reqEnterTreasure(e.curFloorNum + 1);
}) : l.default.show(c.getText(3802)) : h.NetMgr.http.sendReqWithMask(n.HttpConst.GET_TREASURE_FLOOR, {});
};
t.prototype.reqEnterTreasure = function(t) {
h.NetMgr.http.sendReqWithMask(n.HttpConst.ENTER_NEXT_FLOOR, {
floor: t
});
};
t.prototype.reqGetTreasureReward = function(t) {
this.selectIndex = t;
h.NetMgr.http.sendReqWithMask(n.HttpConst.GET_TREASURE_AWARD, {
idx: t - 1
});
};
t.prototype.enterToScene = function(t, e) {
if (this.sceneId > 0) {
this.boxNum = t;
this.showTipFlag = e;
d.GSceneMgr.mode = 3;
this.entrX = g.UserModel.playerPos.x;
this.entrY = g.UserModel.playerPos.y;
d.GSceneMgr.go2Scene(this.sceneId);
}
};
t.prototype.leaveScene = function() {
var t = this;
l.default.show(c.getText("3803"), [ {
flag: 0,
name: c.getText(332)
}, {
flag: 1,
name: c.getText(333)
} ], function(e) {
if (0 == e) {
d.GSceneMgr.mode = 0;
t.destroy();
d.GSceneMgr.go2Scene(45001);
}
});
};
t.prototype.setBoxDataMap = function(t) {
this.boxMap = {};
for (var e = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ], o = 0; o < t.length; o++) {
var i = Math.floor(Math.random() * e.length);
this.boxMap[e[i]] = {
idx: o + 1,
st: t[o]
};
e.splice(i, 1);
}
};
t.prototype.getBoxIndex = function(t) {
var e = 1;
for (var o in this.boxMap) t == this.boxMap[o].idx && (e = parseInt(o));
return e;
};
t.prototype.costGoldNum = function(t) {
for (var e = this.goldAy, o = 0, i = this.cardState; i < t; i++) o += e[i];
return o;
};
t.prototype.destroy = function() {
this.entrX = 0;
this.entrY = 0;
this.boxMap = {};
this.curFloorNum = 0;
};
return t;
}();
o.HalloweenModel = new m();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],