LoginMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8ca5b61TJhJvYPtO73o3P8j", "LoginMgr");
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
o.LoginMgr = o.LMgr = void 0;
var r = t("../gameconfigs/LangMgr"), a = t("../core/libs/lz-string"), s = t("../utils/CryptoMgr"), l = t("../gameconfigs/CFMgr"), c = t("../gameconfigs/AppData"), p = t("../models/vos/RoleBaseInfo"), h = t("../models/LoginModel"), u = t("../models/StoreModel"), f = t("../net/NetMgr"), d = t("../models/RoleOtherInfo"), g = t("./TimeMgr"), m = t("../core/events/MessageCenter"), y = t("../gui/uicomponents/Alert"), v = t("../net/HttpConst"), _ = t("../models/AdModel"), S = t("../models/ColorVerModel"), M = t("./BundleMgr"), I = t("../models/TeamLvFightModel"), E = t("./GSceneMgr"), T = t("../models/RTBattleModel"), b = t("./BattleMgr"), C = t("../core/ui/mgrs/PopUpMgr"), A = t("../mgrs/LayerMgr"), k = t("../models/CrossServiceModel"), N = t("../models/wSocket/WebSocketFactory"), R = t("../models/WeiXinQQModel"), D = t("../models/GameSaveModel"), P = t("../gameconfigs/Platform"), O = t("./SoundMgr"), B = t("../utils/EvName"), w = t("../../splashscreen/TESDKHelper"), L = function() {
function e() {
this.token = "";
this.sdk = "test";
this.platform = 5;
this.app = "";
this.only = !1;
this.macAdd = "";
this.checkObj = {};
this.WXIosVer = "";
this.switchData = null;
this.isLogin = !1;
this.sdkUserId = "";
this.cannotQuit = !1;
}
e.prototype.getLoginParam = function() {
return {
account: p.RoleBaseInfo.userAccount,
pwd: "123456",
checkObj: o.LoginMgr.checkObj,
channel: o.LoginMgr.sdk,
flag: 1,
macAdress: o.LoginMgr.macAdd,
platform: o.LoginMgr.platform
};
};
e.prototype.cancelLogin = function(t) {
void 0 === t && (t = function() {});
var e = new cc.Node();
C.PopUpMgr.addPopUp(e, A.LayerMgr.topLayer, 2, !0, 1, t);
};
e.prototype.platformLogin = function(t, e, i, n, r, a) {
o.LoginMgr.platform = t;
o.LoginMgr.app = e;
o.LoginMgr.sdk = i;
c.platfStr = i;
c.platformID = t;
p.RoleBaseInfo.userAccount.length > 0 && w.TESDKHelper.onLogout();
p.RoleBaseInfo.userAccount = n;
o.LoginMgr.token = r;
o.LoginMgr.checkObj = a || {
app: this.app,
sdk: this.sdk,
uin: p.RoleBaseInfo.userAccount,
sess: this.token,
newPack: 1
};
this.statistics("register");
h.loginModel.showPrologue();
};
e.prototype.newPlatformLogin = function(t, e, i, n, r, a) {
o.LoginMgr.platform = t;
o.LoginMgr.app = e;
o.LoginMgr.sdk = i;
c.platfStr = i;
c.platformID = t;
p.RoleBaseInfo.userAccount.length > 0 && w.TESDKHelper.onLogout();
p.RoleBaseInfo.userAccount = n;
o.LoginMgr.token = r;
o.LoginMgr.checkObj = {
app: this.app,
sdk: this.sdk,
uin: p.RoleBaseInfo.userAccount,
sess: this.token,
newPack: 1
};
a.length > 0 && (this.macAdd = a);
this.statistics("register");
h.loginModel.showPrologue();
};
e.prototype.androidPlatformLogin = function(t, e, o, i, n, r) {
this.platform = t;
this.app = e;
this.sdk = o;
c.platfStr = o;
c.platformID = t;
p.RoleBaseInfo.userAccount.length > 0 && w.TESDKHelper.onLogout();
p.RoleBaseInfo.userAccount = i;
this.token = n;
this.macAdd = r;
this.checkObj = {
app: this.app,
sdk: this.sdk,
uin: p.RoleBaseInfo.userAccount,
sess: this.token,
newPack: 1
};
h.loginModel.showPrologue();
};
e.prototype.androidPlatformLoginU8 = function(t, e, i, n, r, a, s) {
o.LoginMgr.platform = t;
o.LoginMgr.app = e;
o.LoginMgr.sdk = n;
c.platfStr = n;
c.platformID = t;
p.RoleBaseInfo.userAccount.length > 0 && w.TESDKHelper.onLogout();
p.RoleBaseInfo.userAccount = r;
o.LoginMgr.token = a;
o.LoginMgr.sdkUserId = i;
o.LoginMgr.checkObj = {
app: this.app,
sdk: i,
uin: p.RoleBaseInfo.userAccount,
sess: this.token,
newPack: 1
};
s.length > 0 && (this.macAdd = s);
this.statistics("register");
h.loginModel.showPrologue();
};
e.prototype.reqProduct = function(t) {
8 == c.platformID && (t = "u8");
u.StoreModel.saveOrder2Cache(t);
var e = setTimeout(function() {
u.StoreModel.reqProduct(t);
clearTimeout(e);
}, 500);
};
e.prototype.resetCleanRoleData = function() {
if (0 == S.ColorVerModel.colorState) this.nativeChangeAccountFunc(); else {
var t = Promise.all([ M.default.loadBundle(S.ColorVerModel.colorState > 0 ? "blackRes" : "colorRes"), M.default.loadBundle(S.ColorVerModel.colorState > 0 ? "blackavatars" : "coloravatars") ]).then(function(t) {
M.default.colorBd = t[0];
M.default.avatars = t[1];
}), e = this;
t.then(function() {
e.nativeChangeAccountFunc();
});
}
};
e.prototype.reportLogin = function() {
var t = globalThis;
t.PlatformApi && t.PlatformApi.reportLogin && t.PlatformApi.reportLogin();
this.statistics("login");
};
e.prototype.statistics = function(t) {
if (!{
h5360: !0,
h5baidu: !0,
kuaikan: !0,
h5zuiyou: !0,
vivoxyx: !0,
wxxyx: !0,
H5: !0
}.hasOwnProperty(this.sdk) && "test" != this.sdk) {
var e = g.TimeMgr.getSTimestamp().toString(), o = this.sdk, i = s.md5(o + e + "d393805c9fea36662befb6282aa7331c"), n = "https://h5xf.fy-game.com";
"mycard" == this.sdk && (n = "https://hwsdk.gmmaple.com");
n += "/app/cp_new/" + t + ".php?agent=" + o + "&time=" + e + "&sign=" + i;
switch (t) {
case "login":
n += "&userid=" + p.RoleBaseInfo.userAccount;
break;

case "register":
n += "&username=" + p.RoleBaseInfo.userAccount;
}
var r = new XMLHttpRequest();
r.onreadystatechange = function() {};
r.open("GET", n, !0);
r.send(null);
}
};
e.prototype.logout = function() {
C.PopUpMgr.cleanupAll(!0);
m.MessageCenter.dispatch("stopPlayer");
E.GSceneMgr.clearPlayer();
N.WebSocketFactory.closeSocket();
var e = this;
Promise.resolve().then(function() {
return t("../net/Net");
}).then(function(t) {
e.cleanBattle();
t.Net.handCloseNetWork();
e.resetCleanRoleData();
});
};
e.prototype.relogin = function() {
C.PopUpMgr.cleanupAll(!0);
this.cleanBattle();
m.MessageCenter.dispatch("stopPlayer");
E.GSceneMgr.clearPlayer();
this.webChangeAccountFunc();
};
e.prototype.gotoLogin = function() {
C.PopUpMgr.cleanupAll(!0);
this.cleanBattle();
m.MessageCenter.dispatch("stopPlayer");
E.GSceneMgr.clearPlayer();
N.WebSocketFactory.closeSocket();
p.RoleBaseInfo.roleID = k.CrossServiceModel.oldUID;
p.RoleBaseInfo.userAccount = k.CrossServiceModel.oldAccount;
Promise.resolve().then(function() {
return t("./SaveDataMgr");
}).then(function(e) {
Promise.resolve().then(function() {
return t("../net/Net");
}).then(function(t) {
t.Net.handCloseNetWork();
e.SaveDataMgr.killRoleClear();
e.SaveDataMgr.changeAccountResetModel();
h.loginModel.showSvrSelection();
});
});
};
e.prototype.nativeChangeAccountFunc = function() {
return i(this, void 0, void 0, function() {
var e;
return n(this, function(o) {
switch (o.label) {
case 0:
return [ 4, Promise.resolve().then(function() {
return t("./SaveDataMgr");
}) ];

case 1:
(e = o.sent().SaveDataMgr).killRoleClear();
e.changeAccountResetModel();
h.loginModel.BackToLogin();
return [ 2 ];
}
});
});
};
e.prototype.cleanBattle = function() {
I.TeamLvFightModel.cleanup();
T.rtBattleModel.cleanup();
b.BattleMgr.cleanup();
};
e.prototype.webChangeAccountFunc = function() {
Promise.resolve().then(function() {
return t("./SaveDataMgr");
}).then(function(e) {
Promise.resolve().then(function() {
return t("../net/Net");
}).then(function(t) {
t.Net.handCloseNetWork();
e.SaveDataMgr.killRoleClear();
e.SaveDataMgr.changeAccountResetModel();
h.loginModel.BackToLogin();
h.loginModel.showSvrSelection();
});
});
};
e.prototype.login = function(t) {
void 0 === t && (t = function() {});
var e = globalThis;
if (e.PlatformApi) e.PlatformApi.login(); else if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "login", "()V");
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "login");
break;

case "OpenHarmony":
jsb.gameJsOnMessage = this.ohMessageListener.bind(this);
globalThis.oh.postMessage("login", "");
} else t();
};
e.prototype.setUserInfo = function(t) {
var e = globalThis;
if (e.PlatformApi) e.PlatformApi.setUserInfo && e.PlatformApi.setUserInfo(String(p.RoleBaseInfo.roleID), p.RoleBaseInfo.userName, t, String(p.RoleBaseInfo.level), String(f.NetMgr.http.serverID), d.RoleOtherInfo.serverName, String(p.RoleBaseInfo.gold), "1", String(Math.floor(.001 * g.TimeMgr.getSTimestamp()))); else if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "setUserInfo", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", String(p.RoleBaseInfo.roleID), p.RoleBaseInfo.userName, t, String(p.RoleBaseInfo.level), String(f.NetMgr.http.serverID), d.RoleOtherInfo.serverName, String(p.RoleBaseInfo.gold), "1", String(Math.floor(.001 * g.TimeMgr.getSTimestamp())));
break;

case cc.sys.OS_IOS:
break;

case "OpenHarmony":
var o = [ String(p.RoleBaseInfo.roleID), p.RoleBaseInfo.userName, t, String(p.RoleBaseInfo.level), String(f.NetMgr.http.serverID), d.RoleOtherInfo.serverName, String(p.RoleBaseInfo.gold), "1", String(Math.floor(.001 * g.TimeMgr.getSTimestamp())) ], i = JSON.stringify(o);
globalThis.oh.postMessage("userInfo", i);
}
};
e.prototype.prePayAgain = function(t, e, o) {
var i = globalThis;
if (i.PlatformApi) {
var n = i.PlatformApi;
if (n.prePay) {
var r = n.prePay(String(f.NetMgr.http.serverID), t, o, e, d.RoleOtherInfo.serverName, String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + o, function(t) {
f.NetMgr.http.sendRequest(v.HttpConst.H5_BUY_ITEM, t);
}), a = r.proto, s = r.message, l = r.func;
m.MessageCenter.on(a, l, n);
f.NetMgr.http.sendRequest(a, s);
}
}
};
e.prototype.afterPay = function() {
var t = globalThis;
if (t.PlatformApi) {
var e = t.PlatformApi;
cc.sys.os == cc.sys.OS_IOS && e.reportiOSPayResult && e.reportiOSPayResult();
}
};
e.prototype.checkH5Platform = function(t) {
switch (t) {
case "h5360":
case "h5baidu":
case "kuaikan":
case "h5zuiyou":
return !0;

default:
return !1;
}
};
e.prototype.pay = function(t, e, o, i, n) {
var h = globalThis;
if (h.PlatformApi) {
var u = h.PlatformApi;
if (R.WeiXinQQModel.isMiniGame() || this.checkH5Platform(u.platform)) {
y.default.show("充值完成后，点击'是'来刷新金条或元宝数量", [ {
flag: 0,
name: r.getText("579")
}, {
flag: 1,
name: r.getText("580")
} ], function(t) {
if (0 == t) var e = setTimeout(function() {
D.GameSaveModel.reqGameSaveTime();
clearTimeout(e);
}, 1e3);
}, "", !1);
u.pay(f.NetMgr.http.serverID, e, i, o, p.RoleBaseInfo.roleID, String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i);
} else if (cc.sys.platform == cc.sys.WECHAT_GAME && u.iosPay) {
y.default.show("充值完成后，点击'是'来刷新金条或元宝数量", [ {
flag: 0,
name: r.getText("579")
}, {
flag: 1,
name: r.getText("580")
} ], function(t) {
0 == t && D.GameSaveModel.reqGameSaveTime();
}, "", !1);
u.iosPay(f.NetMgr.http.serverID, e, i, o, p.RoleBaseInfo.roleID, String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i);
} else if (u.prePay) {
var g = u.prePay(String(f.NetMgr.http.serverID), e, i, o, d.RoleOtherInfo.serverName, String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i, function(t) {
f.NetMgr.http.sendRequest(v.HttpConst.H5_BUY_ITEM, t);
}), _ = g.proto, S = g.message, M = g.func;
m.MessageCenter.on(_, M, u);
f.NetMgr.http.sendRequest(_, S);
} else if (u.waitPay) {
y.default.show("充值完成后，点击'是'来刷新金条数量", [ {
flag: 0,
name: r.getText("579")
}, {
flag: 1,
name: r.getText("580")
} ], function(t) {
0 == t && u.waitPay();
}, "", !1);
u.pay(t, parseInt(e), String(f.NetMgr.http.serverID), String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i, o, i, d.RoleOtherInfo.serverName, p.RoleBaseInfo.roleID);
} else if ("H5" === c.app) {
var I = String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i, E = a.compressToBase64(I), T = s.encrypt(E, l.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
u.pay(t, parseInt(e), String(f.NetMgr.http.serverID), T, o, i, d.RoleOtherInfo.serverName, p.RoleBaseInfo.roleID);
} else u.pay(t, parseInt(e), String(f.NetMgr.http.serverID), String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i, o, i, d.RoleOtherInfo.serverName, p.RoleBaseInfo.roleID);
} else if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
8 == c.platformID && (n = String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i);
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "platformPay", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", t, e, o, i, String(p.RoleBaseInfo.roleID), String(f.NetMgr.http.serverID), n);
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "platformPayWithOrderId:price:productName:productId:roleId:serverId:attach:", t, e, o, i, String(p.RoleBaseInfo.roleID), String(f.NetMgr.http.serverID), n);
break;

case "OpenHarmony":
n = String(f.NetMgr.http.serverID) + "," + p.RoleBaseInfo.userAccount + "," + i;
var b = JSON.stringify([ t, e, o, i, String(p.RoleBaseInfo.roleID), String(f.NetMgr.http.serverID), n ]);
globalThis.oh.postMessage("pay", b);
}
};
e.prototype.md5 = function(t) {
return s.md5(t);
};
e.prototype.quitGame = function() {
if (!this.cannotQuit) {
var e = this;
m.MessageCenter.dispatch(B.EvName.CLOSE_CUSTOM_SERVICE);
m.MessageCenter.dispatch(B.EvName.REMOVE_NOTICE_UI);
Promise.resolve().then(function() {
return t("../gui/uicomponents/Alert");
}).then(function(t) {
if (!e.only) {
e.only = !0;
t.default.show(r.getText("7334"), [ {
flag: 0,
name: r.getText("7332")
}, {
flag: 1,
name: r.getText("7333")
} ], function(t) {
1 == t && cc.game.end();
e.only = !1;
}, "", !1);
}
});
}
};
e.prototype.qualify4Reward = function() {
var t = setTimeout(function() {
_.AdModel.ADQualify4Reward();
clearTimeout(t);
}, 500);
};
e.prototype.getAdReward = function() {
var t = setTimeout(function() {
_.AdModel.reqAdReward(1003, 0);
clearTimeout(t);
}, 500);
};
e.prototype.checkMiniH5 = function() {
return "kuaikan" == o.LoginMgr.sdk || "h5zuiyou" == o.LoginMgr.sdk;
};
e.prototype.checkMiniGame = function() {
return cc.sys.platform == cc.sys.BYTEDANCE_GAME || cc.sys.platform == cc.sys.WECHAT_GAME || cc.sys.platform == cc.sys.VIVO_GAME;
};
e.prototype.isMiniIos = function(t) {
switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
if (this.switchData && this.switchData.type.indexOf(0) >= 0 && this.switchData.function.indexOf(t) >= 0) return !0;
break;

case cc.sys.OS_IOS:
if ((cc.sys.platform == cc.sys.WECHAT_GAME || cc.sys.platform == cc.sys.BYTEDANCE_GAME) && "" !== this.WXIosVer) return !0;
if (this.switchData && this.switchData.type.indexOf(1) >= 0 && this.switchData.function.indexOf(t) >= 0) return !0;
}
return !1;
};
e.prototype.checkAdVideo = function() {
var t = globalThis;
if (t.PlatformApi && t.PlatformApi.initAdVideo) {
t.PlatformApi.initAdVideo();
return !0;
}
return !1;
};
e.prototype.isAdVideoReady = function() {
var t = globalThis;
return !(!t.PlatformApi || !t.PlatformApi.isAdVideoReady) && t.PlatformApi.isAdVideoReady();
};
e.prototype.playAdVideo = function() {
var t = globalThis;
self;
return !(!t.PlatformApi || !t.PlatformApi.playAdVideo) && t.PlatformApi.playAdVideo();
};
e.prototype.checkShare = function() {
var t = globalThis;
return cc.sys.platform == cc.sys.WECHAT_GAME || t.PlatformApi && t.PlatformApi.share;
};
e.prototype.share = function(t) {
void 0 === t && (t = 0);
var e = globalThis;
cc.sys.platform == cc.sys.WECHAT_GAME || R.WeiXinQQModel.isMiniGame() ? R.WeiXinQQModel.share(t) : e.PlatformApi && e.PlatformApi.share && e.PlatformApi.share();
};
e.prototype.isCell = function(t) {
return !!/^1[3456789]\d{9}$/.test(t);
};
e.prototype.shareEnd = function() {
var t = setTimeout(function() {
_.AdModel.WxShareReward();
clearTimeout(t);
}, 500);
};
e.prototype.rewardSuccess = function(t) {
if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "rewardSuccess", "(Ljava/lang/String;)V", t);
break;

case cc.sys.OS_IOS:
u.StoreModel.sucessRewardOrderObj.indexOf(t) < 0 && u.StoreModel.sucessRewardOrderObj.push(t);
this.checkPlv("3.2.0") && jsb.reflection.callStaticMethod("AppController", "platformPaySuccessOrderId:orderId:", t);
}
};
e.prototype.openTapEnter = function() {
if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "openTapTap", "()V");
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "openTaptap");
}
};
e.prototype.changeLang = function(e, o) {
var i = this;
y.default.show(r.getText(o), [ {
name: r.getText(580),
flag: 0
}, {
name: r.getText(579),
flag: 1
} ], function(o) {
if (1 == o) {
c.lang = e.type;
cc.sys.localStorage.setItem("lang", e.type);
cc.audioEngine.stopAll();
m.MessageCenter.cleanup();
E.GSceneMgr.removePlayer();
E.GSceneMgr.clearPlayer();
C.PopUpMgr.cleanupAll(!0);
N.WebSocketFactory.closeSocket();
Promise.resolve().then(function() {
return t("../net/Net");
}).then(function(t) {
i.cleanBattle();
t.Net.handCloseNetWork();
});
cc.game.restart();
}
});
};
e.prototype.openCustomerSystem = function(t) {
void 0 === t && (t = !1);
this.isLogin = t;
if (cc.sys.platform == cc.sys.VIVO_GAME) y.default.show("客服QQ群：806210531"); else {
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) return;
if (cc.sys.platform == cc.sys.WECHAT_GAME) R.WeiXinQQModel.createContact(); else if (this.judgeLangEn()) y.default.show(r.getText(798)); else if ("tw" == c.lang) {
var e = 798;
switch (c.mode) {
case c.M_NATIVE:
0 != c.platformID && (e = 1169);
break;

case c.M_WEB:
c.platfStr == P.QZONE ? e = 1428 : c.platfStr != P.NONE && (e = 1169);
}
24 != parseInt(c.platfStr) && 27 != parseInt(c.platfStr) || (e = 5928);
y.default.show(r.getText(e));
} else cc.sys.os === cc.sys.OS_ANDROID ? 0 == c.platformID && this.checkPlv("3.2.1") ? jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "openCustomerApp", "(Ljava/lang/String;)Z", this.getCustomerUrl()) : 8 == c.platformID && this.checkPlv("3.2.2") ? jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "openCustomerApp", "(Ljava/lang/String;)Z", this.getCustomerUrl()) : this.checkPlv("3.1.3") && this.isSpCustomer() ? jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "openCustomerApp", "(Ljava/lang/String;)Z", this.getCustomerUrl()) : (0 == c.platformID || 8 == c.platformID && this.checkPlv("3.1.0")) && jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "isOpenCustomerService", "()Z") || this.openCustomerService(!0) : this.openCustomerService(!0);
}
};
e.prototype.isSpCustomer = function() {
return 8 == c.platformID && 8008 == c.platfStr;
};
e.prototype.openCustomerService = function(t) {
void 0 === t && (t = !0);
var e = "https://bzservicesystem.maple-game.com/#/page";
if (this.isLogin) {
e += "?roleId=" + p.RoleBaseInfo.roleID;
e += "&roleName=" + p.RoleBaseInfo.userName;
e += "&userId=" + p.RoleBaseInfo.userAccount;
e += "&region=" + d.RoleOtherInfo.serverName;
c.platfStr == P.HUAREN ? e += "&serverId=hr01" : e += "&serverId=" + (cc.sys.isNative ? "" : "h") + f.NetMgr.http.serverID;
} else e += "?userId=" + p.RoleBaseInfo.userAccount;
e += "&appId=1";
e += "&game=game";
e = encodeURI(e);
M.default.prefabs.load("notice/NoticeUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("LicensesUI").setShowData(e, r.getText(6238));
C.PopUpMgr.addPopUp(i, A.LayerMgr.topLayer);
});
};
e.prototype.getCustomerUrl = function() {
var t = "https://bzservicesystem.maple-game.com/#/page";
if (this.isLogin) {
t += "?roleId=" + p.RoleBaseInfo.roleID;
t += "&roleName=" + p.RoleBaseInfo.userName;
t += "&userId=" + p.RoleBaseInfo.userAccount;
t += "&region=" + d.RoleOtherInfo.serverName;
c.platfStr == P.HUAREN ? t += "&serverId=hr01" : t += "&serverId=" + (cc.sys.isNative ? "" : "h") + f.NetMgr.http.serverID;
} else t += "?userId=" + p.RoleBaseInfo.userAccount;
t += "&appId=1";
t += "&game=game";
return encodeURI(t);
};
e.prototype.doubleLoginResetFunc = function() {
if (this.checkMiniGame() || !cc.sys.isNative) this.relogin(); else switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "login", "()V");
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "login");
break;

case "OpenHarmony":
globalThis.oh.postMessage("login", "");
}
};
e.prototype.onPause = function() {
O.SoundMgr.pauseMusic();
};
e.prototype.judgeLangEn = function() {
return "meple1402" == c.platfStr || "meple1401" == c.platfStr;
};
e.prototype.checkPlv = function(t) {
for (var e = t.split("."), o = c.pkgVersion.split("."), i = 0; i < o.length; i++) {
var n = parseInt(o[i]), r = parseInt(e[i]);
if (n > r) return !0;
if (n < r) return !1;
}
return !1;
};
e.prototype.openTapUpdateApk = function() {
cc.sys.os == cc.sys.OS_ANDROID && jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "tapUpdateApk", "()V");
};
e.prototype.openPersonInfo = function() {
cc.sys.os == cc.sys.OS_ANDROID ? jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "openPersonInfo", "()V") : cc.sys.os == cc.sys.OS_IOS && jsb.reflection.callStaticMethod("AppController", "openPersonInfo");
};
e.prototype.getLang = function(t) {
var e = "";
cc.sys.os == cc.sys.OS_ANDROID ? e = jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "getLang", "()Ljava/lang/String;") : cc.sys.os == cc.sys.OS_IOS && (e = jsb.reflection.callStaticMethod("AppController", "getLang"));
return e && "" != e ? e : t;
};
e.prototype.ohMessageListener = function(t, e) {
switch (t) {
case "login":
var o = JSON.parse(e);
this.androidPlatformLoginU8(o[0], o[1], o[2], o[3], o[4], o[5], o[6]);
break;

case "loginError":
this.errorLogin && this.errorLogin();
break;

case "pay":
this.reqProduct(e);
break;

case "logout":
this.logout();
}
};
return e;
}();
o.LMgr = L;
o.LoginMgr = new L();
globalThis.LoginMgr = o.LoginMgr;
cc._RF.pop();
}, {
"../../splashscreen/TESDKHelper": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/libs/lz-string": "lz-string",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gameconfigs/Platform": "Platform",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/LayerMgr": "LayerMgr",
"../models/AdModel": "AdModel",
"../models/ColorVerModel": "ColorVerModel",
"../models/CrossServiceModel": "CrossServiceModel",
"../models/GameSaveModel": "GameSaveModel",
"../models/LoginModel": "LoginModel",
"../models/RTBattleModel": "RTBattleModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/StoreModel": "StoreModel",
"../models/TeamLvFightModel": "TeamLvFightModel",
"../models/WeiXinQQModel": "WeiXinQQModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../models/wSocket/WebSocketFactory": "WebSocketFactory",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/CryptoMgr": "CryptoMgr",
"../utils/EvName": "EvName",
"./BattleMgr": "BattleMgr",
"./BundleMgr": "BundleMgr",
"./GSceneMgr": "GSceneMgr",
"./SaveDataMgr": "SaveDataMgr",
"./SoundMgr": "SoundMgr",
"./TimeMgr": "TimeMgr"
} ],