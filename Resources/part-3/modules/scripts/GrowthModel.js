GrowthModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "577camIZjhBRoiVlvnYqBY/", "GrowthModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GrowthModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../mgrs/StoryDialogMgr"), c = t("../gui/uicomponents/Alert"), p = t("../net/NetMgr"), h = t("./RoleOtherInfo"), u = t("../mgrs/TimeMgr"), f = t("./ActiveModel"), d = t("./StoreModel"), g = t("./vos/RoleBaseInfo"), m = t("./HomeActiveModel"), y = function() {
function e() {
this.payStates = [ 1, 1 ];
this.tag = -1;
this.curIndex = -1;
}
e.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.GET_GROWUP_DATA, this.growupDataCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_BIG_GROWUP_DATA, this.bigGrowupDataCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_RECEIVE_AWARD, this.receiveAwardCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_RECEIVE_BIG_AWARD, this.receiveAwardCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_PAY_DATA, this.payDataCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_BIG_PAY_DATA, this.payDataCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_PAY_STATE_DATA, this.payStateAwardCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GET_BIGPAY_STATE_DATA, this.payStateAwardCallback.bind(this));
r.MessageCenter.on(a.HttpConst.GFUI_BUY_GIFT, this.onBuyGift.bind(this));
r.MessageCenter.on(a.HttpConst.GFUI_BUY_BIG_GIFT, this.onBuyBigGift.bind(this));
};
e.prototype.onBuyGift = function(t, e) {
if (1 == e.eRet) {
c.default.show(i.getText("7297"));
this.reqGrowUpData();
} else 4 == e.eRet ? c.default.show(i.getText("7353")) : 5 == e.eRet && c.default.show(i.getText("8845"));
};
e.prototype.onBuyBigGift = function(t, e) {
if (1 == e.eRet) {
c.default.show(i.getText("7297"));
this.reqBigGrowUpData();
} else 4 == e.eRet ? c.default.show(i.getText("7353")) : 5 == e.eRet && c.default.show(i.getText("8845"));
};
e.prototype.growupDataCallback = function(t, e) {
if (1 == e.eRet) {
this.payStates[0] = e.hasOwnProperty("paystata") ? e.paystata : 0;
r.MessageCenter.dispatch(s.EvName.GET_GROUP_DATA_EVENT, e);
}
};
e.prototype.bigGrowupDataCallback = function(t, e) {
if (1 == e.eRet) {
this.payStates[1] = e.hasOwnProperty("paystata") ? e.paystata : 0;
r.MessageCenter.dispatch(s.EvName.GET_BIG_GROUP_DATA_EVENT, e);
}
};
e.prototype.receiveAwardCallback = function(t, e) {
if (1 == e.eRet) {
l.default.addShowRewardUI1(e.rewardArray, 0);
r.MessageCenter.dispatch(s.EvName.UPDATE_GROUP_DATA_EVENT, this.tag);
}
};
e.prototype.payDataCallback = function(t, e) {
if (1 == e.eRet) {
var o = e.payData, n = this, r = [ 4299, 7354 ], a = r[this.curIndex], s = (r = [ 4298, 7307 ])[this.curIndex];
c.default.show(i.getText(a), [ {
flag: 0,
name: i.getText("4300")
}, {
flag: 1,
name: i.getText("4301")
} ], function(t) {
0 == t && n.reqRechargeMoney(o);
}, i.getText(s));
}
};
e.prototype.payStateAwardCallback = function(t, e) {
if (1 == e.eRet) {
this.payStates[this.curIndex] = 1;
r.MessageCenter.dispatch(s.EvName.UPDATE_GROWTH_DATA_EVENT, {});
}
};
e.prototype.reqGrowthPayState = function() {
0 == this.curIndex ? p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_PAY_STATE_DATA, {}) : 1 == this.curIndex ? p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_BIGPAY_STATE_DATA, {}) : 2 == this.curIndex && d.StoreModel.reqRefreshGiftState();
};
e.prototype.reqGrowUpData = function() {
p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_GROWUP_DATA, {});
};
e.prototype.reqBigGrowUpData = function() {
p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_BIG_GROWUP_DATA, {});
};
e.prototype.reqPayGrowUp = function() {
p.NetMgr.http.sendReqWithMask(a.HttpConst.GFUI_BUY_GIFT, {
roleId: g.RoleBaseInfo.roleID
});
};
e.prototype.reqPayBigGrowUp = function() {
p.NetMgr.http.sendReqWithMask(a.HttpConst.GFUI_BUY_BIG_GIFT, {
roleId: g.RoleBaseInfo.roleID
});
};
e.prototype.reqGrowReward = function(t) {
this.tag = t;
p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_RECEIVE_AWARD, {
Growid: t
});
};
e.prototype.reqBigGrowReward = function(t) {
this.tag = t;
p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_RECEIVE_BIG_AWARD, {
Growid: t
});
};
e.prototype.reqGrowPayData = function() {
if (0 == this.curIndex) p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_PAY_DATA, {}); else if (1 == this.curIndex) {
if (0 == this.payStates[0]) {
c.default.show(i.getText(7355));
return;
}
p.NetMgr.http.sendReqWithMask(a.HttpConst.GET_BIG_PAY_DATA, {});
}
};
e.prototype.reqRechargeMoney = function(e) {
var o = e.ID;
Promise.resolve().then(function() {
return t("./StoreModel");
}).then(function(t) {
t.StoreModel.buyItem(o, e.nameID, e.getGold, e.money);
});
};
e.prototype.getActiveSortData = function(t) {
var e = n.getTable("active_order"), o = [];
for (var i in e) {
var r = e[i];
this.getActiveState(t, r.number, r.active) && o.push(r);
}
o.sort(function(t, e) {
return t.id - e.id;
});
return o;
};
e.prototype.getActiveState = function(t, e, o) {
if (1001 == e && h.RoleOtherInfo.activeObj[0]) return !0;
if (1002 == e && h.RoleOtherInfo.activeObj[0] <= 0) return !0;
if (1003 == e && (0 != h.RoleOtherInfo.activeObj[1] || 0 == f.ActiveModel.rechargedIsEnd) && 0 != m.HomeActiveModel.activeShowList[0]) return !0;
if (1004 == e && 0 != m.HomeActiveModel.activeShowList[1]) return !0;
if (1005 == e) {
var i = u.TimeMgr.getSTimestamp(), r = 1e3 * n.getConstByID(132);
if (1e3 * n.getConstByID(156) <= i && i <= r) return !0;
} else {
if (1006 == e && 1 == h.RoleOtherInfo.passCardAction) return !1;
if (1009 == e && h.RoleOtherInfo.SevenDaysArr.length > 0) return !0;
if (1010 == e && 0 != h.RoleOtherInfo.giftendtime) return !1;
if (1012 == e && 1 == t.schoolActivityOpen) return !0;
if (1013 == e && 1 == t.schoolArenaOpen) return !0;
if (f.ActiveModel.checkActive(o)) return !0;
}
return !1;
};
return e;
}();
o.GrowthModel = new y();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./HomeActiveModel": "HomeActiveModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],