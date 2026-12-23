WebSocketModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aa2e6x1dQdIurkWjV6grERv", "WebSocketModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WebSocketModel = void 0;
var i = t("../../gameconfigs/LangMgr"), n = t("../../core/events/MessageCenter"), r = t("../../net/HttpConst"), a = t("./WebSocketFactory"), s = t("../../models/CopyFightModel"), l = t("../../net/Net"), c = t("../../utils/EvName"), p = t("../../net/NetMgr"), h = t("../../gui/uicomponents/Alert"), u = function() {
function e() {
this.linkData = {};
this.netWorkType = -1;
this.isConnectServer = !1;
this.cTimeUpdate = 0;
this.teamID = 0;
this.curSocket = "";
}
e.prototype.init = function() {
var e = this;
this.linkData = {};
this.netWorkType = -1;
this.isConnectServer = !1;
this.cTimeUpdate = null;
this.teamID = 0;
n.MessageCenter.on(r.HttpConst.SERVER_CHECK_LOGIN, function(t, e) {
e.eRet;
}, this);
n.MessageCenter.on(r.HttpConst.STC_LINKID, function(t, o) {
e.linkData = o;
e.reqGameServerLogin(o);
}, this);
n.MessageCenter.on(r.HttpConst.STC_LOGINREQ, function(t, o) {
if (0 == o.Ret) {
e.teamID = o.teamId;
a.WebSocketFactory.successConnect(e.teamID > 0);
s.CopyFightModel.setCopyInfoData(o);
}
}, this);
n.MessageCenter.on(r.HttpConst.STC_ERRPR_NOTIFY, function(t, e) {
l.Net.errorFunction(parseInt(e.error));
}, this);
n.MessageCenter.on("Pong", function() {
l.Net.setChecked();
}, this);
var o = this;
n.MessageCenter.on(c.EvName.NET_WORK_CONNECT_EVENT, function() {
if (l.Net.connectTime > 5) h.default.show(i.getText(1501)); else if (a.WebSocketFactory.socketMgr && null == o.cTimeUpdate) {
l.Net.connectTime++;
var t = 1500 * l.Net.connectTime;
o.cTimeUpdate = setTimeout(function() {
clearTimeout(o.cTimeUpdate);
o.cTimeUpdate = null;
a.WebSocketFactory.socketMgr && l.Net.connectWebSocket();
}, t);
}
}, this);
n.MessageCenter.on(c.EvName.NET_WORK_RECONNECT_EVENT, function() {
Promise.resolve().then(function() {
return t("../../mgrs/BattleMgr");
}).then(function(t) {
if ("wulinAssembly" == e.curSocket && t.BattleMgr.inBattle) {
if (l.Net.connectTime > 5) {
a.WebSocketFactory.reconnectFailed(function() {
h.default.show(i.getText(1501));
});
return;
}
if (a.WebSocketFactory.socketMgr && null == o.cTimeUpdate) {
l.Net.connectTime++;
var r = 1500 * l.Net.connectTime;
o.cTimeUpdate = setTimeout(function() {
clearTimeout(o.cTimeUpdate);
o.cTimeUpdate = null;
a.WebSocketFactory.socketMgr && l.Net.connectWebSocket(function(t) {
t || n.MessageCenter.dispatch(c.EvName.NET_WORK_RECONNECT_EVENT);
});
}, r);
}
}
});
}, this);
};
e.prototype.onEnterScene = function() {};
e.prototype.reqGameServerLogin = function(t) {
var e = {
linkID: t.linkID,
loginTime: t.loginTime,
passBackSign: t.passBackSign
};
p.NetMgr.http.sendRequest(r.HttpConst.SERVER_CHECK_LOGIN, e);
};
e.prototype.reqResetGameServerLogin = function(t) {
var e = {
linkID: t.linkID,
loginTime: t.loginTime,
passBackSign: t.passBackSign,
flag: 1
};
p.NetMgr.http.sendRequest(r.HttpConst.SERVER_CHECK_LOGIN, e);
};
e.prototype.openSocketNet = function(t, e) {
void 0 === e && (e = 0);
void 0 === e && (e = 0);
this.curSocket = t;
a.WebSocketFactory.createSocketObject(t, e);
};
e.prototype.destroy = function() {
this.linkData = {};
this.netWorkType = -1;
this.isConnectServer = !1;
this.cTimeUpdate = null;
this.teamID = 0;
};
return e;
}();
o.WebSocketModel = new u();
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BattleMgr": "BattleMgr",
"../../models/CopyFightModel": "CopyFightModel",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"./WebSocketFactory": "WebSocketFactory"
} ],