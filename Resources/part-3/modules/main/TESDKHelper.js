TESDKHelper: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "9cc2cf0we9GtLph5QhT4tp8", "TESDKHelper");
var r = this && this.__awaiter || function(e, t, i, r) {
return new (i || (i = Promise))(function(n, a) {
function s(e) {
try {
c(r.next(e));
} catch (e) {
a(e);
}
}
function o(e) {
try {
c(r.throw(e));
} catch (e) {
a(e);
}
}
function c(e) {
e.done ? n(e.value) : (t = e.value, t instanceof i ? t : new i(function(e) {
e(t);
})).then(s, o);
var t;
}
c((r = r.apply(e, t || [])).next());
});
}, n = this && this.__generator || function(e, t) {
var i, r, n, a, s = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return a = {
next: o(0),
throw: o(1),
return: o(2)
}, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
return this;
}), a;
function o(e) {
return function(t) {
return c([ e, t ]);
};
}
function c(a) {
if (i) throw new TypeError("Generator is already executing.");
for (;s; ) try {
if (i = 1, r && (n = 2 & a[0] ? r.return : a[0] ? r.throw || ((n = r.return) && n.call(r), 
0) : r.next) && !(n = n.call(r, a[1])).done) return n;
(r = 0, n) && (a = [ 2 & a[0], n.value ]);
switch (a[0]) {
case 0:
case 1:
n = a;
break;

case 4:
s.label++;
return {
value: a[1],
done: !1
};

case 5:
s.label++;
r = a[1];
a = [ 0 ];
continue;

case 7:
a = s.ops.pop();
s.trys.pop();
continue;

default:
if (!(n = s.trys, n = n.length > 0 && n[n.length - 1]) && (6 === a[0] || 2 === a[0])) {
s = 0;
continue;
}
if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
s.label = a[1];
break;
}
if (6 === a[0] && s.label < n[1]) {
s.label = n[1];
n = a;
break;
}
if (n && s.label < n[2]) {
s.label = n[2];
s.ops.push(a);
break;
}
n[2] && s.ops.pop();
s.trys.pop();
continue;
}
a = t.call(e, s);
} catch (e) {
a = [ 6, e ];
r = 0;
} finally {
i = n = 0;
}
if (5 & a[0]) throw a[1];
return {
value: a[0] ? a[1] : void 0,
done: !0
};
}
};
Object.defineProperty(i, "__esModule", {
value: !0
});
i.TESDKHelper = i.TEEnum = void 0;
var a, s = e("./SESDKHelper");
(function(e) {
e.Sdk_Login = "sdk_login";
e.Login = "login";
e.Logout = "logout";
e.Role_Login = "role_login";
e.Guide = "guide";
e.Skip_Anim = "skip_animation";
e.Init_Order = "init_order";
e.Button_Click = "button_click";
e.File_Error = "file_error";
e.Net_Error = "net_err";
})(a = i.TEEnum || (i.TEEnum = {}));
var o = function() {
function t() {}
Object.defineProperty(t, "deviceId", {
get: function() {
this._deviceId || (this._deviceId = this.ta ? this.ta.getDeviceId() : TDAnalytics.getDeviceId());
return this._deviceId;
},
enumerable: !1,
configurable: !0
});
t.init = function(e, t) {
var i = t.pkgv;
e && (this.type = e);
if (!this.inited && !this.ta) {
var r = {
appId: "",
serverUrl: "https://up-te.maple-game.com"
};
if ((cc.sys.os == cc.sys.OS_ANDROID || cc.sys.os == cc.sys.OS_IOS) && this.checkPlv("3.0.0", i)) {
r.enableNative = !0;
r.autoTrack = {};
r.autoTrack.appInstall = !0;
r.autoTrack.appCrash = !0;
r.autoTrack.appStart = !0;
r.autoTrack.appEnd = !0;
r.autoTrack.appShow = !0;
r.autoTrack.appHide = !0;
}
switch (this.type) {
case 0:
r.appId = "32b2a812ac194692ba36e9b7e88f93a9";
break;

case 1:
r.appId = "96c33b6e6e714ea28fe03e7e42941264";
break;

case 2:
case 3:
r.appId = "2d7616eab7d345d9937cf4ebf0bb289e";
}
try {
if (this.checkPlv("3.1.4", i)) {
TDAnalytics.init(r);
TDAnalytics.logout();
this.inited = !0;
} else {
this.ta = new ThinkingAnalyticsAPI(r);
this.ta.init();
this.ta.logout();
}
} catch (e) {
console.error(e.stack);
this.inited = !1;
this.ta = null;
return;
}
}
if (this.ta) {
this.distinctId = this.ta.getDistinctId();
this.ta.clearSuperProperties();
} else {
this.distinctId = TDAnalytics.getDistinctId();
TDAnalytics.clearSuperProperties();
}
this.userSet();
this.ta ? this.ta.trackFirstEvent({
eventName: "new_device",
first_check_id: this.deviceId
}) : TDAnalytics.trackFirst({
eventName: "new_device",
properties: {
first_check_id: this.deviceId
}
});
s.SESDKHelper.connectTE(this.distinctId);
};
t.checkPlv = function(e, t) {
for (var i = e.split("."), r = t.split("."), n = 0; n < r.length; n++) {
var a = parseInt(r[n]), s = parseInt(i[n]);
if (a > s) return !0;
if (a < s) return !1;
}
return !1;
};
t.userSet = function() {
if (this.ta) {
this.zoneoffset = this.ta.getPresetProperties().zoneOffset;
this.ta.userSetOnce({
os: cc.sys.os
});
} else {
this.zoneoffset = TDAnalytics.getPresetProperties().zoneOffset;
TDAnalytics.userSetOnce({
properties: {
os: cc.sys.os
}
});
}
};
t.onLogin = function(e) {
if (this.ta || this.inited) {
this.isRoleLogin = !0;
if (this.ta) {
this.ta.login(e);
this.ta.timeEvent(a.Logout);
} else {
TDAnalytics.login(e);
TDAnalytics.timeEvent({
eventName: a.Logout
});
}
}
};
t.onSdkLogin = function() {
if (this.ta || this.inited) {
this.isLogin = !0;
this.isRoleLogin = !1;
this.trackEvent(a.Sdk_Login);
}
};
t.loginSet = function(t) {
return r(this, void 0, void 0, function() {
var i, r, a, s, o, c, f, h;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.inited || this.ta ? [ 4, Promise.resolve().then(function() {
return e("../scripts/models/vos/RoleBaseInfo");
}) ] : [ 3, 7 ];

case 1:
i = n.sent().RoleBaseInfo;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/ColorVerModel");
}) ];

case 2:
r = n.sent().ColorVerModel;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/mgrs/GameSettings");
}) ];

case 3:
a = n.sent().default;
(s = {}).os = cc.sys.os;
s.zone_offset = this.zoneoffset;
s.distinct_id = this.distinctId;
this.deviceId && (s.device_id = "" + this.deviceId);
s.server_id = i.serverName;
s.color = "" + r.colorState;
s.aMode = "" + a.actionMode;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/gameconfigs/AppData");
}) ];

case 4:
return 8 == (o = n.sent()).platformID && 8008 == o.platfStr ? [ 4, Promise.resolve().then(function() {
return e("../scripts/mgrs/LoginMgr");
}) ] : [ 3, 6 ];

case 5:
c = n.sent().LoginMgr;
f = c.getLoginParam();
h = f.checkObj.sdk;
s.huaweiAcc = h;
n.label = 6;

case 6:
t.TEObj = s;
n.label = 7;

case 7:
return [ 2, t ];
}
});
});
};
t.talkSet = function(t) {
return r(this, void 0, void 0, function() {
var i, r, a, s, o, c, f;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.inited || this.ta ? [ 4, Promise.resolve().then(function() {
return e("../scripts/mgrs/LoginMgr");
}) ] : [ 3, 3 ];

case 1:
i = n.sent().LoginMgr;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/gameconfigs/AppData");
}) ];

case 2:
r = n.sent();
a = 8 == r.platformID && 8008 == r.platfStr;
s = i.getLoginParam();
o = 0 == r.platformID ? this.checkTfyChannel(s.channel, r.lang) : s.channel;
(c = {}).channel = o;
c.distinct_id = this.distinctId;
c.os = cc.sys.os;
if (a) {
f = s.checkObj.sdk;
c.huaweiAcc = f;
}
t.TEObj = c;
n.label = 3;

case 3:
return [ 2, t ];
}
});
});
};
t.onLogout = function() {
if (this.ta || this.inited) {
this.trackEvent(a.Logout);
this.ta ? this.ta.logout() : TDAnalytics.logout();
}
};
t.onFileError = function() {
if ((this.ta || this.inited) && !this.fileError) {
this.fileError = !0;
this.updateSuperProperties();
this.ta ? this.ta.track(a.File_Error) : TDAnalytics.track({
eventName: a.File_Error
});
}
};
t.updateSuperProperties = function() {
return r(this, void 0, void 0, function() {
var t, i, r, a, s, o, c, f, h, u, d, l, p, b, g, m;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.isLogin ? [ 4, Promise.resolve().then(function() {
return e("../scripts/mgrs/LoginMgr");
}) ] : [ 2 ];

case 1:
t = n.sent().LoginMgr;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/UserModel");
}) ];

case 2:
i = n.sent().UserModel;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/gameconfigs/AppData");
}) ];

case 3:
r = n.sent();
a = 8 == r.platformID && 8008 == r.platfStr;
s = t.getLoginParam();
o = a ? s.checkObj.sdk : s.account;
c = 0 == r.platformID ? this.checkTfyChannel(s.channel, r.lang) : s.channel;
if (!this.isRoleLogin || !i.entity) {
this.ta ? this.ta.setSuperProperties({
channel: c,
open_id: o
}) : TDAnalytics.setSuperProperties({
channel: c,
open_id: o
});
return [ 2 ];
}
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/vos/RoleBaseInfo");
}) ];

case 4:
f = n.sent().RoleBaseInfo;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/RoleOtherInfo");
}) ];

case 5:
h = n.sent().RoleOtherInfo;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/SkillTable");
}) ];

case 6:
u = n.sent().SkillTable;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/gameconfigs/LangMgr");
}) ];

case 7:
d = n.sent();
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/JinmaiModel");
}) ];

case 8:
l = n.sent().JinmaiModel;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/models/ColorVerModel");
}) ];

case 9:
p = n.sent().ColorVerModel;
return [ 4, Promise.resolve().then(function() {
return e("../scripts/mgrs/GameSettings");
}) ];

case 10:
b = n.sent().default;
g = "人妖";
0 == f.sexId ? g = "男" : 1 == f.sexId && (g = "女");
m = {
channel: c,
open_id: o,
server_id: f.serverName,
golds_num: f.yuanbao,
bars_num: f.gold,
total_pay: h.chargeNum,
tael: f.coins,
prowess: f.exp,
exp: f.potentials,
aveskills_level: u.getMyRoleArtLv(),
effectiveskills_level: u.getMySkEvalLv(),
sect: d.getSchool(f.school),
metempsychosis_num: h.reBirthTime,
gender: g,
Vitalia: f.zhenyuan,
Meridians: l.getAcpObj(),
game_graphics: "" + p.colorState,
battle_animation: "" + b.actionMode
};
this.ta ? this.ta.setSuperProperties(m) : TDAnalytics.setSuperProperties(m);
return [ 2 ];
}
});
});
};
t.trackEvent = function(e, t) {
var i = this;
(this.inited || this.ta) && this.updateSuperProperties().then(function() {
i.ta ? i.ta.track(e, t) : TDAnalytics.track({
eventName: e,
properties: t
});
});
};
t.checkTfyChannel = function(e, t) {
if ("meple" == e) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
e += 1002;
1 == this.type && "tw" == t && (e += "_TW");
break;

case cc.sys.OS_IOS:
e += 1001;
1 == this.type && "tw" == t && (e += "_TW");
}
return e;
};
t.ta = null;
t.isLogin = !1;
t.isRoleLogin = !1;
t.battleInfo = null;
t.zoneoffset = 8;
t._deviceId = "";
t.isInWhiteList = !1;
t.fileError = !1;
t.type = 0;
t.distinctId = "";
t.inited = !1;
return t;
}();
i.TESDKHelper = o;
cc._RF.pop();
}, {
"../scripts/gameconfigs/AppData": void 0,
"../scripts/gameconfigs/LangMgr": void 0,
"../scripts/mgrs/GameSettings": void 0,
"../scripts/mgrs/LoginMgr": void 0,
"../scripts/models/ColorVerModel": void 0,
"../scripts/models/JinmaiModel": void 0,
"../scripts/models/RoleOtherInfo": void 0,
"../scripts/models/SkillTable": void 0,
"../scripts/models/UserModel": void 0,
"../scripts/models/vos/RoleBaseInfo": void 0,
"./SESDKHelper": "SESDKHelper"
} ],