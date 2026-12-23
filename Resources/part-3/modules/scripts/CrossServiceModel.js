CrossServiceModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "84685rf4axEc4TFfgTPlGj6", "CrossServiceModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CrossServiceModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/AppData"), r = t("../net/NetMgr"), a = t("../net/HttpConst"), s = t("./vos/RoleBaseInfo"), l = t("../net/Net"), c = t("../gui/uicomponents/Alert"), p = t("../mgrs/GSceneMgr"), h = t("./CopyFightModel"), u = t("./wSocket/WebSocketModel"), f = t("./MultiPlayerModel"), d = t("../core/events/MessageCenter"), g = t("./LoginModel"), m = t("../mgrs/LocalStorageMgr"), y = t("./ServerListModel"), v = t("./SServerFightModel"), _ = t("../utils/EvName"), S = t("./RoleOtherInfo"), M = t("./DriverModel"), I = t("./wSocket/WebSocketFactory"), E = t("./HangUpModel"), T = function() {
function e() {
this.isSNewVer = !0;
this.crossServerState = 0;
this.serverData = [];
this.oldUID = 0;
this.oldAccount = "";
this.loginReqTeamState = !1;
this.selectState = 0;
this.isHaveChatMain = !1;
}
e.prototype.init = function() {
this.isSNewVer = !0;
this.crossServerState = 0;
this.serverData = [];
this.oldData = null;
this.crossData = null;
this.oldUID = 0;
this.oldAccount = "";
this.loginReqTeamState = !1;
this.selectState = 0;
this.isHaveChatMain = !1;
d.MessageCenter.on(a.HttpConst.CHANGE_SERVER, this.showChangeServerData, this);
d.MessageCenter.on(a.HttpConst.CHANGE_WORLD_SERVER, this.onChangeWorldServer, this);
d.MessageCenter.on(a.HttpConst.CHECK_EQUIP_TO_TEAM, this.showCheckEquipToTeam, this);
};
e.prototype.needLocalUrlAndPort = function(t) {
if (I.WebSocketFactory.isCrossChat()) {
this.restoreLocalServer();
t && t();
this.setCrossServer();
} else t && t();
};
e.prototype.onChangeWorldServer = function(t, e) {
if (1 == e.eRet) {
this.oldUID = s.RoleBaseInfo.roleID;
this.oldAccount = s.RoleBaseInfo.userAccount;
var o = {};
o.userName = s.RoleBaseInfo.userName;
o.serverUrl = l.Net.getUrlStr();
o.serverPort = l.Net.getPort();
o.oldHttpIpListObj = r.NetMgr.http.getIpListObj();
o.oldHttpPort = r.NetMgr.http.getPort();
o.oldUrlAll = e.sendurl;
E.HangUpModel.saveCrossData(e.hookData);
this.oldData = o;
this.crossData = e;
this.setCrossServer();
I.WebSocketFactory.closeSocket();
u.WebSocketModel.openSocketNet("CrossChat");
}
};
e.prototype.setCrossServer = function() {
var t = new RegExp("[0-9]+.[0-9]+.[0-9]+.[0-9]+"), e = this.crossData.chatServerIP, o = (t.test(e) ? "ws" : "wss") + "://";
s.RoleBaseInfo.userName = this.crossData.roleName;
s.RoleBaseInfo.roleID = this.crossData.newID;
s.RoleBaseInfo.userAccount = this.crossData.newAcc;
var i = this.crossData.ip, n = this.crossData.gport, a = {
index: 0,
svrList: [ i ]
};
r.NetMgr.http.setUrlAndPort(a, n, r.NetMgr.http.serverID);
l.Net.setUrlAndPort(o + e, this.crossData.chatServerPort);
f.MultiPlayerModel.crossFightValue = this.crossData.power;
};
e.prototype.restoreLocalServer = function() {
s.RoleBaseInfo.roleID = this.oldUID;
s.RoleBaseInfo.userAccount = this.oldAccount;
s.RoleBaseInfo.userName = this.oldData.userName;
r.NetMgr.http.setUrlAndPort(this.oldData.oldHttpIpListObj, this.oldData.oldHttpPort, r.NetMgr.http.serverID);
l.Net.setUrlAndPort(this.oldData.serverUrl, this.oldData.serverPort);
};
e.prototype.showChangeServerData = function(t, e) {
if (1 == e.eRet) {
this.crossServerState = 0 == this.selectState ? 1 : 3;
this.oldUID = s.RoleBaseInfo.roleID;
this.oldAccount = s.RoleBaseInfo.userAccount;
var o = S.RoleOtherInfo.mountObj, n = !1;
o.hasOwnProperty("e") && (n = M.DriverModel.isVoiceOpen(o.e));
s.RoleBaseInfo.roleID = e.newID;
s.RoleBaseInfo.userAccount = e.newAcc;
var r = e.newAcc;
cc.sys.localStorage.setItem("userAccount", r.toString());
o.hasOwnProperty("e") && M.DriverModel.openVoice(o.e, n);
this.setUrlAndPort(e);
this.onEnterCrossServer();
g.loginModel.reqLoadGameServer();
} else 4 == e.eRet ? c.default.show(i.getText(3530)) : 5 == e.eRet ? c.default.show(i.getText(3529)) : 6 == e.eRet && c.default.show(i.getText(3612));
};
e.prototype.showCheckEquipToTeam = function(t, e) {
1 == e.eRet ? u.WebSocketModel.openSocketNet("team") : 2 == e.eRet ? c.default.show(i.getText(4259)) : cc.log("error enter");
};
e.prototype.reqCrossService = function(t) {
this.selectState = t;
var e;
e = cc.sys.isNative ? 0 == n.platformID ? 1 : 2 : 3;
r.NetMgr.http.sendRequest(a.HttpConst.CHANGE_SERVER, {
roleID: s.RoleBaseInfo.roleID,
channel: e,
serid: this.serverData[0]
});
};
e.prototype.reqChangeWorldServer = function() {
r.NetMgr.http.sendRequest(a.HttpConst.CHANGE_WORLD_SERVER, {
serid: this.serverData[0]
});
};
e.prototype.onEnterCrossServer = function() {
if (cc.sys.localStorage.getItem(s.RoleBaseInfo.roleID + "$#&A")) {
cc.sys.localStorage.removeItem(s.RoleBaseInfo.roleID + "$#&A");
cc.sys.localStorage.removeItem(s.RoleBaseInfo.roleID + "$#&T");
}
Promise.resolve().then(function() {
return t("./GameStates");
}).then(function(t) {
t.GameStates.destroy();
});
f.MultiPlayerModel.destroy();
cc.sys.localStorage.removeItem(s.RoleBaseInfo.roleID + "$#&A");
cc.sys.localStorage.removeItem(s.RoleBaseInfo.roleID + "$#&T");
Promise.resolve().then(function() {
return t("../mgrs/SaveDataMgr");
}).then(function(t) {
t.SaveDataMgr.resetModel();
});
m.LocalStorageMgr.setItem("madHeroFlag", 0);
};
e.prototype.setUrlAndPort = function(t) {
var e = t.ip, o = t.lPort, i = t.gport, n = {
index: 0,
svrList: [ e ]
};
y.sListModel.svrUrl = n;
r.NetMgr.http.setUrlAndPort(n, i, r.NetMgr.http.serverID);
r.NetMgr.loginHttp.setUrlAndPort(n, o, r.NetMgr.http.serverID);
};
e.prototype.exitCrossServerFight = function() {
l.Net.sendMsg(a.HttpConst.CTS_LEAVE_MAP, {
roleId: s.RoleBaseInfo.roleID
});
this.backOneselfServer();
};
e.prototype.backOneselfServer = function() {
Promise.resolve().then(function() {
return t("./wSocket/WebSocketFactory");
}).then(function(t) {
t.WebSocketFactory.closeSocket();
});
s.RoleBaseInfo.roleID = this.oldUID;
s.RoleBaseInfo.uid = this.oldUID;
s.RoleBaseInfo.userAccount = this.oldAccount;
cc.sys.localStorage.setItem("userAccount", s.RoleBaseInfo.userAccount.toString());
f.MultiPlayerModel.destroy();
this.resetServerUrl();
this.onEnterCrossServer();
this.crossServerState = 2;
g.loginModel.BackToLogin();
g.loginModel.reqLoadGameServer();
};
e.prototype.saveServerUrl = function(t) {
this.crossServerState = 0;
this.serverData = t;
};
e.prototype.resetServerUrl = function() {
var t = this.serverData, e = [ t[1] ];
y.sListModel.svrCfg && (e = y.sListModel.svrCfg[t[0]]);
var o = {
index: 0,
svrList: e
};
y.sListModel.svrUrl = o;
r.NetMgr.http.setUrlAndPort(o, t[3], t[0]);
r.NetMgr.loginHttp.setUrlAndPort(o, t[2], t[0]);
};
e.prototype.isEnterCrossServer = function(t) {
void 0 === t && (t = !0);
if (this.crossServerState > 0) {
t && c.default.popLayer(i.getText(3582), function() {
99 == h.CopyFightModel.copyType && p.GSceneMgr.getCurSceneID() != h.CopyFightModel.getCurCopySceneId() && v.SServerFightModel.reqBackSelfServer();
});
return !0;
}
return !1;
};
e.prototype.destroy = function() {
this.crossServerState = 0;
this.loginReqTeamState = !1;
};
e.prototype.checkLoginEnterState = function() {
var t, e;
if (0 == this.crossServerState) return !0;
switch (this.crossServerState) {
case 1:
null === (t = p.GSceneMgr.go2Scene(44001, cc.v3(520, 40))) || void 0 === t || t.then(function() {
u.WebSocketModel.openSocketNet("crossServer");
});
break;

case 2:
this.destroy();
null === (e = p.GSceneMgr.go2Scene(1090, cc.v3(520, 40))) || void 0 === e || e.then(function() {
d.MessageCenter.dispatch(_.EvName.MAIN_MENU_CHECK);
g.loginModel.onHookScene();
});
break;

case 3:
p.GSceneMgr.go2Scene(44001, cc.v3(520, 40));
break;

case 4:
this.loginReqTeamState = !0;
var o = "crossSTeam";
99 == h.CopyFightModel.copyType && (o = "wulinAssembly");
u.WebSocketModel.openSocketNet(o);
break;

case 5:
f.MultiPlayerModel.exitCopyScene();
}
return !1;
};
e.prototype.setCrossServerClose = function(t) {
var e = !1, o = this.isSNewVer, i = this.crossServerState;
switch (t) {
case 0:
if (o && 0 == i) {
this.loginReqTeamState = !0;
u.WebSocketModel.openSocketNet("team", 3);
}
break;

case 1:
1 == i || 2 == i || 3 == i || 5 == i ? cc.log("stateValue") : 4 == i ? this.loginReqTeamState = !0 : e = !0;
break;

case 2:
if (1 == i || 3 == i) {
this.exitCrossServerFight();
e = !0;
}
}
return e;
};
e.prototype.checkCrossServer = function(t) {
void 0 === t && (t = !0);
var e = (v.SServerFightModel.teamServerData && v.SServerFightModel.teamServerData.length > 0 || this.crossServerState > 0) && h.CopyFightModel.getAllCopyTypeState();
if (e) {
var o = h.CopyFightModel.getCurCopySceneId();
t && o != p.GSceneMgr.getCurSceneID() && v.SServerFightModel.reqBackSelfServer();
}
return e;
};
e.prototype.reqEnterCopyFight = function() {
r.NetMgr.http.sendRequest(a.HttpConst.CHECK_EQUIP_TO_TEAM, {});
};
return e;
}();
o.CrossServiceModel = new T();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/SaveDataMgr": "SaveDataMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./CopyFightModel": "CopyFightModel",
"./DriverModel": "DriverModel",
"./GameStates": "GameStates",
"./HangUpModel": "HangUpModel",
"./LoginModel": "LoginModel",
"./MultiPlayerModel": "MultiPlayerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SServerFightModel": "SServerFightModel",
"./ServerListModel": "ServerListModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],