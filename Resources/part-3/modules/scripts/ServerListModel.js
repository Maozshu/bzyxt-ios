ServerListModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f3aa7eehNVG4J4tdk/VfsmX", "ServerListModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.sListModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("../net/NetMgr"), s = t("./vos/RoleBaseInfo"), l = t("../gui/uicomponents/Alert"), c = t("../mgrs/LoginMgr"), p = t("../../splashscreen/TESDKHelper"), h = t("./TalkDataModel"), u = function() {
function t() {
this.LoginPort = 8002;
this.GamePort = 9002;
this.SelectPort = 9898;
this.channel = 1;
this.svrDic = null;
this.svrCfg = null;
this.list = null;
this.recent = null;
this.url = null;
this.type = null;
this.svrUrl = null;
this.tapVersion = "1.0.0";
}
t.prototype.init = function(t) {
var e = this;
i.MessageCenter.on(n.HttpConst.GET_WX_XYX_OPENID, function(t, o) {
if (1 == o.eRet) {
s.RoleBaseInfo.userAccount = o.openid;
c.LoginMgr.token = o.session_key;
var i = {
account: o.openid,
channel: e.channel,
exam: "" !== c.LoginMgr.WXIosVer ? 1 : 0
};
a.NetMgr.selectHttp.sendRequest(n.HttpConst.REQ_SERVER_LIST, i);
}
}, this);
i.MessageCenter.on(n.HttpConst.GET_DOU_YIN_OPENID, function(t, o) {
if (1 == o.eRet) {
s.RoleBaseInfo.userAccount = o.openid;
var i = {
account: o.openid,
channel: e.channel,
exam: "" !== c.LoginMgr.WXIosVer ? 1 : 0
};
a.NetMgr.selectHttp.sendRequest(n.HttpConst.REQ_SERVER_LIST, i);
}
}, this);
i.MessageCenter.on(n.HttpConst.REQ_SERVER_LIST, function(t, o) {
p.TESDKHelper.trackEvent(p.TEEnum.Login);
var n = [];
for (var a in o.serverObj) n.push(o.serverObj[a]);
n.sort(function(t, e) {
return t[4] < e[4] ? -1 : t[4] > e[4] ? 1 : 0;
});
e.svrDic = o.serverObj;
e.list = n;
e.recent = o.hasOwnProperty("historyArr") ? o.historyArr : null;
o.hasOwnProperty("taptapVersion") && (e.tapVersion = o.taptapVersion);
i.MessageCenter.dispatch(r.EvName.ON_GET_SERVER_LIST);
h.talkDataModel.postData(h.TalkDataEnum.newAccount);
}, this);
var o = t.cfglist[t.id];
this.channel = t.channel;
this.url = o.url;
this.type = o.type;
return this.refreshServerList();
};
t.prototype.refreshServerList = function() {
var t = this;
if (1 == this.type) return Promise.resolve();
var e = this;
return new Promise(function(o, i) {
var n = t.url + "?v=" + Date.now();
cc.assetManager.loadRemote(n, {
cacheEnabled: !1
}, function(t, r) {
if (t) {
console.error(t);
l.default.show("Network error! Plz restart!");
i(t);
} else {
var a = r.json;
if (e.svrCfg) for (var s in e.svrCfg) {
var c = e.svrCfg[s];
c.splice(0, c.length);
for (var p = 0; p < a[s].length; ++p) c.push(a[s][p]);
} else e.svrCfg = a;
for (var s in e.svrCfg) e.shuffle(e.svrCfg[s]);
cc.assetManager.cacheManager && cc.assetManager.cacheManager.removeCache(n);
o();
}
});
});
};
t.prototype.shuffle = function(t) {
if (t) {
for (var e = [], o = 0; o < t.length; ++o) e.push(t[o]);
t.splice(0, t.length);
for (;e.length > 0; ) {
o = Math.floor(Math.random() * e.length);
t.push(e[o]);
e.splice(o, 1);
}
}
};
t.prototype.reqWeiXinWSvList = function() {
var t = {
anonymous_code: s.RoleBaseInfo.userAccount,
code: c.LoginMgr.token
};
a.NetMgr.selectHttp.sendRequest(n.HttpConst.GET_WX_XYX_OPENID, t);
};
t.prototype.reqDouYinSvList = function() {
var t = {
anonymous_code: s.RoleBaseInfo.userAccount,
code: c.LoginMgr.token
};
a.NetMgr.selectHttp.sendRequest(n.HttpConst.GET_DOU_YIN_OPENID, t);
};
t.prototype.reqSvList = function() {
var t = {
account: s.RoleBaseInfo.userAccount,
channel: this.channel,
exam: 0
};
c.LoginMgr.checkMiniGame() && "" !== c.LoginMgr.WXIosVer && (t.exam = 1);
a.NetMgr.selectHttp.sendRequest(n.HttpConst.REQ_SERVER_LIST, t);
};
t.prototype.reqLogSvSelection = function(t) {
a.NetMgr.selectHttp.sendRequest(n.HttpConst.LOG_SVR_SELECTION, {
SID: t,
account: s.RoleBaseInfo.userAccount,
channel: this.channel
}, function() {}, !1);
};
t.prototype.getListObj = function(t) {
var e = {
index: 0
};
this.svrCfg ? e.svrList = this.svrCfg[t] : e.svrList = [ this.url ];
return e;
};
t.prototype.autoSelect = function() {
if (this.recent && this.recent.length > 0) {
var t = this.recent[this.recent.length - 1];
if (this.svrDic[t]) return this.svrDic[t];
}
return this.list[0];
};
return t;
}();
o.sListModel = new u();
cc._RF.pop();
}, {
"../../splashscreen/TESDKHelper": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/LoginMgr": "LoginMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./TalkDataModel": "TalkDataModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],