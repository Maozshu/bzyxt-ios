HttpClient: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f8f9NriZRPp79c9rMdMlUL", "HttpClient");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HttpClient = void 0;
var r = t("../core/libs/lz-string"), a = t("../gameconfigs/CFMgr"), s = t("../gameconfigs/LangMgr"), l = t("../gameconfigs/AppData"), c = t("../utils/CryptoMgr"), p = t("../core/ui/mgrs/PopUpMgr"), h = t("../mgrs/UIMgr"), u = t("../gui/uicomponents/Alert"), f = t("../core/events/MessageCenter"), d = t("../utils/EvName"), g = t("../mgrs/LayerMgr"), m = t("../models/CrossServiceModel"), y = t("../models/SServerFightModel"), v = t("../models/RoleOtherInfo"), _ = function() {
function e() {
this.serverID = 0;
this.svlistStr = null;
this.port = 0;
this._cache = [];
this.ckey = a.getKey(4, 7, 5, 2);
this.civ = "33daee8409834c00";
this._isRequesting = !1;
this._curCacheData = null;
this.ipListObj = null;
}
e.prototype.getIpListObj = function() {
return this.ipListObj;
};
e.prototype.getPort = function() {
return this.port;
};
e.prototype.setUrlAndPort = function(t, e, o) {
this.ipListObj = t;
this.port = e;
this.serverID = o;
};
e.prototype.getServerUrl = function() {
return this.getSelectedHttpUrl() + ":" + this.port + "/";
};
e.prototype.getSelectedHttpUrl = function() {
var t = this.ipListObj.svrList;
if (t && t.length > 0) {
var e = new RegExp("http"), o = t[this.ipListObj.index];
e.test(o) || (o = "http://" + o);
return o;
}
return null;
};
e.prototype.nextHttpUrl = function() {
return i(this, void 0, void 0, function() {
var e;
return n(this, function(o) {
switch (o.label) {
case 0:
++this.ipListObj.index;
e = this.ipListObj.svrList;
if (!(this.ipListObj.index >= e.length)) return [ 3, 2 ];
this.ipListObj.index = 0;
return [ 4, Promise.resolve().then(function() {
return t("../models/ServerListModel");
}) ];

case 1:
o.sent().sListModel.refreshServerList();
o.label = 2;

case 2:
return [ 2 ];
}
});
});
};
e.prototype.setSvListStr = function(t) {
this.svlistStr = t;
};
e.prototype.sendRequest = function(t, e, o, i, n, r) {
void 0 === e && (e = {});
void 0 === o && (o = null);
void 0 === i && (i = !0);
void 0 === n && (n = !1);
void 0 === r && (r = !0);
if (!(this._cache.length > 6)) {
this._cache.push([ t, e, o, i, n, r ]);
this.post();
}
};
e.prototype.sendReqWithMask = function(t, e, o) {
void 0 === e && (e = {});
void 0 === o && (o = null);
this.sendRequest(t, e, o, !0, !1, !1);
};
e.prototype.post = function() {
if (!this._isRequesting && 0 != this._cache.length) {
var e = this, o = this._cache.shift();
cc.log(JSON.stringify(o[1]));
this._curCacheData = o;
var i = o[0], n = i.split("."), a = this.getServerUrl() + n[1];
cc.log(a);
var g = this.getPostData(o), _ = new XMLHttpRequest();
_.open("POST", a);
_.timeout = 1e4;
_.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
_.send(encodeURI(g));
this._isRequesting = !0;
"User.TellAction" == i && (this._isRequesting = !1);
if (1 == o[3]) {
var S = o[5];
h.uiMgr.showNetworkUI(S);
}
var M = !1;
_.onreadystatechange = function() {
if (4 == _.readyState && _.status >= 200 && _.status <= 207) {
e._isRequesting = !1;
!0 === e._curCacheData[3] && h.uiMgr.hideNetworkUI();
var n = _.responseText, a = JSON.parse(n);
if (a.errorCode && 1 == a.errorCode) {
u.default.show(s.getText(792), [ {
flag: 0,
name: s.getText(634)
} ], function() {
cc.game.end();
});
return;
}
a.MsgData = decodeURI(a.MsgData);
var g = c.decrypt(a.MsgData, e.ckey, e.civ, 1);
g = r.decompressFromBase64(g);
cc.log("return>>>>>>>>>>>>>>" + g);
g = JSON.parse(g);
if (cc.sys.isNative && g.clientVersion && null != g.clientVersion && g.clientVersion > l.version) {
u.default.show(s.getText(792), [ {
flag: 0,
name: s.getText(634)
} ], function() {
cc.game.end();
});
return;
}
if (g.msgProcessIng) {
e.nextPost();
return;
}
if (g.doubleLogin) {
u.default.show(s.getText(774), [ {
flag: 0,
name: s.getText(332)
} ], function() {
Promise.resolve().then(function() {
return t("../mgrs/LoginMgr");
}).then(function(t) {
t.LoginMgr.doubleLoginResetFunc();
});
}, "", !1);
e.nextPost();
return;
}
if (g.lock && 1 == g.lock) {
u.default.show(s.getText(790), [ {
flag: 0,
name: s.getText(332)
} ], function() {
Promise.resolve().then(function() {
return t("../mgrs/LoginMgr");
}).then(function(t) {
t.LoginMgr.relogin();
});
}, "", !1);
e.nextPost();
return;
}
if (g.serverMaintain) {
Promise.resolve().then(function() {
return t("../models/RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.showServerMaintain();
});
return;
}
if (m.CrossServiceModel.checkCrossServer(!1) && g.onhooking) {
y.SServerFightModel.reqBackSelfServer();
return;
}
if (g.onhooking) {
u.default.show(s.getText("1609"));
return;
}
if (g.closeHome) {
u.default.show(s.getText(3323));
e.nextPost();
return;
}
if (g.wallow) {
2 == g.wallow ? u.default.show(s.getText(4429), [ {
flag: 0,
name: s.getText(634)
} ], function() {
Promise.resolve().then(function() {
return t("../mgrs/LoginMgr");
}).then(function(t) {
t.LoginMgr.relogin();
});
}, "", !1) : u.default.show(s.getText(4375));
return;
}
if (g.hasOwnProperty("seasonEnd")) {
p.PopUpMgr.cleanup();
u.default.show(s.getText(6013047), [ {
flag: 0,
name: s.getText("6013048")
} ], function(e) {
0 == e && Promise.resolve().then(function() {
return t("../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.leaveNet();
});
}, "", !1);
e.nextPost();
return;
}
g.hasOwnProperty("achievement") && g.achievement && f.MessageCenter.dispatch("achievement", g.achievement);
g.hasOwnProperty("torchTs") && g.torchTs && v.RoleOtherInfo.setActivityData(81, g.torchTs);
g.hasOwnProperty("brewTs") && g.brewTs && v.RoleOtherInfo.setActivityData(83, g.brewTs);
g.hasOwnProperty("mysterywishRed") && g.mysterywishRed && v.RoleOtherInfo.setActivityData(84, g.mysterywishRed);
if (g.p) {
var S = g.p;
if (g[S].note) for (var I in g[S].note) f.MessageCenter.dispatch(I, g[S].note[I]);
g[S].autoObj && f.MessageCenter.dispatch("autoObj", g[S].autoObj);
var E = !0, T = g[S];
for (var I in T) if (T[I]) {
E = !1;
break;
}
f.MessageCenter.dispatch(S, E ? g : g[S]);
} else {
null == g.protocol ? g.protocol = i : i = g.protocol;
f.MessageCenter.dispatch(i, g);
}
g.titleArr && g.titleArr.length && f.MessageCenter.dispatch(d.EvName.GET_TITLE_EVENT, g.titleArr);
if (g.hasOwnProperty("packetRed") && g.packetRed) {
g.packetRed.hasOwnProperty("packetRedState") && f.MessageCenter.dispatch(d.EvName.RED_PACKET_STATE, g.packetRed.packetRedState);
g.packetRed.hasOwnProperty("packetActivityAward") && (v.RoleOtherInfo.havePacketReward = g.packetRed.packetActivityAward);
}
if (g.hasOwnProperty("fRed") && 1 == g.fRed) {
v.RoleOtherInfo.isFriendChatRed = !0;
f.MessageCenter.dispatch(d.EvName.SET_FRIEND_CHAT_RED);
}
g.hasOwnProperty("delTitleId") && g.delTitleId && f.MessageCenter.dispatch("delTitleId", parseInt(g.delTitleId));
g.hasOwnProperty("zRed") && f.MessageCenter.dispatch(d.EvName.UPDATE_ANNI_RED, g.zRed);
e.nextPost();
} else if (4 == _.readyState && 0 == _.status && !M) {
e._isRequesting = !1;
_.onerror = null;
_.ontimeout = null;
e.networkProblem(o[2]);
M = !0;
}
};
_.onerror = function() {
if (!M) {
e._isRequesting = !1;
_.onreadystatechange = null;
_.ontimeout = null;
e.networkProblem(o[2]);
M = !0;
}
};
_.ontimeout = function() {
e._isRequesting = !1;
_.onerror = null;
_.onreadystatechange = null;
e.networkProblem(o[2]);
};
}
};
e.prototype.getPostData = function(t) {
return t;
};
e.prototype.nextPost = function() {
this.post();
};
e.prototype.networkProblem = function(t) {
var e = this;
null != t && t();
this.nextHttpUrl();
if (1 == this._curCacheData[3]) {
h.uiMgr.hideNetworkUI();
var o = h.uiMgr.connectionFailedUI, i = o.getComponent("NetFail");
i.setClosable(!this._curCacheData[4]);
i.callback = function(t) {
p.PopUpMgr.removePopUp(h.uiMgr.connectionFailedUI, !1);
1 == t && e._cache.unshift(e._curCacheData);
e.nextPost();
};
p.PopUpMgr.addPopUp(o, g.LayerMgr.topLayer);
} else this.nextPost();
};
e.prototype.sendPHPHttpMsg = function(t, e, o, i, n) {
void 0 === i && (i = null);
void 0 === n && (n = null);
void 0 === e && (e = null);
void 0 === o && (o = null);
void 0 === i && (i = !0);
void 0 === n && (n = !1);
this.PHPPost([ t, e ]);
};
e.prototype.PHPPost = function(t) {
var e = t[1], o = t[0], i = o.split("."), n = this.getSelectedHttpUrl() + i[1] + ".php";
cc.log(n);
var r = new XMLHttpRequest();
r.open("POST", n);
r.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
r.send(e);
var a = this;
r.onreadystatechange = function() {
if (4 == r.readyState && r.status >= 200 && r.status <= 207) {
r.statusText;
var t = r.responseText, e = {};
e.data = t;
f.MessageCenter.dispatch(o, e);
}
a.nextPost();
};
};
e.prototype.httpPost = function(t, e) {
return new Promise(function(o, i) {
var n = new XMLHttpRequest();
n.open("POST", t);
n.timeout = 1e4;
n.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
n.send(e);
n.onreadystatechange = function() {
if (4 == n.readyState && n.status >= 200 && n.status <= 207) {
var t = n.responseText;
o(JSON.parse(t));
} else 4 == n.readyState && 0 == n.status && i();
};
n.onerror = function(t) {
n.onreadystatechange = null;
n.ontimeout = null;
i(t);
};
});
};
e.prototype.httpGet = function(t) {
return new Promise(function(e, o) {
var i = new XMLHttpRequest();
i.onreadystatechange = function() {
if (4 === i.readyState && i.status >= 200 && i.status < 300) {
var t = i.responseText;
e(JSON.parse(t));
} else i.status >= 400 && o();
};
i.open("GET", t, !0);
i.timeout = 5e3;
i.onerror = function(t) {
o(t);
};
i.send();
});
};
return e;
}();
o.HttpClient = _;
cc._RF.pop();
}, {
"../../scripts3/model3/RogueModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/libs/lz-string": "lz-string",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/UIMgr": "UIMgr",
"../models/CrossServiceModel": "CrossServiceModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/SServerFightModel": "SServerFightModel",
"../models/ServerListModel": "ServerListModel",
"../utils/CryptoMgr": "CryptoMgr",
"../utils/EvName": "EvName"
} ],