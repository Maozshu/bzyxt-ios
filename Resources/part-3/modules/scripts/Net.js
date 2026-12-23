Net: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "091d0sm3D9Iy659590gPURw", "Net");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Net = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../utils/EvName"), s = t("../gui/uicomponents/Alert"), l = t("../models/RoleOtherInfo"), c = function() {
function e() {
var e = this;
this.host = "";
this.pRoot = {};
this.pProtolEnum = {};
this.curTime = 0;
this.serverUrl = "";
this.serverPort = "";
this.connectTime = 1;
this.connectType = 0;
this._time = 0;
this.isInit = !1;
this.timeIndex = 0;
this.checkIndex = 0;
this.checked = !1;
this.pemUrl = null;
this.countLogNum = 0;
Promise.resolve().then(function() {
return t("../../proto/proto");
}).then(function(t) {
e.pRoot = t;
});
cc.log("开启");
}
e.prototype.isMQ = function() {
return !1;
};
e.prototype.init = function(t, e, o) {
var n = Number.isNaN(Number(e));
this.host = n ? t + "/" + e + "/ws" : t + ":" + e + "/ws";
cc.log("connect...." + this.host);
this.pemUrl && n ? this.socket = new WebSocket(this.host, null, this.pemUrl) : this.socket = new WebSocket(this.host);
this.socket.binaryType = "arraybuffer";
var s = this;
this.socket.onopen = function() {
cc.log("Network onopen...");
s.isInit = !0;
s.connectTime = 1;
s._time = 0;
s.countLogNum = 0;
s.timeIndex = setInterval(s.update.bind(s), 2e4);
s.sendMsg("Ping", {});
o && o(!0);
};
this.socket.onmessage = function(t) {
var e = t.data;
cc.log("data:::::", JSON.stringify(e), new Date());
var o = new DataView(e), n = 0;
cc.log("bytelen:" + e.byteLength);
for (;n < e.byteLength; ) {
var a = o.getInt32(n, !0);
cc.log("singleLen:" + a);
n += 4;
var c = o.getInt32(n, !0);
n += 4;
var p = i.getItem(c, "protoidmap");
cc.log("pkey:", p);
if ("CloseMatchInterfaceRes" == p) return;
var h = s.pRoot.protocol[p].decode(new Uint8Array(e, n, a - 8));
n += a - 8;
cc.log("msg received>>>> protoID,key:" + c + "," + p + "....data==>>" + JSON.stringify(h), new Date());
if ("KickoffMaintain" == p) {
10487 == (h.ret ? h.ret : h.Ret) && l.RoleOtherInfo.showServerMaintain2();
return;
}
if (s.isCanNeglectProlo(p) && (h.hasOwnProperty("ret") && 0 != h.ret || h.hasOwnProperty("Ret") && 0 != h.Ret)) {
var u = h.hasOwnProperty("ret") ? h.ret : h.Ret;
s.errorFunction(u);
return;
}
r.MessageCenter.dispatch(p, h);
}
};
this.socket.onerror = function(t) {
cc.log("Network onerror..." + t.message);
s.socket.close();
};
this.socket.onclose = function(t) {
cc.log("Network onclose..." + t.reason);
s.timeIndex > 0 && clearInterval(s.timeIndex);
s.isInit = !1;
s.socket = null;
o ? o(!1) : r.MessageCenter.dispatch(a.EvName.NET_WORK_CONNECT_EVENT);
r.MessageCenter.dispatch(a.EvName.NET_WORK_CLOSED);
};
};
e.prototype.connectWebSocket = function(t) {
this.closeWebSocket();
this.init(this.serverUrl, this.serverPort, t);
};
e.prototype.closeWebSocket = function() {
if (this.socket) {
this.socket.close();
if (this.socket) {
this.socket.onerror = null;
this.socket.onclose && (this.socket.onclose = null);
this.socket.onopen = null;
this.socket.onmessage = null;
}
this.timeIndex > 0 && clearInterval(this.timeIndex);
this.checkIndex > 0 && clearTimeout(this.checkIndex);
}
this.socket = null;
this.isInit = !1;
};
e.prototype.handCloseNetWork = function() {
this.closeWebSocket();
};
e.prototype.sendMsg = function(t, e) {
if (this.socket) {
var o, n = i.protoKeyMap[t];
try {
var r = this.pRoot.protocol[t].encode(e).finish(), a = r.length, s = a + 8;
o = new ArrayBuffer(s);
(p = new DataView(o)).setInt32(0, s, !0);
p.setInt32(4, n, !0);
for (var l = new Uint8Array(o, 8), c = 0; c < a; ++c) l[c] = r[c];
} catch (t) {
o = new ArrayBuffer(8);
var p;
(p = new DataView(o)).setInt32(0, 8, !0);
p.setInt32(4, n, !0);
}
this.isInit ? this.socket.readyState == WebSocket.OPEN ? this.socket.send(o) : cc.log("Network WebSocket readState:" + this.socket.readyState) : cc.log("Network is not inited...");
}
};
e.prototype.getMessageEnumValue = function(t) {
return this.pRoot.protocol[t];
};
e.prototype.getErrorEnum = function(t) {
return this.pRoot.protocol.Error[t];
};
e.prototype.errorFunction = function(e) {
if (e == this.getErrorEnum("NotJoinChatSystem") || e == this.getErrorEnum("NotJoinSceneSystem") || e == this.getErrorEnum("NotJoinBattleSystem")) ; else if (e == this.getErrorEnum("ActionPostFailed")) this.removeBattle(); else if (e == this.getErrorEnum("ChatPK_CreatePKRoomFailed")) r.MessageCenter.dispatch(a.EvName.CHATVS_FIGHTING_EVENT, {}); else if (10007 == e || e == this.getErrorEnum("Error_SceneFull") || 10008 == e || 10039 == e || 10052 == e) {
Promise.resolve().then(function() {
return t("../models/SServerFightModel");
}).then(function(t) {
t.SServerFightModel.tipOutServerScene();
});
Promise.resolve().then(function() {
return t("../models/SchoolSquareModel");
}).then(function(t) {
if (t.SchoolSquareModel.intoSchool > 0) {
t.SchoolSquareModel.quitSchoolSquare();
i.getItem(e, "screenmistake") && s.default.show(n.getText(7584));
}
});
} else if (10337 == e || 10338 == e) Promise.resolve().then(function() {
return t("../models/SchoolSquareModel");
}).then(function(t) {
if (t.SchoolSquareModel.intoSchool > 0) {
t.SchoolSquareModel.quitSchoolSquare();
i.getItem(e, "screenmistake") && s.default.show(n.getText(7584));
}
}); else if (e == this.getErrorEnum("OperatorTooFast")) ; else {
10014 == e || 10016 == e ? this.removeBattle() : 10203 == e && r.MessageCenter.dispatch(a.EvName.GEAR_FINISH_EVENT, {});
var o = i.getItem(e, "screenmistake");
if (o) {
if (3035 == o.tips) {
this.handCloseNetWork();
s.default.show(n.getText(o.tips), [ {
flag: 0,
name: n.getText(332)
} ], function() {
Promise.resolve().then(function() {
return t("../mgrs/LoginMgr");
}).then(function(t) {
t.LoginMgr.gotoLogin();
});
}, "", !1);
return;
}
s.default.show(n.getText(o.tips));
}
i.getItem(e, "systemmistake");
}
};
e.prototype.removeBattle = function() {};
e.prototype.setUrlAndPort = function(t, e) {
this.serverUrl = t;
this.serverPort = e;
cc.log("长连接IP地址：" + t + ":" + e);
};
e.prototype.getUrlStr = function() {
return this.serverUrl;
};
e.prototype.getPort = function() {
return this.serverPort;
};
e.prototype.isCanNeglectProlo = function(t) {
return !{
HandleApplyJoinTeamRes: 1,
OpenGearRes: 1
}.hasOwnProperty(t);
};
e.prototype.setChecked = function() {
this.checked = !0;
this.checkIndex ? clearTimeout(this.checkIndex) : cc.warn("Net hasn't received a ping.");
};
e.prototype.checkLink = function() {
clearTimeout(this.checkIndex);
this.checkIndex = 0;
this.checked || r.MessageCenter.dispatch(a.EvName.NET_WORK_RECONNECT_EVENT);
};
e.prototype.update = function() {
cc.log("hear num ");
this.sendMsg("Ping", {});
this.checked = !1;
if (this.checkIndex >= 0) {
clearTimeout(this.checkIndex);
this.checkIndex = 0;
}
this.checkIndex = setTimeout(this.checkLink.bind(this), 3e3);
};
return e;
}();
o.Net = new c();
cc._RF.pop();
}, {
"../../proto/proto": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/LoginMgr": "LoginMgr",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/SServerFightModel": "SServerFightModel",
"../models/SchoolSquareModel": "SchoolSquareModel",
"../utils/EvName": "EvName"
} ],