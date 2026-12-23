GameSaveModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f744Z+IhNGl76W0HlFiEOM", "GameSaveModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GameSaveModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../net/NetMgr"), s = t("./vos/RoleBaseInfo"), l = t("../mgrs/LocalStorageMgr"), c = t("../gui/uicomponents/Alert"), p = t("../utils/EvName"), h = t("../mgrs/BundleMgr"), u = t("../core/ui/mgrs/PopUpMgr"), f = t("../mgrs/LayerMgr"), d = t("./InventoryModel"), g = t("../mgrs/StoryDialogMgr"), m = t("./RoleOtherInfo"), y = t("./StoreModel"), v = t("../mgrs/LoginMgr"), _ = function() {
function t() {}
t.prototype.init = function() {
var t = this;
n.MessageCenter.on(r.HttpConst.OPEN_BOX_REWARD, function(e, o) {
t.onBoxSelfEvent(o);
}, this);
n.MessageCenter.on(r.HttpConst.SAVE_GAMETIME, function(e, o) {
t.onSaveTimeEvent(o);
}, this);
n.MessageCenter.on(r.HttpConst.ANNOUNCEMENT_ID, function() {
cc.log("dd");
}, this);
n.MessageCenter.on(r.HttpConst.SCROLLSCREEN, function(t, e) {
e.data && "" != e.data && n.MessageCenter.dispatch(p.EvName.CHATSCROLL_EVENT, e.data);
}, this);
n.MessageCenter.on(r.HttpConst.KILL_SELF, function(e, o) {
t.onKillOneSelfEvent(e, o);
}, this);
n.MessageCenter.on(r.HttpConst.SECRET_ORDER_AWARD, function(e, o) {
t.onrSecretCdkEvent(e, o);
}, this);
};
t.prototype.reqGameSaveTime = function() {
a.NetMgr.http.sendRequest(r.HttpConst.SAVE_GAMETIME, {});
};
t.prototype.reqOpenBoxReward = function() {
a.NetMgr.http.sendRequest(r.HttpConst.OPEN_BOX_REWARD, {
roleID: s.RoleBaseInfo.roleID
}, function() {
console.log("error");
});
};
t.prototype.sendKilloneselfMsg = function() {
var t = i.getText(1068), e = "", o = [];
s.RoleBaseInfo.isvip || 1 != s.RoleBaseInfo.teleport || o.push(1072);
if (o.length > 1) for (var n = 0; n < o.length; n++) e = e + "\n             " + (n + 1).toString() + "." + i.getText(o[n]); else 1 == o.length && (e = e + "\n             " + i.getText(o[0]));
var l;
l = o.length > 0 ? t.replace(/\[1\]/, e) + "\n" + i.getText(1069) : i.getText(1069);
h.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, f.LayerMgr.popUpLayer);
o.addComponent("PromptUI").setData(l, !0, null, function() {
m.RoleOtherInfo.isUntie ? c.default.show(i.getText(6372)) : a.NetMgr.http.sendRequest(r.HttpConst.KILL_SELF, {
roleID: s.RoleBaseInfo.roleID
}, function() {
console.log("error");
});
});
});
};
t.prototype.onBoxSelfEvent = function(t) {
if (1 == t.eRet) {
l.LocalStorageMgr.removeItem("Legacy" + s.RoleBaseInfo.roleID);
for (var e = {}, o = {}, r = 0; r < t.itemObj.length; r++) {
var a = t.itemObj[r];
d.InventoryModel.updateEq(a[0], a[1]);
o[a[0]] = a[1];
}
s.RoleBaseInfo.setItem(4001, t.moneyreward);
s.RoleBaseInfo.setItem(4003, t.potentialreward);
e[4001] = t.moneyreward;
e[4003] = t.potentialreward;
0 == t.itemObj.length && 0 == t.potentialreward && 0 == t.moneyreward ? c.default.show(i.getText("26023")) : g.default.addShowRewardUI1(e, 0, o);
} else c.default.show(i.getText("26023"));
n.MessageCenter.dispatch(p.EvName.OPEN_BOX_REWARD, t);
};
t.prototype.onSaveTimeEvent = function(t) {
if (2 == t.eRet) {
t.endMonthCardTime > 0 && (s.RoleBaseInfo.endMonthCardTime = t.endMonthCardTime);
y.StoreModel.receiveProduct(t.curGold, t);
t.hasOwnProperty("curYuanbao") && y.StoreModel.receiveYuanBao(t.curYuanbao);
y.StoreModel.updateFirstState();
n.MessageCenter.dispatch(p.EvName.REFRESH_YUANBAO_EVENT);
n.MessageCenter.dispatch(p.EvName.REFRESH_CHARGE_SHOP_GOLD);
v.LoginMgr.afterPay();
}
t.hasOwnProperty("flag") && 1 == t.flag && (m.RoleOtherInfo.rechargeLimitArr[1] = 2);
};
t.prototype.onrSecretCdkEvent = function(t, e) {
if (1 == e.eRet) {
for (var o in e.awardData) s.RoleBaseInfo.setItem(parseInt(o), parseInt(e.awardData[o]));
g.default.addShowRewardUI1(e.awardData, 0);
} else {
var n = "540";
3 == e.eRet ? n = "601" : 4 == e.eRet && (n = "600");
c.default.show(i.getText(n));
}
};
t.prototype.onKillOneSelfEvent = function(t, e) {
n.MessageCenter.dispatch(p.EvName.KILL_SELF, e);
l.LocalStorageMgr.setItem("suicided" + s.RoleBaseInfo.roleID, JSON.stringify(1));
};
t.prototype.leaveTwonUI = function() {
h.default.prefabs.load("suicideUI/farewell", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, f.LayerMgr.popUpLayer);
});
};
t.prototype.reqScrollChat = function() {};
return t;
}();
o.GameSaveModel = new _();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InventoryModel": "InventoryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],