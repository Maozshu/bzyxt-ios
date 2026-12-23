GamblingModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b3ed2pP5AFFNJD0C3fya5jT", "GamblingModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GamblingModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("./RoleOtherInfo"), r = t("../gameconfigs/LangMgr"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../net/NetMgr"), c = t("./vos/RoleBaseInfo"), p = t("./InventoryDB"), h = t("../utils/EvName"), u = t("./StoreModel"), f = function() {
function t() {
this.numType = 0;
this.numbers = 0;
}
t.prototype.init = function() {
this.numType = 0;
this.numbers = 0;
i.MessageCenter.on(s.HttpConst.BEGIN_ROLLDICE, this.onCallBackRollDice, this);
i.MessageCenter.on(s.HttpConst.EXCHANFE_JETTON, this.onExchangeChip, this);
i.MessageCenter.on(s.HttpConst.BEGIN_DRAGON_ROLLDICE, function(t, e) {
0 != e.eRet && (2 != e.eRet ? i.MessageCenter.dispatch(h.EvName.ROLL_DICE_EVENT, e) : a.default.show(r.getText("726")));
}, this);
};
t.prototype.reqExchangeChip = function(t, e) {
l.NetMgr.http.sendRequest(s.HttpConst.EXCHANFE_JETTON, {
roleID: c.RoleBaseInfo.roleID,
changeType: t,
changeNum: e
});
};
t.prototype.reqBeginDice = function(t, e, o) {
var i = {
numType: t,
number: e,
buyType: o
};
this.numType = t;
this.numbers = e;
l.NetMgr.http.sendRequest(s.HttpConst.BEGIN_ROLLDICE, i);
};
t.prototype.reqDragonBeginDice = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.BEGIN_DRAGON_ROLLDICE, t);
};
t.prototype.onCallBackRollDice = function(t, e) {
if (0 != e.eRet) if (2 != e.eRet) if (3 != e.eRet) {
var o = c.RoleBaseInfo.chipNum - this.numbers;
p.InventoryDB.setChips(o);
i.MessageCenter.dispatch(h.EvName.BEGIN_ROLLDICE_EVENT, e);
} else a.default.show(r.getText("1000")); else a.default.show(r.getText("726"));
};
t.prototype.onExchangeChip = function(t, e) {
e.hasOwnProperty("curGold") && p.InventoryDB.setGold(e.curGold);
e.hasOwnProperty("curJetton") && p.InventoryDB.setChips(e.curJetton);
e.hasOwnProperty("chipTimes") && (n.RoleOtherInfo.chipTimes = e.chipTimes);
if (1 == e.eRet) {
e.hasOwnProperty("getPotency") && (c.RoleBaseInfo.potentials += e.getPotency);
e.hasOwnProperty("getCoins") && (c.RoleBaseInfo.coins += e.getCoins);
} else 2 == e.eRet ? u.StoreModel.openChargeList() : 3 == e.eRet && a.default.show(r.getText("762"));
};
return t;
}();
o.GamblingModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InventoryDB": "InventoryDB",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],