NetworkModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "46ee8B92XtNAaXmzMdUtMmt", "NetworkModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NetworkModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../net/NetMgr"), a = t("../utils/EvName"), s = t("./AchieveModel"), l = t("./vos/RoleBaseInfo"), c = function() {
function t() {}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_GMGIVE_ITEM_LIST, this.sendOnlineList, this);
i.MessageCenter.on(n.HttpConst.GET_GMGIVE_ITEM, function(t, e) {
if (1 == e.eRet) {
i.MessageCenter.dispatch(a.EvName.GM_GET_REWARD, e);
if (e.titleID && e.titleID > 0) {
var o = e.titleID, n = e.expireTime, r = {};
r[o] = n;
s.AchieveModel.setAchieveData(r);
}
}
});
};
t.prototype.reqGetOnlineList = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_GMGIVE_ITEM_LIST, {
roleID: l.RoleBaseInfo.roleID
}, function() {}.bind(this));
};
t.prototype.sendOnlineList = function(t, e) {
i.MessageCenter.dispatch(a.EvName.GET_GMGIVE_ITEM_LIST, e);
};
t.prototype.reqGMGetReward = function(t) {
var e = {
indexID: t
};
r.NetMgr.http.sendRequest(n.HttpConst.GET_GMGIVE_ITEM, e);
};
return t;
}();
o.NetworkModel = new c();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./AchieveModel": "AchieveModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],