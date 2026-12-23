HouseAdventModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "17d137zp/BKX4+zejsd4BBC", "HouseAdventModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HouseAdventModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../mgrs/TimeMgr"), r = t("../net/HttpConst"), a = t("../gameconfigs/LangMgr"), s = t("../gameconfigs/CFMgr"), l = t("../mgrs/StoryDialogMgr"), c = t("./MarryModel"), p = t("../utils/EvName"), h = t("../net/NetMgr"), u = t("./vos/RoleBaseInfo"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = t("../mgrs/BattleMgr"), m = t("../mgrs/BundleMgr"), y = function() {
function t() {
this.adventEventId = 0;
this.endTime = 0;
this.eventID = 0;
this.adventData = {};
this.itemNum = 0;
this.adventEventId = 0;
this.endTime = 0;
this.eventID = 0;
this.adventData = {};
this.itemNum = 0;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(r.HttpConst.HOUSE_SPECIAL, function(e, o) {
if (1 == o.eRet) {
if (0 != parseInt(o.type) && 1e3 != parseInt(o.type)) {
t.adventEventId = parseInt(o.type);
t.eventID = o.eventID;
t.adventData = s.getItem(t.adventEventId, "house_trigger");
t.endTime = o.eventID + 1e3 * parseInt(t.adventData.continue);
t.eventStartDialog();
}
} else 2 == o.eRet && cc.log("fail!!!");
}, this);
i.MessageCenter.on(r.HttpConst.GET_SPECIAL_AWARD, function(e, o) {
if (1 == o.eRet) {
if (o.hasOwnProperty("rewardArray")) {
l.default.addShowRewardUI1(o.rewardArray, 0);
for (var n in o.rewardArray) if (4 == parseInt(n)) {
c.MarryModel.happinessNum += parseInt(o.rewardArray[n]);
break;
}
}
i.MessageCenter.dispatch(p.EvName.CLEAR_NPC_ACTION_EVENT, t.adventEventId);
t.destroy();
}
}, this);
i.MessageCenter.on(r.HttpConst.GET_HOUSE_SHOP_DATA, function(e, o) {
if (o.hasOwnProperty("shopData")) m.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.addComponent("HouseShopBgUI").showHouseShopUI(o);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
}); else {
var n = s.getItem(t.adventEventId, "house_trigger"), r = t.checkDialogId(n.dialogout);
l.default.addDialogEvent(r, 0);
i.MessageCenter.dispatch(p.EvName.CLEAR_NPC_ACTION_EVENT, t.adventEventId);
t.destroy();
}
}, this);
i.MessageCenter.on(r.HttpConst.BUY_HOUSE_DATA, function(e, o) {
if (1 == o.eRet) {
var n = {
itemId: o.itemID,
num: t.itemNum
};
i.MessageCenter.dispatch(p.EvName.SALE_RANDOM_SHOP, n);
} else {
var r = s.getItem(t.adventEventId, "house_trigger"), a = t.checkDialogId(r.dialogout);
l.default.addDialogEvent(a, 0);
i.MessageCenter.dispatch(p.EvName.CLEAR_NPC_ACTION_EVENT, t.adventEventId);
t.destroy();
}
}, this);
};
t.prototype.setAdventEventData = function(t, e) {
if (0 != parseInt(t) && 1e3 != parseInt(t)) {
this.adventEventId = t;
this.adventData = s.getItem(this.adventEventId, "house_trigger");
this.eventID = e[t].bTime;
this.endTime = e[t].bTime + 1e3 * parseInt(this.adventData.continue);
}
};
t.prototype.reqAdvent = function() {
h.NetMgr.http.sendRequest(r.HttpConst.HOUSE_SPECIAL, {});
};
t.prototype.reqFinishAdventEvent = function(t, e) {
var o = {
eventID: this.eventID,
choose: t,
win: e
};
h.NetMgr.http.sendRequest(r.HttpConst.GET_SPECIAL_AWARD, o);
};
t.prototype.reqGetShopData = function() {
h.NetMgr.http.sendRequest(r.HttpConst.GET_HOUSE_SHOP_DATA, {
npcID: 10459
});
};
t.prototype.reqBuyShopItem = function(t, e) {
this.itemNum = e;
var o = {
itemID: t,
itemNum: e
};
h.NetMgr.http.sendRequest(r.HttpConst.BUY_HOUSE_DATA, o);
};
t.prototype.getCurAdventID = function() {
return this.adventEventId;
};
t.prototype.eventStartDialog = function() {
var t = this.adventData, e = this.checkDialogId(t.dialogstart);
l.default.addDialogEvent(e, 0, this.showComicsUI.bind(this));
};
t.prototype.showComicsUI = function() {
var t = this.adventData;
t.picture.length > 0 && m.default.prefabs.load("comUI/ComicsStoryUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
f.PopUpMgr.addPopUp(i, d.LayerMgr.topLayer);
for (var n = [], r = 0; r < t.picture.length; r++) {
var a = "ui/marry/" + t.picture[r];
n.push(a);
}
i.addComponent("ComicsStoryUI").setData({
Data1: n
});
});
i.MessageCenter.dispatch(p.EvName.WED_NPC_ACTION_EVENT, this.adventEventId);
};
t.prototype.onLogicBattle = function(t, e) {
var o = this.adventData;
parseInt(o.npcfight) > 0 && this.enterAdventFight(o.npcfight, t, e);
};
t.prototype.enterAdventFight = function(t, e, o) {
var i = this, n = s.getItem(t, "npc");
o.NpcName = a.getText(n.NpcName);
o.ModelID = n.ModelID;
o.NpcID = t;
var r = {
npcSceneID: 1,
npcID: t,
npcData: o,
showbubble: !1
};
g.BattleMgr.startNpcFight(r).then(function(t) {
var o = t.win ? 1 : 2;
i.dialogSelectOption(o, e, o);
});
};
t.prototype.eventFinishDialog = function() {
var t = this, e = this.adventData, o = 0;
e.dialogend.length && (o = this.checkDialogId(e.dialogend));
o > 0 && (0 == e.dialog1.length ? l.default.addDialogEvent(o, 0, function() {
t.reqFinishAdventEvent(0, 0);
}) : l.default.addDialogEvent(o, 0, null, function() {
t.dialogSelectOption(1, 1, 0);
}, function() {
t.dialogSelectOption(2, 2, 0);
}));
};
t.prototype.dialogSelectOption = function(t, e, o) {
var i = this, n = this.adventData, r = 0;
1 == t ? r = this.checkDialogId(n.dialog1) : 2 == t && (r = this.checkDialogId(n.dialog2));
l.default.addDialogEvent(r, 0, function() {
i.reqFinishAdventEvent(e, o);
});
};
t.prototype.checkDialogId = function(t) {
var e = 0, o = u.RoleBaseInfo.sexId;
1 == t.length ? e = t[0] : 2 == t.length && (e = o > 0 ? t[1] : t[0]);
return e;
};
t.prototype.getAdventNpcPic = function() {
for (var t = this.adventData.npcaction.split("|"), e = 0, o = "", i = 0; i < t.length; i++) {
var n = t[i].split(",");
if (2 == n[1]) {
e = n[0];
break;
}
}
e > 0 && (o = s.getItem(e, "npc").ModelID.toString());
return o;
};
t.prototype.getEventTypeId = function() {
return this.adventData.hasOwnProperty("type") ? parseInt(this.adventData.type) : 0;
};
t.prototype.judgeAdventEvent = function() {
var t = this;
if (0 == parseInt(this.adventEventId)) this.reqAdvent(); else if (this.judgeEventTimeState()) if (1 == this.adventData.type || 5 == this.adventData.type) this.eventFinishDialog(); else if (2 == this.adventData.type || 3 == this.adventData.type) {
var e = this.adventData, o = this.checkDialogId(e.dialogout);
l.default.addDialogEvent(o, 0, function() {
t.reqFinishAdventEvent(0, 0);
});
}
};
t.prototype.judgeEventTimeState = function() {
var t = !1;
0 != parseInt(this.adventEventId) && n.TimeMgr.getSTimestamp() >= this.endTime && (t = !0);
return t;
};
t.prototype.destroy = function() {
this.adventEventId = 0;
this.endTime = 0;
this.eventID = 0;
this.adventData = {};
this.itemNum = 0;
};
return t;
}();
o.HouseAdventModel = new y();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./MarryModel": "MarryModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],