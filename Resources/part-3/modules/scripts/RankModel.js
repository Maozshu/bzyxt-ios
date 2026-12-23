RankModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7c48f6MhMZGkp/cq/XmyXKe", "RankModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RankModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../gui/uicomponents/Alert"), s = t("../utils/EvName"), l = t("../net/NetMgr"), c = t("./vos/RoleBaseInfo"), p = t("../mgrs/LayerMgr"), h = t("../mgrs/BundleMgr"), u = t("../core/ui/mgrs/PopUpMgr"), f = t("./RoleOtherInfo"), d = function() {
function t() {
this.checkType = 0;
this.cdTime = 0;
this.currentObj = {};
}
t.prototype.init = function() {
this.checkType = 0;
this.cdTime = 0;
n.MessageCenter.on(r.HttpConst.USER_RANKLIST, this.onSuccessRankList, this);
n.MessageCenter.on(r.HttpConst.USER_LOOKOTHER, this.onSuccessLook, this);
n.MessageCenter.on(r.HttpConst.USER_PVP_OVER, this.onUserPvpOver, this);
n.MessageCenter.on(r.HttpConst.CHANGEPLACE, function(t, e) {
if (1 == e.eRet) {
n.MessageCenter.dispatch(s.EvName.UPDATERANK, 1);
a.default.show(i.getText(1121));
} else 2 == e.eRet ? a.default.show(i.getText(1119)) : 4 == e.eRet && a.default.show(i.getText(1120));
}, this);
};
t.prototype.reqRankList = function() {
l.NetMgr.http.sendRequest(r.HttpConst.USER_RANKLIST, {
roleID: c.RoleBaseInfo.roleID
}, null);
};
t.prototype.reqRankLook = function(t, e) {
this.checkType = e;
l.NetMgr.http.sendRequest(r.HttpConst.USER_LOOKOTHER, {
otherID: t
});
};
t.prototype.reqChangeRank = function(t) {
var e = {
rankNum: t
};
l.NetMgr.http.sendRequest(r.HttpConst.CHANGEPLACE, e, null, !1);
};
t.prototype.onSuccessRankList = function(t, e) {
if (1 == e.eRet) {
this.cdTime = e.CDTime;
n.MessageCenter.dispatch(s.EvName.USER_RANKLIST, e);
}
};
t.prototype.onSuccessLook = function(t, e) {
var o = this;
1 == e.eRet && h.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
u.PopUpMgr.addPopUp(n, p.LayerMgr.popUpLayer, 1, !0);
n.addComponent("RankRoleInfo").showRoleInfo(e, o.checkType, o.cdTime);
});
};
t.prototype.onUserPvpOver = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("CDTime") && (this.cdTime = e.CDTime);
f.RoleOtherInfo.setAllHpAndMp(e);
n.MessageCenter.dispatch(s.EvName.UPDATERANK_PK_CDTIME, e);
} else a.default.show(i.getText("933"));
};
t.prototype.destroy = function() {};
return t;
}();
o.RankModel = new d();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],