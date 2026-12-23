SServerFightModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e11665l7YBMDJnWj7rHImYk", "SServerFightModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SServerFightModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../mgrs/LocalStorageMgr"), c = t("../net/NetMgr"), p = t("./vos/RoleBaseInfo"), h = t("./CrossServiceModel"), u = t("./LoginModel"), f = t("../gui/uicomponents/Alert"), d = t("../mgrs/BundleMgr"), g = t("../mgrs/LayerMgr"), m = t("../core/ui/mgrs/PopUpMgr"), y = t("./MultiPlayerModel"), v = t("./CopyTeamModel"), _ = t("./GameStates"), S = t("../mgrs/SaveDataMgr"), M = t("./wSocket/WebSocketFactory"), I = t("./CopyFightModel"), E = t("../mgrs/GSceneMgr"), T = t("../mgrs/UIMgr"), b = t("./ServerListModel"), C = t("./RoleOtherInfo"), A = t("./DriverModel"), k = function() {
function t() {
this.sceneID = 0;
this.mapid = 0;
this.curType = 0;
this.curSeverID = 0;
this.teamServerData = [];
}
t.prototype.init = function() {
var t = this;
this.sceneID = 0;
this.mapid = 0;
this.curSeverID = 0;
this.teamServerData = [];
r.MessageCenter.on(a.HttpConst.GET_ALL_SERVER_COUNT, function(t, e) {
if (1 == e.eRet) {
var o = e.sArr, n = e.serverArr;
d.default.prefabs.load("fuben/choose", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
m.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 1, !0);
i.addComponent("SelectCopyFightChannel").setData(o, n);
});
} else if (5 == e.eRet) {
f.default.show(i.getText(9025));
I.CopyFightModel.setSelectCopyModel(1);
cc.log("Not in match time.");
} else 6 == e.eRet && f.default.show(i.getText(1093));
}, this);
r.MessageCenter.on(a.HttpConst.GET_ALL_SERVER_LIST, function(t, e) {
1 == e.eRet ? r.MessageCenter.dispatch(s.EvName.SELECT_COPY_SERVER_EVENT, e.serverArr) : 7 == e.eRet && cc.log("等级不够奥");
}, this);
r.MessageCenter.on(a.HttpConst.CHANGE_TO_TEAMSERVER, function(e, o) {
if (1 == o.eRet) {
h.CrossServiceModel.crossServerState = 4;
t.setResetData(o);
u.loginModel.reqLoadGameServer();
T.uiMgr.showNetworkUI();
} else f.default.show("服务器忙碌中。。。");
}, this);
r.MessageCenter.on(a.HttpConst.BACK_TO_SELF_SERVER, function(e, o) {
if (1 == o.eRet) {
t.teamServerData = [];
h.CrossServiceModel.crossServerState = 5;
M.WebSocketFactory.closeSocket();
t.setResetData(o);
u.loginModel.BackToLogin();
u.loginModel.reqLoadGameServer();
}
}, this);
};
t.prototype.onEnterCrossServer = function() {
y.MultiPlayerModel.destroy();
v.CopyTeamModel.destroy();
l.LocalStorageMgr.removeItem(p.RoleBaseInfo.roleID + "$#&A");
l.LocalStorageMgr.removeItem(p.RoleBaseInfo.roleID + "$#&T");
_.GameStates.destroy();
S.SaveDataMgr.resetModel();
m.PopUpMgr.cleanup();
l.LocalStorageMgr.setItem("madHeroFlag", 0);
};
t.prototype.setUrlAndPort = function(t) {
var e = t.ip, o = t.loginPort, i = t.port, n = {
index: 0,
svrList: [ e ]
};
b.sListModel.svrUrl = n;
c.NetMgr.http.setUrlAndPort(n, i, c.NetMgr.http.serverID);
c.NetMgr.loginHttp.setUrlAndPort(n, o, c.NetMgr.http.serverID);
};
t.prototype.reqAllServerList = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.GET_ALL_SERVER_LIST, {
mapid: this.mapid,
ser: t,
type: this.curType
});
};
t.prototype.reqAllServerListCount = function(t, e) {
void 0 === e && (e = 1);
this.mapid = t;
this.curType = e;
c.NetMgr.http.sendRequest(a.HttpConst.GET_ALL_SERVER_COUNT, {
mapid: t,
type: e
});
};
t.prototype.reqConnectServers = function(t, e) {
var o = cc.sys.isNative ? 1 : 2;
this.sceneID = e;
c.NetMgr.http.sendRequest(a.HttpConst.CHANGE_TO_TEAMSERVER, {
ser: t,
lineid: e,
channel: o,
inser: this.curSeverID,
type: this.curType
});
};
t.prototype.reqBackSelfServer = function() {
var t = {
acc: p.RoleBaseInfo.userAccount
};
c.NetMgr.http.sendRequest(a.HttpConst.BACK_TO_SELF_SERVER, t);
};
t.prototype.tipOutServerScene = function() {
if (4 == h.CrossServiceModel.crossServerState) {
var t = E.GSceneMgr.getCurSceneID(), e = n.getItem(t, "map");
e && 2 == e.type1 ? f.default.show(i.getText("4407"), [ {
flag: 0,
name: i.getText("332")
} ], function() {
o.SServerFightModel.reqBackSelfServer();
}, "", !1) : o.SServerFightModel.reqBackSelfServer();
}
};
t.prototype.reqLoginCrossServer = function(t) {
var e = {
ip: t[0],
loginPort: t[2],
port: t[1],
newID: t[4],
newAcc: t[5]
};
this.sceneID = t[3];
I.CopyFightModel.copyType = this.getEliteCopyType(t[3]);
h.CrossServiceModel.crossServerState = 4;
this.setResetData(e);
u.loginModel.reqLoadGameServer();
};
t.prototype.getEliteCopyType = function(t) {
var e = 1, o = t.toString().substring(0, 5);
40015 == parseInt(o) ? e = 2 : 40022 == parseInt(o) ? e = 3 : 40037 == parseInt(o) ? e = 4 : 90002 == parseInt(o) && (e = 99);
return e;
};
t.prototype.setResetData = function(t) {
this.saveRoleDriverState(p.RoleBaseInfo.roleID, t.newID);
var e = C.RoleOtherInfo.mountObj, o = !1;
e.hasOwnProperty("e") && (o = A.DriverModel.isVoiceOpen(e.e));
p.RoleBaseInfo.roleID = t.newID;
p.RoleBaseInfo.userAccount = t.newAcc;
e.hasOwnProperty("e") && A.DriverModel.openVoice(e.e, o);
cc.sys.localStorage.setItem("userAccount", t.newAcc.toString());
this.setUrlAndPort(t);
this.onEnterCrossServer();
};
t.prototype.saveRoleDriverState = function(t, e) {
if (cc.sys.localStorage.getItem(t + "mountID")) {
cc.sys.localStorage.setItem(e + "mountID", 1);
cc.sys.localStorage.removeItem(p.RoleBaseInfo.roleID + "mountID");
}
if (cc.sys.localStorage.getItem(t + "$%#quickItem&*@")) {
var o = cc.sys.localStorage.getItem(t + "$%#quickItem&*@");
cc.sys.localStorage.setItem(e + "$%#quickItem&*@", o);
}
};
t.prototype.destroy = function() {
this.sceneID = 0;
this.mapid = 0;
this.curType = 0;
this.teamServerData = [];
};
return t;
}();
o.SServerFightModel = new k();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/SaveDataMgr": "SaveDataMgr",
"../mgrs/UIMgr": "UIMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./CopyFightModel": "CopyFightModel",
"./CopyTeamModel": "CopyTeamModel",
"./CrossServiceModel": "CrossServiceModel",
"./DriverModel": "DriverModel",
"./GameStates": "GameStates",
"./LoginModel": "LoginModel",
"./MultiPlayerModel": "MultiPlayerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./ServerListModel": "ServerListModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory"
} ],