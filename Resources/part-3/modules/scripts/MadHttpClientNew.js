MadHttpClientNew: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73d3dgvYj9NoKImYBajewpS", "MadHttpClientNew");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MadHttpClientNew = void 0;
var r = t("../gameconfigs/AppData"), a = t("../core/libs/lz-string"), s = t("../utils/CryptoMgr"), l = t("./HttpClient"), c = t("../models/vos/RoleBaseInfo"), p = t("../mgrs/LocalStorageMgr"), h = t("../models/UserModel"), u = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getServerUrl = function() {
return Number.isNaN(Number(this.port)) ? this.getSelectedHttpUrl() + "/" + this.port + "/" : this.getSelectedHttpUrl() + ":" + this.port + "/";
};
e.prototype.getPostData = function(t) {
var e = t[0], o = t[1], i = e.split(".");
o.web = !1;
o.clientVersion = {};
var n = "android";
cc.sys.platform != cc.sys.BYTEDANCE_GAME && cc.sys.os !== cc.sys.OS_IOS || (n = "iphone");
o.clientVersion[n] = r.version;
o.NeedUpdateVersion = r.pkgVersion;
o.userAccount = c.RoleBaseInfo.userAccount;
o.roleID = c.RoleBaseInfo.roleID;
var l = p.LocalStorageMgr.getItem("madHeroFlag");
o.loginFlag = null == l ? "1" : l;
try {
o.inGameTime = h.UserModel.entity.totalGameTime.gameTime;
} catch (t) {
o.inGameTime = 0;
}
o.nonce = Date.now() + Math.random().toString(36).substr(2, 8);
o.userAccount = c.RoleBaseInfo.userAccount;
var u = {
mod: i[0],
do: i[1],
p: o
}, f = JSON.stringify(u);
f = a.compressToBase64(f);
return s.encrypt(f, this.ckey, this.civ, 1).toString();
};
return e;
}(l.HttpClient);
o.MadHttpClientNew = u;
cc._RF.pop();
}, {
"../core/libs/lz-string": "lz-string",
"../gameconfigs/AppData": "AppData",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../models/UserModel": "UserModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../utils/CryptoMgr": "CryptoMgr",
"./HttpClient": "HttpClient"
} ],