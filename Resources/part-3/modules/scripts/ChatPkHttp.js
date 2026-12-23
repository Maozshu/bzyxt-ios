ChatPkHttp: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d9d0aUx9/tEpryfeAuy1QBt", "ChatPkHttp");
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
o.ChatPkHttp = void 0;
var r = t("../core/ui/mgrs/PopUpMgr"), a = t("../mgrs/UIMgr"), s = t("../core/events/MessageCenter"), l = t("../mgrs/LayerMgr"), c = t("../models/vos/RoleBaseInfo"), p = function() {
function e() {
this.serverID = 0;
this.svlistStr = null;
this.port = 0;
this._cache = [];
this._isRequesting = !1;
this._curCacheData = null;
this.ipListObj = null;
this._serverUrl = "";
this.httptype = 0;
}
e.prototype.initSetServerUrl = function(t, e) {
this._serverUrl = t;
this.httptype = e;
};
e.prototype.getServerUrl = function() {
return this._serverUrl;
};
e.prototype.nextHttpUrl = function() {
return i(this, void 0, void 0, function() {
var e;
return n(this, function(o) {
switch (o.label) {
case 0:
++this.ipListObj.index;
e = this.ipListObj.svrList;
return this.ipListObj.index >= e.length ? [ 4, Promise.resolve().then(function() {
return t("../models/ServerListModel");
}) ] : [ 3, 2 ];

case 1:
o.sent().sListModel.refreshServerList();
this.ipListObj.index = 0;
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
1 == this.httptype ? this.chatPost() : 0 == this.httptype ? this.post() : this.wulinPost();
}
};
e.prototype.sendReqWithMask = function(t, e, o) {
void 0 === e && (e = {});
void 0 === o && (o = null);
this.sendRequest(t, e, o, !0, !1, !1);
};
e.prototype.wulinPost = function() {
var e = this;
this._isRequesting || 0 != this._cache.length && Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
var o = t.WuLinAssemblyMgr, i = e, n = e._cache.shift();
e._curCacheData = n;
var r = e._serverUrl, l = {};
l.userAccount = o.newAccount.toString();
l.m = "subtitle";
l.roleID = o.roleUniqueId;
l.a = n[0];
var c = e.getPostData(n);
l.d = c;
var p = JSON.stringify(l), h = new XMLHttpRequest();
h.open("POST", r);
h.timeout = 3e4;
h.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
h.send(p);
cc.log("req>>>>>>>" + p);
e._isRequesting = !0;
if (1 == n[3]) {
var u = n[5];
a.uiMgr.showNetworkUI(u);
}
var f = !1;
h.onreadystatechange = function() {
if (4 == h.readyState && h.status >= 200 && h.status <= 207) {
i._isRequesting = !1;
!0 === i._curCacheData[3] && a.uiMgr.hideNetworkUI();
var t = h.responseText, e = JSON.parse(t), o = e.proto;
s.MessageCenter.dispatch(o, e);
cc.log("return>>>>>>>>>>>>>>" + t);
i.nextPost();
} else if (4 == h.readyState && 0 == h.status && !f) {
i._isRequesting = !1;
h.onerror = null;
h.ontimeout = null;
i.networkProblem(n[2]);
f = !0;
}
};
h.onerror = function() {
if (!f) {
i._isRequesting = !1;
h.onreadystatechange = null;
h.ontimeout = null;
i.networkProblem(n[2]);
f = !0;
}
};
h.ontimeout = function() {
i._isRequesting = !1;
h.onerror = null;
h.onreadystatechange = null;
i.networkProblem(n[2]);
};
});
};
e.prototype.chatPost = function() {
if (!this._isRequesting && 0 != this._cache.length) {
var t = this, e = this._cache.shift();
this._curCacheData = e;
var o = this._serverUrl, i = {};
i.userAccount = c.RoleBaseInfo.userAccount.toString();
i.m = "subtitle";
i.roleID = c.RoleBaseInfo.roleID;
i.a = e[0];
var n = this.getPostData(e);
i.d = n;
var r = JSON.stringify(i), l = new XMLHttpRequest();
l.open("POST", o);
l.timeout = 3e4;
l.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
l.send(r);
cc.log("req>>>>>>>" + r);
this._isRequesting = !0;
if (1 == e[3]) {
var p = e[5];
a.uiMgr.showNetworkUI(p);
}
var h = !1;
l.onreadystatechange = function() {
if (4 == l.readyState && l.status >= 200 && l.status <= 207) {
t._isRequesting = !1;
!0 === t._curCacheData[3] && a.uiMgr.hideNetworkUI();
var o = l.responseText, i = JSON.parse(o), n = i.proto;
s.MessageCenter.dispatch(n, i);
cc.log("return>>>>>>>>>>>>>>" + o);
t.nextPost();
} else if (4 == l.readyState && 0 == l.status && !h) {
t._isRequesting = !1;
l.onerror = null;
l.ontimeout = null;
t.networkProblem(e[2]);
h = !0;
}
};
l.onerror = function() {
if (!h) {
t._isRequesting = !1;
l.onreadystatechange = null;
l.ontimeout = null;
t.networkProblem(e[2]);
h = !0;
}
};
l.ontimeout = function() {
t._isRequesting = !1;
l.onerror = null;
l.onreadystatechange = null;
t.networkProblem(e[2]);
};
}
};
e.prototype.post = function() {
var e = this;
this._isRequesting || 0 != this._cache.length && Promise.resolve().then(function() {
return t("../models/ChatVSFightModel");
}).then(function(t) {
var o = t.ChatVSFightModel, i = e, n = e._cache.shift();
e._curCacheData = n;
var r = e._serverUrl, l = {};
l.userAccount = o.newAccount.toString();
l.m = "subtitle";
l.roleID = o.roleUniqueId;
l.a = n[0];
var c = e.getPostData(n);
l.d = c;
var p = JSON.stringify(l), h = new XMLHttpRequest();
h.open("POST", r);
h.timeout = 1e4;
h.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
h.send(p);
cc.log("req>>>>>>>" + p);
e._isRequesting = !0;
if (1 == n[3]) {
var u = n[5];
a.uiMgr.showNetworkUI(u);
}
var f = !1;
h.onreadystatechange = function() {
if (4 == h.readyState && h.status >= 200 && h.status <= 207) {
i._isRequesting = !1;
!0 === i._curCacheData[3] && a.uiMgr.hideNetworkUI();
var t = h.responseText, e = JSON.parse(t), o = e.proto;
s.MessageCenter.dispatch(o, e);
cc.log("return>>>>>>>>>>>>>>" + t);
i.nextPost();
} else if (4 == h.readyState && 0 == h.status && !f) {
i._isRequesting = !1;
h.onerror = null;
h.ontimeout = null;
i.networkProblem(n[2]);
f = !0;
}
};
h.onerror = function() {
if (!f) {
i._isRequesting = !1;
h.onreadystatechange = null;
h.ontimeout = null;
i.networkProblem(n[2]);
f = !0;
}
};
h.ontimeout = function() {
i._isRequesting = !1;
h.onerror = null;
h.onreadystatechange = null;
i.networkProblem(n[2]);
};
});
};
e.prototype.getPostData = function(t) {
var e = t[1], o = JSON.parse(JSON.stringify(e));
return JSON.stringify(o);
};
e.prototype.nextPost = function() {
this._isRequesting = !1;
1 == this.httptype ? this.chatPost() : 0 == this.httptype ? this.post() : this.wulinPost();
};
e.prototype.networkProblem = function(t) {
var e = this;
null != t && t();
if (1 == this._curCacheData[3]) {
a.uiMgr.hideNetworkUI();
var o = a.uiMgr.connectionFailedUI, i = o.getComponent("NetFail");
i.setClosable(this._curCacheData[4]);
i.callback = function(t) {
r.PopUpMgr.removePopUp(a.uiMgr.connectionFailedUI, !1);
1 == t && e._cache.unshift(e._curCacheData);
e.nextPost();
};
r.PopUpMgr.addPopUp(o, l.LayerMgr.topLayer);
} else this.nextPost();
};
e.prototype.checkConnected = function() {
return this._serverUrl.length > 0;
};
return e;
}();
o.ChatPkHttp = p;
cc._RF.pop();
}, {
"../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/UIMgr": "UIMgr",
"../models/ChatVSFightModel": "ChatVSFightModel",
"../models/ServerListModel": "ServerListModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],