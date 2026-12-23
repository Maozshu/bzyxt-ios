MessNet: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b26faDCE/lGu6CJZX9y64LL", "MessNet");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MessNet = void 0;
var i = t("../../scripts/gameconfigs/CFMgr"), s = t("../../scripts/gameconfigs/AppData"), n = t("../../scripts/core/events/MessageCenter"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/mgrs/LoginMgr"), c = t("../../scripts/models/ServerListModel"), p = t("../../scripts/models/vos/RoleBaseInfo"), l = t("../../scripts/net/Net"), h = function() {
function e() {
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
this.cTimeUpdate = null;
}
e.prototype.init = function(e, o) {
var s = this;
Promise.resolve().then(function() {
return t("../../proto/proto");
}).then(function(t) {
s.pRoot = t;
});
Number.isNaN(Number(o)) ? this.host = e + "/" + o + "/ws" : this.host = e + ":" + o + "/ws";
l.Net.pemUrl && Number.isNaN(Number(o)) ? this.socket = new WebSocket(this.host, null, l.Net.pemUrl) : this.socket = new WebSocket(this.host);
cc.log("connect...." + this.host);
this.socket.binaryType = "arraybuffer";
var r = this;
this.socket.onopen = function() {
cc.log("Network onopen...........跑马灯服务器.................");
r.isInit = !0;
r.connectTime = 1;
r._time = 0;
r.timeIndex = setInterval(r.update.bind(r), 2e4);
r.uploadGameChannelReq();
};
this.socket.onmessage = function(t) {
var e = t.data;
cc.log("data:::::跑马灯推送；；；；", JSON.stringify(e), new Date());
for (var o = new DataView(e), s = 0; s < e.byteLength; ) {
var a = o.getInt32(s, !0);
s += 4;
var c = o.getInt32(s, !0);
s += 4;
var p = i.getItem(c, "protoidmap");
cc.log("pkey:", p);
if ("NotifyLinkID" == p) return;
var l = r.pRoot.protocol[p].decode(new Uint8Array(e, s, a - 8));
s += a - 8;
cc.log("msg received>>>> protoID,key:" + c + "," + p + "....data==>>" + JSON.stringify(l), new Date());
if ("ErrorNotify" == p) return;
n.MessageCenter.dispatch(p, l);
}
};
this.socket.onerror = function(t) {
cc.log("Network onerror..." + t.message);
r.socket.close();
};
this.socket.onclose = function(t) {
cc.log("Network onclose..." + t.reason);
r.timeIndex > 0 && clearInterval(r.timeIndex);
r.isInit = !1;
r.socket = null;
r.resetConnect();
};
};
e.prototype.resetConnect = function() {
cc.log("跑马灯服务器重连");
if (!(this.connectTime > 8)) {
this.connectTime++;
var t = 1500 * this.connectTime, e = this;
this.cTimeUpdate = setTimeout(function() {
clearTimeout(e.cTimeUpdate);
e.cTimeUpdate = null;
e.connectWebSocket();
}, t);
}
};
e.prototype.connectWebSocket = function() {
this.closeWebSocket();
this.init(this.serverUrl, this.serverPort);
};
e.prototype.closeWebSocket = function() {
if (this.socket) {
this.socket.close();
if (this.socket) {
this.socket.onerror = null;
this.socket.onclose && (this.socket.onclose = null);
this.socket.onopen = null;
this.socket.onmessage = null;
this.socket = null;
this.isInit = !1;
}
this.timeIndex > 0 && clearInterval(this.timeIndex);
}
};
e.prototype.uploadGameChannelReq = function() {
var t = "3";
a.LoginMgr.checkMiniGame() ? t = "6" : "meple1402" == s.platfStr || "meple1401" == s.platfStr ? t = "8" : cc.sys.isNative ? "tw" == s.lang ? t = "4" : cc.sys.isNative && cc.sys.os == cc.sys.OS_IOS ? t = "2" : cc.sys.isNative && 0 != s.platformID ? t = "1" : cc.sys.isNative && 0 == s.platformID && 1 == c.sListModel.channel && (t = "1") : t = "0";
var e = r.NetMgr.http.serverID.toString(), o = p.RoleBaseInfo.userAccount.indexOf(e + "_") > -1 ? p.RoleBaseInfo.userAccount : e + "_" + p.RoleBaseInfo.userAccount;
this.sendMsg("UploadGameChannelReq", {
ServerType: t,
ServerId: e,
GameChannel: s.platfStr.toString(),
Account: o
});
};
e.prototype.sendMsg = function(t, e) {
if (this.socket) {
var o, s = i.protoKeyMap[t];
try {
var n = this.pRoot.protocol[t].encode(e).finish(), r = n.length, a = r + 8;
o = new ArrayBuffer(a);
(l = new DataView(o)).setInt32(0, a, !0);
l.setInt32(4, s, !0);
for (var c = new Uint8Array(o, 8), p = 0; p < r; ++p) c[p] = n[p];
} catch (t) {
o = new ArrayBuffer(8);
var l;
(l = new DataView(o)).setInt32(0, 8, !0);
l.setInt32(4, s, !0);
}
this.isInit ? this.socket.readyState == WebSocket.OPEN ? this.socket.send(o) : cc.log("Network WebSocket readState:" + this.socket.readyState) : cc.log("Network is not inited...");
}
};
e.prototype.setUrlAndPort = function(t, e) {
this.serverUrl = t;
this.serverPort = e;
this.connectWebSocket();
};
e.prototype.getUrlStr = function() {
return this.serverUrl;
};
e.prototype.update = function() {
this.sendMsg("Ping", {});
};
return e;
}();
o.MessNet = new h();
cc._RF.pop();
}, {
"../../proto/proto": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/AppData": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/mgrs/LoginMgr": void 0,
"../../scripts/models/ServerListModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0
} ],