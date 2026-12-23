startscreen: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "ad361LEuwJBYrSfUuCwIYib", "startscreen");
var r, n = this && this.__extends || (r = function(e, t) {
return (r = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(e, t) {
e.__proto__ = t;
} || function(e, t) {
for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
})(e, t);
}, function(e, t) {
r(e, t);
function i() {
this.constructor = e;
}
e.prototype = null === t ? Object.create(t) : (i.prototype = t.prototype, new i());
}), a = this && this.__decorate || function(e, t, i, r) {
var n, a = arguments.length, s = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, r); else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (a < 3 ? n(s) : a > 3 ? n(t, i, s) : n(t, i)) || s);
return a > 3 && s && Object.defineProperty(t, i, s), s;
};
Object.defineProperty(i, "__esModule", {
value: !0
});
i.Startscreen = void 0;
var s = e("./TESDKHelper"), o = e("./UpdateMgr"), c = cc._decorator, f = c.ccclass, h = c.property, u = function(e) {
n(t, e);
function t() {
var t = null !== e && e.apply(this, arguments) || this;
t.percentage = null;
t.msgLabel = null;
t.rebootPanel = null;
t.restartBtn = null;
t.forceUpdatePanel = null;
t.hotfixEnabled = !1;
t.logoSceneName = "gamelogo";
t.pkgVer = "";
t.forceUpdateUrl = "";
t.gconfig = null;
t.hfixUrl = "";
t.verificationRqd = !0;
t.pkgName = "";
t.updateMgr = null;
t.isEn = !1;
t.currentIndex = 0;
t.pollingNum = 0;
return t;
}
i = t;
t.prototype.onLoad = function() {
this.restartBtn.on("click", function() {
cc.audioEngine.stopAll();
cc.game.restart();
}, this);
};
t.prototype.start = function() {
var e = this;
cc.macro.ENABLE_MULTI_TOUCH = !1;
cc.macro.CLEANUP_IMAGE_CACHE = !0;
cc.dynamicAtlasManager.enabled = !1;
console.log("search paths>>>>" + JSON.stringify(jsb.fileUtils.getSearchPaths()));
var t = new Promise(function(e, t) {
cc.assetManager.loadBundle("donttouchme", function(i, r) {
i ? t(i) : e(r);
});
}).then(function(t) {
return new Promise(function(i, r) {
t.load("gameconfigs", cc.JsonAsset, function(n, a) {
if (n) r(n); else {
var o = a.json;
e.gconfig = o;
e.pkgVer = o.pkgv;
var c = 1;
e.isEn ? c = 2 : cc.sys.platform != cc.sys.BYTEDANCE_GAME && cc.sys.platform != cc.sys.WECHAT_GAME && cc.sys.platform != cc.sys.VIVO_GAME || (c = o.WXIosVer ? 0 : 3);
s.TESDKHelper.init(c, o);
i(t);
}
});
});
}).then(function(t) {
return new Promise(function(i, r) {
e.percentage.string = "downloading upgrade file...";
e.tryLoadingUpFile().then(function(n) {
var a = "";
cc.sys.os === cc.sys.OS_IOS ? a = "ios" : cc.sys.os === cc.sys.OS_ANDROID ? a = jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "jsGetPackageName", "()Ljava/lang/String;") : "OpenHarmony" === cc.sys.os && (a = "harmonyos-next");
var s = n[a], o = s ? s.pkgver : "1.0.0";
if (e.pkgVer < o) {
e.forceUpdatePanel.active = !0;
var c = cc.find("Button", e.forceUpdatePanel);
e.forceUpdateUrl = s.url;
c.active = "" != e.forceUpdateUrl;
r("force update");
} else {
if (jsb.fileUtils.isFileExist("project.manifest")) {
var f = JSON.parse(jsb.fileUtils.getStringFromFile("project.manifest"));
if (Number(f.version) < Number(n.cleanVer)) {
jsb.fileUtils.removeDirectory(e.storagePath);
jsb.fileUtils.removeDirectory(e.storagePath + "_temp");
}
}
e.verificationRqd = n.verificationReqd;
e.pkgName = n.pkgName;
t.load("project", cc.Asset, function(e, t) {
e ? r(e) : i(t);
});
}
}).catch(function(t) {
e.percentage.string = "Failed to load upgrade file!";
r(t);
});
});
}).then(function(t) {
e.percentage.string = "Checking for updates...";
return new Promise(function(r, n) {
i.hotUpdateUrl = e.hfixUrl + e.pkgName + "/";
var a = new o.UpdateMgr(t.nativeUrl, e.storagePath, e.hfixUrl + e.pkgName + "/", function(t) {
switch (t) {
case o.UpdateOverState.FAILED:
n("update failed");
break;

case o.UpdateOverState.SUCCEED_TO_REBOOT:
e.rebootPanel.active = !0;
break;

default:
r();
}
});
e.updateMgr = a;
a.displayLabel = e.percentage;
a.msgLabel = e.msgLabel;
a.verificationRequired = e.verificationRqd;
a.checkUpdate();
});
}).then(function() {
e.updateMgr = null;
return new Promise(function(e, t) {
cc.assetManager.loadBundle("common", function(i) {
i ? t(i) : e();
});
});
}).then(function() {
return new Promise(function(t, i) {
cc.assetManager.loadBundle("launchscreen", function(r, n) {
r ? i(r) : n.loadScene(e.logoSceneName, function(e, i) {
t(i);
});
});
});
}), r = new Promise(function(t) {
e.scheduleOnce(function() {
t();
}, 2);
});
Promise.all([ t, r ]).then(function(e) {
cc.director.runScene(e[0]);
}).catch(function(e) {
console.log(e);
e instanceof Error && console.log(e.stack);
});
};
Object.defineProperty(t.prototype, "storagePath", {
get: function() {
return (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "/") + "hotfix/";
},
enumerable: !1,
configurable: !0
});
t.prototype.tryLoadingUpFile = function() {
var e = this;
return new Promise(function(t, i) {
var r = e.gconfig.hotfixurls[e.gconfig.hID], n = e.gconfig.hentry;
n || (n = "upgrade.json");
if (r.length > 1) {
e.startPolling(r, n);
"" == e.hfixUrl && (e.hfixUrl = r[0]);
} else e.hfixUrl = r[0];
e.loadJson(e.hfixUrl + n).then(function(e) {
t(e);
}).catch(function(a) {
if (r.length < 2) i(a); else {
e.hfixUrl = r[1];
e.loadJson(e.hfixUrl + n).then(function(e) {
t(e);
}).catch(function(e) {
i(e);
});
}
});
});
};
t.prototype.loadJson = function(e) {
return new Promise(function(t, i) {
e += "?v=" + Date.now();
cc.assetManager.loadRemote(e, function(r, n) {
if (r) i(r); else {
var a = n.json;
cc.assetManager.cacheManager && cc.assetManager.cacheManager.removeCache(e);
t(a);
}
});
});
};
t.prototype.onForceUpdateClick = function() {
cc.sys.openURL(this.forceUpdateUrl);
};
t.prototype.startPolling = function(e, t) {
var i = e[this.currentIndex] + t;
this.currentIndex = (this.currentIndex + 1) % e.length;
this.pollingNum++;
var r = new XMLHttpRequest();
r.timeout = 2e3;
var n = this;
r.onreadystatechange = function() {
4 == r.readyState && r.status >= 200 && r.status <= 207 ? n.hfixUrl = i : 4 == r.readyState && 0 == r.status && n.pollingNum <= e.length && n.startPolling(e, t);
};
r.open("GET", i, !0);
r.send(null);
};
var i;
t.hotUpdateUrl = "";
a([ h(cc.Label) ], t.prototype, "percentage", void 0);
a([ h(cc.Label) ], t.prototype, "msgLabel", void 0);
a([ h(cc.Node) ], t.prototype, "rebootPanel", void 0);
a([ h(cc.Node) ], t.prototype, "restartBtn", void 0);
a([ h(cc.Node) ], t.prototype, "forceUpdatePanel", void 0);
a([ h(cc.Boolean) ], t.prototype, "hotfixEnabled", void 0);
a([ h(cc.String) ], t.prototype, "logoSceneName", void 0);
return i = a([ f ], t);
}(cc.Component);
i.Startscreen = u;
cc._RF.pop();
}, {
"./TESDKHelper": "TESDKHelper",
"./UpdateMgr": "UpdateMgr"
} ],
"tdanalytics.mg.cocoscreator.min": [ function(e, t) {
"use strict";
cc._RF.push(t, "79002wUmDRMZqgnhI0P2BV0", "tdanalytics.mg.cocoscreator.min");
function i(e) {
return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
return typeof e;
} : function(e) {
return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
})(e);
}
function r(e, t) {
if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}
function n(e, t) {
for (var i = 0; i < t.length; i++) {
var r = t[i];
r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), 
Object.defineProperty(e, r.key, r);
}
}
function a(e, t, i) {
return t && n(e.prototype, t), i && n(e, i), e;
}
var s = {}, o = Array.prototype, c = Object.prototype, f = o.slice, h = c.toString, u = Object.prototype.hasOwnProperty, d = o.forEach, l = Array.isArray, p = {}, b = [ "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term" ];
s.each = function(e, t, i) {
if (null == e) return !1;
if (d && e.forEach === d) e.forEach(t, i); else if (e.length === +e.length) {
for (var r = 0, n = e.length; r < n; r++) if (r in e && t.call(i, e[r], r, e) === p) return !1;
} else for (var a in e) if (u.call(e, a) && t.call(i, e[a], a, e) === p) return !1;
}, s.extend = function(e) {
return s.each(f.call(arguments, 1), function(t) {
for (var i in t) void 0 !== t[i] && (e[i] = t[i]);
}), e;
}, s.extend2Layers = function(e) {
return s.each(f.call(arguments, 1), function(t) {
for (var i in t) void 0 !== t[i] && (s.isObject(t[i]) && s.isObject(e[i]) ? s.extend(e[i], t[i]) : e[i] = t[i]);
}), e;
}, s.isArray = l || function(e) {
return "[object Array]" === h.call(e);
}, s.isFunction = function(e) {
try {
return "function" == typeof e;
} catch (e) {
return !1;
}
}, s.isPromise = function(e) {
return "[object Promise]" === h.call(e) && null != e;
}, s.isObject = function(e) {
return "[object Object]" === h.call(e) && null != e;
}, s.isEmptyObject = function(e) {
if (s.isObject(e)) {
for (var t in e) if (u.call(e, t)) return !1;
return !0;
}
return !1;
}, s.isUndefined = function(e) {
return void 0 === e;
}, s.isString = function(e) {
return "[object String]" === h.call(e);
}, s.isDate = function(e) {
return "[object Date]" === h.call(e);
}, s.isBoolean = function(e) {
return "[object Boolean]" === h.call(e);
}, s.isNumber = function(e) {
return "[object Number]" === h.call(e) && /[\d\.]+/.test(String(e));
}, s.isJSONString = function(e) {
try {
JSON.parse(e);
} catch (e) {
return !1;
}
return !0;
}, s.decodeURIComponent = function(e) {
var t = "";
try {
t = decodeURIComponent(e);
} catch (i) {
t = e;
}
return t;
}, s.encodeURIComponent = function(e) {
var t = "";
try {
t = encodeURIComponent(e);
} catch (i) {
t = e;
}
return t;
}, s.utf8Encode = function(e) {
for (var t, i = "", r = t = 0, n = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, a = 0; a < n; a++) {
var s = e.charCodeAt(a), o = null;
s < 128 ? t++ : o = 127 < s && s < 2048 ? String.fromCharCode(s >> 6 | 192, 63 & s | 128) : String.fromCharCode(s >> 12 | 224, s >> 6 & 63 | 128, 63 & s | 128), 
null !== o && (r < t && (i += e.substring(r, t)), i += o, r = t = a + 1);
}
return r < t && (i += e.substring(r, e.length)), i;
}, s.base64Encode = function(e) {
var t, i, r, n, a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", o = 0, c = 0, f = "", h = [];
if (!e) return e;
for (e = s.utf8Encode(e); t = (n = e.charCodeAt(o++) << 16 | e.charCodeAt(o++) << 8 | e.charCodeAt(o++)) >> 18 & 63, 
i = n >> 12 & 63, r = n >> 6 & 63, n &= 63, h[c++] = a.charAt(t) + a.charAt(i) + a.charAt(r) + a.charAt(n), 
o < e.length; ) ;
switch (f = h.join(""), e.length % 3) {
case 1:
f = f.slice(0, -2) + "==";
break;

case 2:
f = f.slice(0, -1) + "=";
}
return f;
}, s.encodeDates = function(e) {
return s.each(e, function(t, i) {
if (s.isDate(t)) e[i] = s.formatDate(t); else if (s.isObject(t)) e[i] = s.encodeDates(t); else if (s.isArray(t)) for (var r = 0; r < t.length; r++) s.isDate(t[r]) && (e[i][r] = s.formatDate(t[r]));
}), e;
}, s.formatDate = function(e) {
function t(e) {
return e < 10 ? "0" + e : e;
}
return e.getFullYear() + "-" + t(e.getMonth() + 1) + "-" + t(e.getDate()) + " " + t(e.getHours()) + ":" + t(e.getMinutes()) + ":" + t(e.getSeconds()) + "." + ((i = e.getMilliseconds()) < 100 && 9 < i ? "0" + i : i < 10 ? "00" + i : i);
var i;
}, s.searchObjDate = function(e) {
try {
(s.isObject(e) || s.isArray(e)) && s.each(e, function(t, i) {
s.isObject(t) || s.isArray(t) ? s.searchObjDate(e[i]) : s.isDate(t) && (e[i] = s.formatDate(t));
});
} catch (e) {
g.warn(e);
}
}, s.UUID = function() {
var e = new Date().getTime();
return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e;
}, s.UUIDv4 = function() {
return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
var t = 16 * Math.random() | 0;
return ("x" === e ? t : 3 & t | 8).toString(16);
});
}, s.setMpPlatform = function(e) {
s.mpPlatform = e;
}, s.getMpPlatform = function() {
return s.mpPlatform;
}, s.createExtraHeaders = function() {
return {
"TA-Integration-Type": "MG",
"TA-Integration-Version": "3.0.1",
"TA-Integration-Count": "1",
"TA-Integration-Extra": s.getMpPlatform()
};
}, s.checkAppId = function(e) {
return e.replace(/\s*/g, "");
}, s.checkUrl = function(e) {
return e = e.replace(/\s*/g, ""), s.url("basic", e);
}, s.url = function() {
function e() {
return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/);
}
function t(e, t) {
var i = e.charAt(0);
t = t.split(i);
return i === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1];
}
function i(e, t) {
for (var i, r, n = e.charAt(0), a = t.split("&"), o = [], c = {}, f = e.substring(1), h = 0, u = a.length; h < u; h++) if ("" !== (o = (o = a[h].match(/(.*?)=(.*)/)) || [ a[h], a[h], "" ])[1].replace(/\s/g, "")) {
if (o[2] = (r = o[2] || "", s.decodeURIComponent(r.replace(/\+/g, " "))), f === o[1]) return o[2];
(i = o[1].match(/(.*)\[([0-9]+)\]/)) ? (c[i[1]] = c[i[1]] || [], c[i[1]][i[2]] = o[2]) : c[o[1]] = o[2];
}
return n === e ? c : c[f];
}
return function(r, n) {
var a = {};
if ("tld?" === r) return e();
if (n = n || window.location.toString(), !r) return n;
if (r = r.toString(), n.match(/^mailto:([^/].+)/)) s = n.match(/^mailto:([^/].+)/), 
a.protocol = "mailto", a.email = s[1]; else {
if (n.match(/(.*?)\/#!(.*)/) && (n = (s = n.match(/(.*?)\/#!(.*)/))[1] + s[2]), 
n.match(/(.*?)#(.*)/) && (s = n.match(/(.*?)#(.*)/), a.hash = s[2], n = s[1]), a.hash && r.match(/^#/)) return i(r, a.hash);
if (n.match(/(.*?)\?(.*)/) && (s = n.match(/(.*?)\?(.*)/), a.query = s[2], n = s[1]), 
a.query && r.match(/^\?/)) return i(r, a.query);
if (n.match(/(.*?):?\/\/(.*)/) && (s = n.match(/(.*?):?\/\/(.*)/), a.protocol = s[1].toLowerCase(), 
n = s[2]), n.match(/(.*?)(\/.*)/) && (s = n.match(/(.*?)(\/.*)/), a.path = s[2], 
n = s[1]), a.path = (a.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), 
r.match(/^[-0-9]+$/) && (r = r.replace(/^([^/])/, "/$1")), r.match(/^\//)) return t(r, a.path.substring(1));
if ((s = (s = t("/-1", a.path.substring(1))) && s.match(/(.*?)\.(.*)/)) && (a.file = s[0], 
a.filename = s[1], a.fileext = s[2]), n.match(/(.*):([0-9]+)$/) && (s = n.match(/(.*):([0-9]+)$/), 
a.port = s[2], n = s[1]), n.match(/(.*?)@(.*)/) && (s = n.match(/(.*?)@(.*)/), a.auth = s[1], 
n = s[2]), a.auth && (s = a.auth.match(/(.*):(.*)/), a.user = s ? s[1] : a.auth, 
a.pass = s ? s[2] : void 0), a.hostname = n.toLowerCase(), "." === r.charAt(0)) return t(r, a.hostname);
e() && (s = a.hostname.match(e())) && (a.tld = s[3], a.domain = s[2] ? s[2] + "." + s[3] : void 0, 
a.sub = s[1] || void 0);
var s = a.port ? ":" + a.port : "";
a.protocol = a.protocol || window.location.protocol.replace(":", ""), a.port = a.port || ("https" === a.protocol ? "443" : "80"), 
a.protocol = a.protocol || ("443" === a.port ? "https" : "http"), a.basic = a.protocol + "://" + a.hostname + s;
}
return r in a ? a[r] : "{}" === r ? a : "";
};
}(), s.createString = function(e) {
for (var t = e, i = Math.random().toString(36).substr(2); i.length < t; ) i += Math.random().toString(36).substr(2);
return i.substr(0, e);
}, s.createAesKey = function() {
return s.createString(16);
}, s.generateEncryptyData = function(e, t) {
if (void 0 === t) return e;
var i = t.publicKey, r = t.version;
if (void 0 === i || void 0 === r) return e;
if ("undefined" == typeof CryptoJS || "undefined" == typeof JSEncrypt) return e;
var n = s.createAesKey();
try {
var a = CryptoJS.enc.Utf8.parse(n), o = CryptoJS.enc.Utf8.parse(JSON.stringify(e)), c = s.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7;
a = CryptoJS.AES.encrypt(o, a, {
mode: CryptoJS.mode.ECB,
padding: c
}).toString();
(c = new JSEncrypt()).setPublicKey(i);
return !1 === (c = c.encrypt(n)) ? (g.warn("Encryption failed, return the original data"), 
e) : {
pkv: r,
ekey: c,
payload: a
};
} catch (e) {
g.warn("Encryption failed, return the original data: " + e);
}
return e;
}, s.getUtm = function() {
var e = {};
return s.each(b, function(t) {
try {
var i = s.getQueryParam(location.href, t);
i.length && (e[t] = i);
} catch (t) {
g.warn("get utm fail: " + t);
}
}), JSON.stringify(e);
}, s.getQueryParam = function(e, t) {
t = t.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), e = s.decodeURIComponent(e);
return null === (e = new RegExp("[\\?&]" + t + "=([^&#]*)").exec(e)) || e && "string" != typeof e[1] && e[1].length ? "" : s.decodeURIComponent(e[1]);
}, s.getUtmFromQuery = function(e) {
var t = {};
return s.each(b, function(i) {
e[i] && (t[i] = e[i]);
}), JSON.stringify(t);
}, s.indexOf = function(e, t) {
var i = e.indexOf;
if (i) return i.call(e, t);
for (var r = 0; r < e.length; r++) if (t === e[r]) return r;
return -1;
}, s.checkCalibration = function(e) {
return e;
};
var g = "object" === i(g) ? g : {};
g.info = function() {
if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && g.enabled) try {
return arguments[0] = "[ThinkingData] Info: " + arguments[0], console.log.apply(console, arguments);
} catch (e) {
console.log("[ThinkingData] Info: " + arguments[0]);
}
}, g.warn = function() {
if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && g.enabled) try {
return arguments[0] = "[ThinkingData] Warning: " + arguments[0], console.warn.apply(console, arguments);
} catch (e) {
console.warn("[ThinkingData] Warning: " + arguments[0]);
}
};
var m = function() {
function e() {
r(this, e), this.config = {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_mg"
};
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config;
}
}, {
key: "getStorage",
value: function(e, t, i) {
e = localStorage.getItem(e);
if (!t) return s.isJSONString(e) ? JSON.parse(e) : {};
s.isJSONString(e) ? i(JSON.parse(e)) : i({});
}
}, {
key: "setStorage",
value: function(e, t) {
localStorage.setItem(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
localStorage.removeItem(e);
}
}, {
key: "_setSystemProxy",
value: function(e) {
this._sysCallback = e;
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = {
mp_platform: "web",
system: this._getOs(),
screenWidth: window.screen.width,
screenHeight: window.screen.height,
systemLanguage: navigator.language
};
this._sysCallback && (t = s.extend(t, this._sysCallback(e))), e.success(t), e.complete();
}
}, {
key: "_getOs",
value: function() {
var e = navigator.userAgent;
return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(e) ? "iOS" : /Android/.test(e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? "BlackBerry" : /Mac/i.test(e) ? "MacOS" : /Linux/.test(e) ? "Linux" : /CrOS/.test(e) ? "ChromeOS" : "";
}
}, {
key: "getNetworkType",
value: function(e) {
e.complete();
}
}, {
key: "onNetworkStatusChange",
value: function() {}
}, {
key: "request",
value: function(e) {
var t = {}, i = new XMLHttpRequest();
if (i.open(e.method, e.url), e.header) for (var r in e.header) i.setRequestHeader(r, e.header[r]);
return i.onreadystatechange = function() {
4 === i.readyState && 200 === i.status ? (t.statusCode = 200, s.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), 
e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
}, i.ontimeout = function() {
t.errMsg = "timeout", e.fail(t);
}, i.send(e.data), i;
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
this.instance = e, this.autoTrack = t.autoTrack;
var i = this;
i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function() {
document.hidden ? i.onPageHide(!0) : (i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"));
});
}
}, {
key: "setGlobal",
value: function(e, t) {
window[t] = e;
}
}, {
key: "getAppOptions",
value: function() {}
}, {
key: "showToast",
value: function() {}
}, {
key: "onPageShow",
value: function() {
var e;
this.autoTrack.appShow && (e = {}, s.extend(e, this.autoTrack.properties), s.isFunction(this.autoTrack.callback) && s.extend(e, this.autoTrack.callback("appShow")), 
this.instance._internalTrack("ta_page_show", e));
}
}, {
key: "onPageHide",
value: function(e) {
var t;
this.autoTrack.appHide && (t = {}, s.extend(t, this.autoTrack.properties), s.isFunction(this.autoTrack.callback) && s.extend(t, this.autoTrack.callback("appHide")), 
this.instance._internalTrack("ta_page_hide", t, new Date(), null, e));
}
} ], [ {
key: "createInstance",
value: function() {
return new e();
}
} ]), e;
}(), v = function() {
function e(t, i) {
r(this, e), this.taInstance = t, this.config = i || {}, this.referrer = "Directly open", 
this.config.isPlugin ? (t.App = function() {
App.apply(this, arguments);
}, inension(t.Page)) : (t = App, App = this._initAppExtention(t), t = Page, Page = this._initPageExtension(t));
}
return a(e, [ {
key: "_initPageExtension",
value: function(e) {
var t = this;
return function(i) {
var r = i.onShow, n = i.onShareAppMessage;
return i.onShow = function(e) {
t.onPageShow(), "function" == typeof r && r.call(this, e);
}, "function" == typeof n && (i.onShareAppMessage = function(e) {
e = n.call(this, e);
return t.onPageShare(e);
}), e(i);
};
}
}, {
key: "_initAppExtention",
value: function(e) {
var t = this;
return function(i) {
var r = i.onLaunch, n = i.onShow, a = i.onHide;
return i.onLaunch = function(e) {
t.onAppLaunch(e, this), "function" == typeof r && r.call(this, e);
}, i.onShow = function(e) {
t.onAppShow(e), "function" == typeof n && n.call(this, e);
}, i.onHide = function() {
t.onAppHide(), "function" == typeof a && a.call(this);
}, e(i);
};
}
}, {
key: "onAppLaunch",
value: function(e, t) {
this._setAutoTrackProperties(e), s.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), 
this.config.appLaunch && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), 
e && e.query && (t["#utm"] = s.getUtmFromQuery(e.query)), this.taInstance._internalTrack("ta_mp_launch", t));
}
}, {
key: "onAppShow",
value: function(e) {
var t;
this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(e), 
this.config.appShow && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), 
e && e.query && (t["#utm"] = s.getUtmFromQuery(e.query)), s.extend(t, this.config.properties), 
s.isFunction(this.config.callback) && s.extend(t, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mp_show", t));
}
}, {
key: "onAppHide",
value: function() {
var e;
this.config.appHide && (e = {
"#url_path": this._getCurrentPath()
}, s.extend(e, this.config.properties), s.isFunction(this.config.callback) && s.extend(e, this.config.callback("appHide")), 
this.taInstance._internalTrack("ta_mp_hide", e));
}
}, {
key: "_getCurrentPath",
value: function() {
var e = "Not to get";
try {
var t = getCurrentPages();
e = t[t.length - 1].route;
} catch (e) {
g.info(e);
}
return e;
}
}, {
key: "_setAutoTrackProperties",
value: function(e) {
e = {
"#scene": e.scene
};
this.taInstance._setAutoTrackProperties(e);
}
}, {
key: "_getPath",
value: function(e) {
return "string" == typeof e ? e.replace(/^\//, "") : "Abnormal values";
}
}, {
key: "onPageShare",
value: function(e) {
return this.config.pageShare && this.taInstance._internalTrack("ta_mp_share", {
"#url_path": this._getCurrentPath()
}), s.isObject(e) ? e : {};
}
}, {
key: "onPageShow",
value: function() {
var e, t;
this.config.pageShow && (t = {
"#url_path": (e = this._getCurrentPath()) || "The system did not get a value",
"#referrer": this.referrer
}, this.referrer = e, this.taInstance._internalTrack("ta_mp_view", t));
}
} ]), e;
}(), y = function() {
function e(t, i, n) {
var a = this;
r(this, e), this.taInstance = t, this.config = i || {};
i = n.getLaunchOptionsSync();
this._onShow(i), this.startTracked = !0, n.onShow(function(e) {
a._onShow(e);
}), n.onHide(function() {
var e;
a.startTracked = !1, a.config.appHide && (e = {}, s.extend(e, a.config.properties), 
s.isFunction(a.config.callback) && s.extend(e, a.config.callback("appHide")), a.taInstance._internalTrack("ta_mg_hide", e));
});
}
return a(e, [ {
key: "_onShow",
value: function(e) {
this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), 
e && e.scene && this.taInstance._setAutoTrackProperties({
"#scene": e.scene
}), this.config.appShow && (e = {}, s.extend(e, this.config.properties), s.isFunction(this.config.callback) && s.extend(e, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mg_show", e)));
}
} ]), e;
}(), _ = function() {
function e(t, i, n) {
r(this, e), this.api = t, this.config = i, this._config = n;
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config;
}
}, {
key: "getStorage",
value: function(e, t, i) {
if (!t) {
if ("dd_mp" === this._config.platform) {
var r = this.api.getStorageSync({
key: e
});
return s.isJSONString(r.data) ? JSON.parse(r.data) : {};
}
r = this.api.getStorageSync(e);
return s.isJSONString(r) ? JSON.parse(r) : {};
}
this.api.getStorage({
key: e,
success: function(e) {
e = s.isJSONString(e.data) ? JSON.parse(e.data) : {};
i(e);
},
fail: function() {
g.warn("getStorage faild"), i({});
}
});
}
}, {
key: "setStorage",
value: function(e, t) {
"ali_mp" === this._config.platform || "tb_mp" === this._config.platform || "dd_mp" === this._config.platform ? this.api.setStorageSync({
key: e,
data: t
}) : this.api.setStorageSync(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
s.isFunction(this.api.removeStorage) ? this.api.removeStorage({
key: e
}) : s.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
key: e
});
}
}, {
key: "_getPlatform",
value: function() {
return "";
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = this._config.mpPlatform;
this.api.getSystemInfo({
success: function(i) {
s.isFunction(t) ? i.mp_platform = t(i) : i.mp_platform = t, e.success(i), "wechat" === t && e.complete();
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
s.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
success: function(t) {
e.success(t);
},
complete: function() {
e.complete();
}
}) : (e.success({}), e.complete());
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
s.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({});
}
}, {
key: "request",
value: function(e) {
if ("ali_mp" !== this._config.platform && "dd_mp" !== this._config.platform) return this.api.request(e);
var t = s.extend({}, e);
return t.headers = e.header, t.success = function(t) {
t.statusCode = t.status, e.success(t);
}, t.fail = function(t) {
t.errMsg = t.errorMessage, e.fail(t);
}, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t);
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return s.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new (this._config.mp ? v : y)(e, t.autoTrack, this.api);
}
}, {
key: "setGlobal",
value: function(e, t) {
this._config.mp ? g.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : GameGlobal[t] = e;
}
}, {
key: "getAppOptions",
value: function(e) {
var t = {};
try {
t = this.api.getLaunchOptionsSync();
} catch (e) {
g.warn("Cannot get launch options.");
}
if (s.isFunction(e)) try {
this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e);
} catch (e) {
g.warn("Cannot register onShow callback.");
}
return t;
}
}, {
key: "showToast",
value: function(e) {
var t;
s.isFunction(this.api.showToast) && (t = {
title: e
}, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), 
this.api.showToast(t));
}
} ], [ {
key: "createInstance",
value: function() {
return this._createInstance("R_CURRENT_PLATFORM");
}
}, {
key: "_createInstance",
value: function(t) {
switch (t) {
case "wechat_mp":
return new e(wx, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_wechat"
}, {
mpPlatform: "wechat",
mp: !0,
platform: t
});

case "wechat_mg":
return new e(wx, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_wechat_game"
}, {
mpPlatform: "wechat",
platform: t
});

case "qq_mp":
return new e(qq, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qq"
}, {
mpPlatform: "qq",
mp: !0,
platform: t
});

case "qq_mg":
return new e(qq, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qq_game"
}, {
mpPlatform: "qq",
platform: t
});

case "baidu_mp":
return new e(swan, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_swan"
}, {
mpPlatform: function(e) {
return e.host;
},
mp: !0,
platform: t
});

case "baidu_mg":
return new e(swan, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_swan_game"
}, {
mpPlatform: function(e) {
return e.host;
},
platform: t
});

case "tt_mg":
return new e(tt, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tt_game"
}, {
mpPlatform: function(e) {
return e.appName;
},
platform: t
});

case "tt_mp":
return new e(tt, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tt"
}, {
mpPlatform: function(e) {
return e.appName;
},
mp: !0,
platform: t
});

case "ali_mp":
return new e(my, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_ali"
}, {
mpPlatform: function(e) {
return e.app;
},
mp: !0,
platform: t
});

case "dd_mp":
return new e(dd, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_dd"
}, {
mpPlatform: "dingding",
mp: !0,
platform: t
});

case "bl_mg":
return new e(bl, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_mg"
}, {
mpPlatform: "bilibili",
platform: t
});

case "kuaishou_mp":
return new e(ks, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_kuaishou"
}, {
mpPlatform: "kuaishou",
mp: !0,
platform: t
});

case "qh360_mg":
return new e(qh, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qh360"
}, {
mpPlatform: "qh360",
platform: t
});

case "tb_mp":
return new e(my, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tb"
}, {
mpPlatform: "tb",
mp: !0,
platform: t
});

case "jd_mp":
return new e(jd, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_jd"
}, {
mpPlatform: "jd",
mp: !0,
platform: t
});

case "qh360_mp":
return new e(qh, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qh360"
}, {
mpPlatform: "qh360",
mp: !0,
platform: t
});

case "WEB":
return new m.createInstance();
}
}
} ]), e;
}(), w = function e(t, i) {
var n = this;
r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), 
this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function() {
var e;
n.config.appHide && n.taInstance.timeEvent("ta_mg_hide"), n.config.appShow && (e = {}, 
s.extend(e, n.config.properties), s.isFunction(n.config.callback) && s.extend(e, n.config.callback("appShow")), 
n.taInstance._internalTrack("ta_mg_show"));
}), qg.onHide(function() {
var e;
n.config.appHide && (e = {}, s.extend(e, n.config.properties), s.isFunction(n.config.callback) && s.extend(e, n.config.callback("appHide")), 
n.taInstance._internalTrack("ta_mg_hide"));
});
}, S = function() {
function e() {
r(this, e), this.config = {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_vivo_game",
asyncPersistence: !0
};
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config || {};
}
}, {
key: "getStorage",
value: function(e, t, i) {
if (!t) {
t = qg.getStorageSync({
key: e
});
return s.isJSONString(t) ? JSON.parse(t) : {};
}
qg.getStorage({
key: e,
success: function(e) {
e = s.isJSONString(e) ? JSON.parse(e) : {};
i(e);
},
fail: function() {
i({});
}
});
}
}, {
key: "setStorage",
value: function(e, t) {
qg.setStorage({
key: e,
value: t
});
}
}, {
key: "removeStorage",
value: function(e) {
qg.deleteStorage({
key: e
});
}
}, {
key: "getSystemInfo",
value: function(e) {
qg.getSystemInfo({
success: function(t) {
var i = t, r = [ t.osType, t.osVersionName ].join(" ");
i.brand = t.manufacturer, i.system = r, i.mp_platform = "vivo_qg", e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
qg.getNetworkType({
success: function(t) {
var i = t;
i.networkType = t.type, e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
qg.subscribeNetworkStatus({
callback: function(t) {
var i = t;
i.networkType = t.type, e(i);
}
});
}
}, {
key: "request",
value: function(e) {
return qg.request({
url: e.url,
data: e.data,
method: e.method,
header: e.header,
success: function(t) {
e.success(t);
},
fail: function(t) {
e.fail(t);
}
});
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return new w(e, t.autoTrack);
}
}, {
key: "setGlobal",
value: function(e, t) {
globalThis[t] = e;
}
}, {
key: "getAppOptions",
value: function() {
return {};
}
}, {
key: "showToast",
value: function(e) {
qg.showToast({
message: e,
duration: 0
});
}
} ], [ {
key: "createInstance",
value: function() {
return new e();
}
} ]), e;
}(), k = function e(t, i, n) {
var a = this;
r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && (i = {}, 
s.extend(i, this.config.properties), s.isFunction(this.config.callback) && s.extend(i, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mg_show", i)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), 
n.onShow(function() {
var e;
a.config.appHide && a.taInstance.timeEvent("ta_mg_hide"), a.config.appShow && (e = {}, 
s.extend(e, a.config.properties), s.isFunction(a.config.callback) && s.extend(e, a.config.callback("appShow")), 
a.taInstance._internalTrack("ta_mg_show", e));
}), n.onHide(function() {
var e;
a.config.appHide && (e = {}, s.extend(e, a.config.properties), s.isFunction(a.config.callback) && s.extend(e, a.config.callback("appHide")), 
a.taInstance._internalTrack("ta_mg_hide", e));
});
}, M = function() {
function e(t, i, n) {
r(this, e), this.api = t, this.config = i, this._config = n;
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config || {};
}
}, {
key: "getStorage",
value: function(e, t, i) {
e = localStorage.getItem(e);
if (!t) return s.isJSONString(e) ? JSON.parse(e) : {};
s.isJSONString(e) ? i(JSON.parse(e)) : i({});
}
}, {
key: "setStorage",
value: function(e, t) {
localStorage.setItem(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
localStorage.removeItem(e);
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = this._config.mpPlatform;
this.api.getSystemInfo({
success: function(i) {
i.mp_platform = t, e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
this.api.getNetworkType({
success: function(t) {
e.success(t);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
this.api.onNetworkStatusChange({
callback: function(t) {
e(t);
}
});
}
}, {
key: "request",
value: function(e) {
var t = {}, i = new XMLHttpRequest();
if (i.open(e.method, e.url), e.header) for (var r in e.header) i.setRequestHeader(r, e.header[r]);
return i.onreadystatechange = function() {
4 === i.readyState && 200 === i.status ? (t.statusCode = 200, s.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), 
e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
}, i.ontimeout = function() {
t.errMsg = "timeout", e.fail(t);
}, i.send(e.data), i;
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return new k(e, t.autoTrack, this.api);
}
}, {
key: "setGlobal",
value: function(e, t) {
globalThis[t] = e;
}
}, {
key: "getAppOptions",
value: function() {
return this.api.getLaunchOptionsSync();
}
}, {
key: "showToast",
value: function(e) {
this.api.showToast({
title: e,
icon: "none",
duration: 2e3
});
}
} ], [ {
key: "createInstance",
value: function() {
return this._createInstance("R_CURRENT_PLATFORM");
}
}, {
key: "_createInstance",
value: function(t) {
switch (t) {
case "oppo":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_oppo_game"
}, {
mpPlatform: "oppo_qg"
});

case "huawei":
return new e(hbs, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_huawei_game"
}, {
mpPlatform: "huawei_qg"
});

case "mz":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_mz_game"
}, {
mpPlatform: "mz"
});

case "xiaomi":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg"
}, {
mpPlatform: "xiaomi"
});
}
}
} ]), e;
}(), A = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "createInstance",
value: function() {
var e = Object.freeze({
WECHAT_GAME: 104,
QQ_PLAY: 105,
BAIDU_GAME: 107,
VIVO_GAME: 108,
OPPO_GAME: 109,
HUAWEI_GAME: 110,
XIAOMI_GAME: 111,
BYTEDANCE_GAME: 117,
QTT_GAME: 116,
LINKSURE: 119,
WECHAT_MINI_GAME: "WECHAT_GAME",
BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
OPPO_MINI_GAME: "OPPO_MINI_GAME",
VIVO_MINI_GAME: "VIVO_MINI_GAME",
HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
QTT_MINI_GAME: "QTT_MINI_GAME",
LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME"
});
if (cc.sys.platform === e.WECHAT_GAME || cc.sys.platform === e.WECHAT_MINI_GAME) return _._createInstance("wechat_mg");
if (cc.sys.platform === e.BAIDU_GAME || cc.sys.platform === e.BAIDU_MIN_GAME) return _._createInstance("baidu_mg");
if (cc.sys.platform === e.VIVO_GAME || cc.sys.platform === e.VIVO_MINI_GAME) return S.createInstance();
if (cc.sys.platform === e.QQ_PLAY) return _._createInstance("qq_mg");
if (cc.sys.platform === e.OPPO_GAME || cc.sys.platform === e.OPPO_MINI_GAME) return M._createInstance("oppo");
if (cc.sys.platform === e.HUAWEI_GAME || cc.sys.platform === e.HUAWEI_QUICK_GAME) return M._createInstance("huawei");
if (cc.sys.platform === e.XIAOMI_GAME || cc.sys.platform === e.XIAOMI_QUICK_GAME) return M._createInstance("xiaomi");
if (cc.sys.platform === e.BYTEDANCE_GAME || cc.sys.platform === e.BYTEDANCE_MINI_GAME) return _._createInstance("tt_mg");
var t = m.createInstance();
return t._sysCallback = function() {
return {
system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
};
}, t.getNetworkType = function(e) {
var t = {};
switch (cc.sys.getNetworkType()) {
case cc.sys.NetworkType.LAN:
t.networkType = "WIFI";
break;

case cc.sys.NetworkType.WWAN:
t.networkType = "WWAN";
break;

default:
t.networkType = "NONE";
}
e.success(t), e.complete();
}, t.getSystemInfo = function(e) {
var i = {
mp_platform: cc.sys.platform.toString(),
system: t._getOs(),
screenWidth: window.screen.width,
screenHeight: window.screen.height
};
t._sysCallback && (i = s.extend(i, t._sysCallback(e))), e.success(i), e.complete();
}, t;
}
} ]), e;
}(), I = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "_getCurrentPlatform",
value: function() {
return this.currentPlatform || (this.currentPlatform = A.createInstance());
}
}, {
key: "getConfig",
value: function() {
return this._getCurrentPlatform().getConfig();
}
}, {
key: "getStorage",
value: function(e, t, i) {
return this._getCurrentPlatform().getStorage(e, t, i);
}
}, {
key: "setStorage",
value: function(e, t) {
return this._getCurrentPlatform().setStorage(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
return this._getCurrentPlatform().removeStorage(e);
}
}, {
key: "getSystemInfo",
value: function(e) {
return this._getCurrentPlatform().getSystemInfo(e);
}
}, {
key: "getNetworkType",
value: function(e) {
return this._getCurrentPlatform().getNetworkType(e);
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
this._getCurrentPlatform().onNetworkStatusChange(e);
}
}, {
key: "request",
value: function(e) {
return this._getCurrentPlatform().request(e);
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return this._getCurrentPlatform().initAutoTrackInstance(e, t);
}
}, {
key: "setGlobal",
value: function(e, t) {
e && t && this._getCurrentPlatform().setGlobal(e, t);
}
}, {
key: "getAppOptions",
value: function(e) {
return this._getCurrentPlatform().getAppOptions(e);
}
}, {
key: "showDebugToast",
value: function(e) {
this._getCurrentPlatform().showToast(e);
}
} ]), e;
}(), E = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/, P = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "stripProperties",
value: function(e) {
return s.isObject(e) && s.each(e, function(e, t) {
s.isString(e) || s.isNumber(e) || s.isDate(e) || s.isBoolean(e) || s.isArray(e) || s.isObject(e) || g.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object");
}), e;
}
}, {
key: "_checkPropertiesKey",
value: function(e) {
var t = !0;
return s.each(e, function(e, i) {
E.test(i) || (g.warn("Invalid KEY: " + i), t = !1);
}), t;
}
}, {
key: "event",
value: function(e) {
return !(!s.isString(e) || !E.test(e)) || (g.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), 
!1);
}
}, {
key: "propertyName",
value: function(e) {
return !(!s.isString(e) || !E.test(e)) || (g.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), 
!1);
}
}, {
key: "properties",
value: function(e) {
return this.stripProperties(e), !(e && (s.isObject(e) ? !this._checkPropertiesKey(e) && (g.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 
1) : (g.warn("properties can be none, but it must be an object"), 1)));
}
}, {
key: "propertiesMust",
value: function(e) {
return this.stripProperties(e), void 0 === e || !s.isObject(e) || s.isEmptyObject(e) ? (g.warn("properties must be an object with a value"), 
!1) : !!this._checkPropertiesKey(e) || (g.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 
!1);
}
}, {
key: "userId",
value: function(e) {
return !(!s.isString(e) || !/^.{1,64}$/.test(e)) || (g.warn("The user ID must be a string of less than 64 characters and cannot be null"), 
!1);
}
}, {
key: "userAddProperties",
value: function(e) {
if (!this.propertiesMust(e)) return !1;
for (var t in e) if (!s.isNumber(e[t])) return g.warn("The attributes of userAdd need to be Number"), 
!1;
return !0;
}
}, {
key: "userAppendProperties",
value: function(e) {
if (!this.propertiesMust(e)) return !1;
for (var t in e) if (!s.isArray(e[t])) return g.warn("The attribute of userAppend must be Array"), 
!1;
return !0;
}
} ]), e;
}(), C = function() {
function e(t, i, n, a, o) {
r(this, e), this.data = t, this.serverUrl = i, this.callback = o, this.tryCount = s.isNumber(n) ? n : 1, 
this.timeout = s.isNumber(a) ? a : 3e3, this.taClassName = "HttpTask";
}
return a(e, [ {
key: "run",
value: function() {
var e = this, t = s.createExtraHeaders();
t["content-type"] = "application/json";
var i = I.request({
url: this.serverUrl,
method: "POST",
data: this.data,
header: t,
success: function(t) {
e.onSuccess(t), clearTimeout(r);
},
fail: function(t) {
e.onFailed(t), clearTimeout(r);
}
}), r = setTimeout(function() {
(s.isObject(i) || s.isPromise(i)) && s.isFunction(i.abort) && i.abort();
}, this.timeout);
}
}, {
key: "onSuccess",
value: function(e) {
if (200 === e.statusCode) {
var t;
switch (e.data.code) {
case 0:
t = "success";
break;

case -1:
t = "invalid data";
break;

case -2:
t = "invalid APP ID";
break;

default:
t = "Unknown return code";
}
this.callback({
code: e.data.code,
msg: t
});
} else this.callback({
code: -3,
msg: e.statusCode
});
}
}, {
key: "onFailed",
value: function(e) {
0 < --this.tryCount ? this.run() : this.callback({
code: -3,
msg: e.errMsg
});
}
} ]), e;
}(), x = function() {
function e(t, i, n, a, o, c, f) {
r(this, e), this.data = t, this.serverDebugUrl = i, this.callback = f, this.tryCount = s.isNumber(n) ? n : 1, 
this.timeout = s.isNumber(a) ? a : 3e3, this.dryrun = o, this.deviceId = c, this.taClassName = "HttpTaskDebug";
}
return a(e, [ {
key: "run",
value: function() {
var e = this, t = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])), i = s.createExtraHeaders();
i["content-type"] = "application/x-www-form-urlencoded";
var r = I.request({
url: this.serverDebugUrl,
method: "POST",
data: t,
header: i,
success: function(t) {
e.onSuccess(t), clearTimeout(n);
},
fail: function(t) {
e.onFailed(t), clearTimeout(n);
}
}), n = setTimeout(function() {
(s.isObject(r) || s.isPromise(r)) && s.isFunction(r.abort) && r.abort();
}, this.timeout);
}
}, {
key: "onSuccess",
value: function(e) {
if (200 === e.statusCode) {
var t;
if (0 === e.data.errorLevel) t = "Verify data success."; else if (1 === e.data.errorLevel) {
for (var i = e.data.errorProperties, r = "", n = 0; n < i.length; n++) {
var a = i[n].errorReason;
r = r + " propertyName:" + i[n].propertyName + " errorReasons:" + a + "\n";
}
t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + r;
} else 2 !== e.data.errorLevel && -1 !== e.data.errorLevel || (t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + e.data.errorReasons);
g.info(t), this.callback({
code: e.data.errorLevel,
msg: t
});
} else this.callback({
code: -3,
msg: e.statusCode
});
}
}, {
key: "onFailed",
value: function(e) {
0 < --this.tryCount ? this.run() : this.callback({
code: -3,
msg: e.errMsg
});
}
} ]), e;
}(), O = new (function() {
function e() {
r(this, e), this.items = [], this.isRunning = !1, this.showDebug = !1;
}
return a(e, [ {
key: "enqueue",
value: function(e, t, i, r) {
r = !(3 < arguments.length && void 0 !== r) || r;
var n = this;
t = "debug" === i.debugMode ? new x(e, t, i.maxRetries, i.sendTimeout, 0, i.deviceId, function(e) {
n.isRunning = !1, s.isFunction(i.callback) && i.callback(e), n._runNext(), !1 === n.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (n.showDebug = !0, 
s.isFunction(I.showDebugToast) && I.showDebugToast("The current mode is Debug")));
}) : "debugOnly" === i.debugMode ? new x(e, t, i.maxRetries, i.sendTimeout, 1, i.deviceId, function(e) {
n.isRunning = !1, s.isFunction(i.callback) && i.callback(e), n._runNext(), !1 === n.showDebug && (0 !== e.code && 1 !== e.code && 2 !== e.code || (n.showDebug = !0, 
s.isFunction(I.showDebugToast) && I.showDebugToast("The current mode is debugOnly")));
}) : new C(JSON.stringify(e), t, i.maxRetries, i.sendTimeout, function(e) {
n.isRunning = !1, s.isFunction(i.callback) && i.callback(e), n._runNext();
});
!0 === r ? (this.items.push(t), this._runNext()) : t.run();
}
}, {
key: "_dequeue",
value: function() {
return this.items.shift();
}
}, {
key: "_runNext",
value: function() {
if (0 < this.items.length && !this.isRunning) if (this.isRunning = !0, "HttpTask" !== this.items[0].taClassName) this._dequeue().run(); else {
var e = this.items.splice(0, this.items.length), t = e[0], i = JSON.parse(t.data), r = i["#app_id"], n = [];
n.push(t.callback);
for (var a = 1; a < e.length; a++) {
var s = e[a], o = JSON.parse(s.data);
o["#app_id"] === r && t.serverUrl === s.serverUrl ? (i.data = i.data.concat(o.data), 
n.push(s.callback)) : this.items.push(s);
}
var c = new Date().getTime();
i["#flush_time"] = c, new C(JSON.stringify(i), t.serverUrl, t.tryCount, t.timeout, function(e) {
for (var t in n) Object.hasOwnProperty.call(n, t) && (0, n[t])(e);
}).run();
}
}
} ]), e;
}())(), N = {
name: "thinkingdata",
is_plugin: !1,
maxRetries: 3,
sendTimeout: 3e3,
enablePersistence: !0,
asyncPersistence: !1,
enableLog: !0,
strict: !1,
debugMode: "none",
enableCalibrationTime: !1
}, T = {
properties: {
"#lib": "MG",
"#lib_version": "3.0.1"
},
initDeviceId: function(e) {
s.isString(e) && (this.properties["#device_id"] = e);
},
getSystemInfo: function(e) {
var t = this;
I.onNetworkStatusChange(function(e) {
t.properties["#network_type"] = e.networkType;
}), I.getNetworkType({
success: function(e) {
t.properties["#network_type"] = e.networkType;
},
complete: function() {
I.getSystemInfo({
success: function(e) {
var i = e.system ? e.system.replace(/\s+/g, " ").split(" ") : [];
i = {
"#manufacturer": e.brand,
"#device_model": e.model,
"#screen_width": Number(e.screenWidth),
"#screen_height": Number(e.screenHeight),
"#os": i[0],
"#os_version": i[1],
"#mp_platform": e.mp_platform,
"#system_language": e.systemLanguage
};
s.extend(t.properties, i), s.setMpPlatform(e.mp_platform);
},
complete: function() {
e();
}
});
}
});
}
}, j = function() {
function e(t, i) {
var n = this;
r(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, 
this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, 
this.nameOld = t.persistenceNameOld), t.asyncPersistence ? (this._state = {}, I.getStorage(this.name, !0, function(e) {
s.isEmptyObject(e) ? I.getStorage(n.nameOld, !0, function(e) {
n._state = s.extend2Layers({}, e, n._state), n._init(t, i), n._save();
}) : (n._state = s.extend2Layers({}, e, n._state), n._init(t, i), n._save());
})) : (this._state = I.getStorage(this.name) || {}, s.isEmptyObject(this._state) && (this._state = I.getStorage(this.nameOld) || {}), 
this._init(t, i))) : (this._state = {}, this._init(t, i));
}
return a(e, [ {
key: "_init",
value: function(e, t) {
this.getDistinctId() || this.setDistinctId(s.UUID()), e.isChildInstance || (this.getDeviceId() || this._setDeviceId(s.UUID()), 
T.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == typeof t && t(), 
this._save();
}
}, {
key: "_save",
value: function() {
this.enabled && this.initComplete && I.setStorage(this.name, JSON.stringify(this._state));
}
}, {
key: "_set",
value: function(e, t) {
var r, n = this;
"string" == typeof e ? (r = {})[e] = t : "object" === i(e) && (r = e), s.each(r, function(e, t) {
n._state[t] = e;
}), this._save();
}
}, {
key: "_get",
value: function(e) {
return this._state[e];
}
}, {
key: "setEventTimer",
value: function(e, t) {
var i = this._state.event_timers || {};
i[e] = t, this._set("event_timers", i);
}
}, {
key: "removeEventTimer",
value: function(e) {
var t = (this._state.event_timers || {})[e];
return s.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t;
}
}, {
key: "getDeviceId",
value: function() {
return this._state.device_id;
}
}, {
key: "_setDeviceId",
value: function(e) {
this.getDeviceId() ? g.warn("cannot modify the device id.") : this._set("device_id", e);
}
}, {
key: "getDistinctId",
value: function() {
return this._state.distinct_id;
}
}, {
key: "setDistinctId",
value: function(e) {
this._set("distinct_id", e);
}
}, {
key: "getAccountId",
value: function() {
return this._state.account_id;
}
}, {
key: "setAccountId",
value: function(e) {
this._set("account_id", e);
}
}, {
key: "getSuperProperties",
value: function() {
return this._state.props || {};
}
}, {
key: "setSuperProperties",
value: function(e, t) {
e = t ? e : s.extend(this.getSuperProperties(), e);
this._set("props", e);
}
} ]), e;
}(), R = "tab_tampsdk_", D = function() {
function e(t, i) {
r(this, e), this.config = t, this.ta = i, this.timer = null, this.batchConfig = s.extend({
size: 5,
interval: 5e3,
storageLimit: 200
}, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 
30 < this.batchConfig.size && (this.batchConfig.size = 30), this.tabKey = R + this.config.appId, 
this.storageLimit = this.batchConfig.storageLimit, this.isRequest = !1, this.trackList = [], 
this.needFlush = !1;
}
return a(e, [ {
key: "batchInterval",
value: function() {
var e = this;
e.timer = setTimeout(function() {
e.recycle(), e.send(), clearTimeout(e.timer), e.batchInterval();
}, this.batchConfig.interval);
}
}, {
key: "add",
value: function(e) {
if (this.isRequest) this.trackList.push(e); else {
var t = e, i = "tampsdk_" + this.config.appId + "_" + String(s.UUID());
e = I.getStorage(this.tabKey);
if (s.isArray(e) || (e = []), e.length <= this.storageLimit) e.push(i), I.setStorage(this.tabKey, JSON.stringify(e)), 
I.setStorage(i, JSON.stringify(t)); else {
var r = e.splice(0, 20);
console.log("deleted events data:" + r), e.push(i), I.setStorage(this.tabKey, JSON.stringify(e)), 
I.setStorage(i, JSON.stringify(t));
t = {};
for (var n = [], a = 0; a < r.length; a++) {
var o = I.getStorage(r[a]);
n.push(o);
}
t.data = n, t["#app_id"] = this.config.appId, this.request(t, r);
}
}
}
}, {
key: "flush",
value: function() {
clearTimeout(this.timer), this.send(), this.batchInterval();
}
}, {
key: "send",
value: function() {
if (this.isRequest) this.needFlush = !0; else {
var e = I.getStorage(this.tabKey);
if (e && e.length) {
for (var t = {}, i = [], r = [], n = e.length < this.batchConfig.size ? e.length : this.batchConfig.size, a = 0; a < n; a++) {
var s = I.getStorage(e[a]);
i.push(s), r.push(e[a]);
}
t.data = i, t["#app_id"] = this.config.appId, this.request(t, r);
}
}
}
}, {
key: "request",
value: function(e, t) {
var i = this;
g.info("Flush data: " + JSON.stringify(e)), i.isRequest = !0, O.enqueue(e, this.ta.serverUrl, {
maxRetries: this.config.maxRetries,
sendTimeout: this.config.sendTimeout,
callback: function(e) {
0 === e.code && i.remove(t), i.isRequest = !1;
for (var r = 0; r < i.trackList.length; r++) i.add(i.trackList[r]);
i.trackList = [], i.needFlush && (i.needFlush = !1, i.flush());
},
debugMode: this.config.debugMode,
deviceId: this.ta.getDeviceId()
});
}
}, {
key: "remove",
value: function(e) {
var t = I.getStorage(this.tabKey);
if (t) {
for (var i = 0; i < e.length; i++) {
var r = s.indexOf(t, e[i]);
-1 < r && t.splice(r, 1), I.removeStorage(e[i]);
}
I.setStorage(this.tabKey, JSON.stringify(t));
}
}
}, {
key: "recycle",
value: function() {}
} ]), e;
}(), B = function() {
function e(t) {
r(this, e), t.appId = t.appId ? s.checkAppId(t.appId) : s.checkAppId(t.appid), t.serverUrl = t.serverUrl ? s.checkUrl(t.serverUrl) : s.checkUrl(t.server_url);
var i = s.extend({}, N, I.getConfig());
s.isObject(t) ? this.config = s.extend(i, t) : this.config = i, this._init(this.config);
}
return a(e, [ {
key: "_init",
value: function(e) {
var t = this;
this.name = e.name, this.appId = e.appId || e.appid;
var i = e.serverUrl || e.server_url;
this.serverUrl = i + "/sync_xcx", this.serverDebugUrl = i + "/data_debug", this.configUrl = i + "/config", 
this.autoTrackProperties = {}, this._queue = [], this.updateConfig(this.configUrl, this.appId), 
e.isChildInstance ? this._state = {} : (g.enabled = e.enableLog, this.instances = [], 
this._state = {
getSystemInfo: !1,
initComplete: !1
}, I.setGlobal(this, this.name)), this.store = new j(e, function() {
t.config.asyncPersistence && s.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), 
t._updateState();
}), this.enabled = !s.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), 
this.isOptOut = !!s.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), 
!e.isChildInstance && e.autoTrack && (this.autoTrack = I.initAutoTrackInstance(this, e)), 
void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new D(this.config, this), 
this.batchConsumer.batchInterval());
}
}, {
key: "initSystemInfo",
value: function() {
var e = this;
this.config.isChildInstance || T.getSystemInfo(function() {
e._updateState({
getSystemInfo: !0
});
});
}
}, {
key: "updateConfig",
value: function(e, t) {
var i = this, r = s.createExtraHeaders();
r["content-type"] = "application/json";
var n = I.request({
url: e + "?appid=" + t,
method: "GET",
header: r,
success: function(e) {
s.isUndefined(e) || s.isUndefined(e.data) || (g.info("Get remote config success(" + t + ") :" + JSON.stringify(e.data)), 
s.isUndefined(e.data.data) || (i.config.syncBatchSize = e.data.data.sync_batch_size, 
i.config.syncInterval = e.data.data.sync_interval, i.config.disableEventList = e.data.data.disable_event_list, 
s.isUndefined(e.data.data.secret_key) || (e = e.data.data.secret_key, i.config.secretKey = {
publicKey: e.key,
version: e.version
})));
},
fail: function(e) {
g.info("Get remote config fail(" + t + ") :" + e.errMsg);
}
});
setTimeout(function() {
(s.isObject(n) || s.isPromise(n)) && s.isFunction(n.abort) && n.abort();
}, 3e3);
}
}, {
key: "initInstance",
value: function(t, i) {
if (this.config.isChildInstance) g.warn("initInstance() cannot be called on child instance"); else {
if (s.isString(t) && t !== this.name && s.isUndefined(this[t])) {
i = new e(s.extend({}, this.config, {
enablePersistence: !1,
isChildInstance: !0,
name: t
}, i));
return this[t] = i, this.instances.push(t), this[t]._state = this._state, i;
}
g.warn("initInstance() failed due to the name is invalid: " + t);
}
}
}, {
key: "lightInstance",
value: function(e) {
return this[e];
}
}, {
key: "_setAutoTrackProperties",
value: function(e) {
s.extend(this.autoTrackProperties, e);
}
}, {
key: "init",
value: function() {
if (this.initSystemInfo(), this._state.initComplete) return !1;
this._updateState({
initComplete: !0
}), g.info("TDAnalytics SDK initialize success, AppId = " + this.config.appId + ", ServerUrl = " + this.config.serverUrl + ", Mode = " + this.config.model + ", DeviceId = " + this.getDeviceId() + ", Lib = MG, LibVersion = 3.0.1");
}
}, {
key: "_isReady",
value: function() {
return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete && this.getDeviceId();
}
}, {
key: "_updateState",
value: function(e) {
var t = this;
s.isObject(e) && s.extend(this._state, e), this._onStateChange(), s.each(this.instances, function(e) {
t[e]._onStateChange();
});
}
}, {
key: "_onStateChange",
value: function() {
var e = this;
this._isReady() && this._queue && 0 < this._queue.length && (s.each(this._queue, function(t) {
e[t[0]].apply(e, f.call(t[1]));
}), this._queue = []);
}
}, {
key: "_hasDisabled",
value: function() {
var e = !this.enabled || this.isOptOut;
return e && g.info("SDK is Pause or Stop!"), e;
}
}, {
key: "_sendRequest",
value: function(e, t, i) {
if (!this._hasDisabled()) if (s.isUndefined(this.config.disableEventList) || !this.config.disableEventList.includes(e.eventName)) {
t = s.isDate(t) ? t : new Date();
var r = {
data: [ {
"#type": e.type,
"#time": s.formatDate(t),
"#distinct_id": this.store.getDistinctId()
} ]
};
this.store.getAccountId() && (r.data[0]["#account_id"] = this.store.getAccountId()), 
"track" === e.type || "track_update" === e.type || "track_overwrite" === e.type ? (r.data[0]["#event_name"] = e.eventName, 
"track_update" === e.type || "track_overwrite" === e.type ? r.data[0]["#event_id"] = e.extraId : e.firstCheckId && (r.data[0]["#first_check_id"] = e.firstCheckId), 
r.data[0].properties = s.extend({
"#zone_offset": 0 - t.getTimezoneOffset() / 60
}, T.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), 
t = this.store.removeEventTimer(e.eventName), s.isUndefined(t) || (n = new Date().getTime() - t, 
86400 < (n = parseFloat((n / 1e3).toFixed(3))) ? n = 86400 : n < 0 && (n = 0), r.data[0].properties["#duration"] = n)) : r.data[0].properties = {}, 
s.isObject(e.properties) && !s.isEmptyObject(e.properties) && s.extend(r.data[0].properties, e.properties), 
s.searchObjDate(r.data[0]), 1 < this.config.maxRetries && (r.data[0]["#uuid"] = s.UUIDv4()), 
r["#app_id"] = this.appId, g.info("Tracking data, " + JSON.stringify(r, null, 4));
var n = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl;
if (s.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (r.data[0] = s.generateEncryptyData(r.data[0], this.config.secretKey)), 
this.batchConsumer && "none" === this.config.debugMode && !i) return this.batchConsumer.add(r.data[0]), 
void (s.isFunction(e.onComplete) && e.onComplete({
code: 0,
msg: "success"
}));
i ? (i = new FormData(), "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (i.append("source", "client"), 
i.append("appid", this.appId), i.append("dryRun", "debugOnly" === this.config.debugMode ? 1 : 0), 
i.append("deviceId", this.getDeviceId()), i.append("data", JSON.stringify(r.data[0])), 
navigator.sendBeacon(n, i)) : (i = new Date().getTime(), r["#flush_time"] = i, navigator.sendBeacon(n, JSON.stringify(r))), 
s.isFunction(e.onComplete) && e.onComplete({
statusCode: 200
})) : O.enqueue(r, n, {
maxRetries: this.config.maxRetries,
sendTimeout: this.config.sendTimeout,
callback: e.onComplete,
debugMode: this.config.debugMode,
deviceId: this.getDeviceId()
});
} else g.info("Disabled Event : " + e.eventName);
}
}, {
key: "_isObjectParams",
value: function(e) {
return s.isObject(e) && s.isFunction(e.onComplete);
}
}, {
key: "track",
value: function(e, t, i, r) {
var n;
this._hasDisabled() || (this._isObjectParams(e) && (e = (n = e).eventName, t = n.properties, 
i = n.time, r = n.onComplete), P.event(e) && P.properties(t) || !this.config.strict ? this._internalTrack(e, t, i, r) : s.isFunction(r) && r({
code: -1,
msg: "invalid parameters"
}));
}
}, {
key: "trackUpdate",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventId && (P.event(e.eventName) && P.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = s.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = s.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track_update",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
extraId: e.eventId
}, i)) : this._queue.push([ "trackUpdate", [ e ] ]) : (g.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), 
s.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "trackOverwrite",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventId && (P.event(e.eventName) && P.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = s.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = s.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track_overwrite",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
extraId: e.eventId
}, i)) : this._queue.push([ "trackOverwrite", [ e ] ]) : (g.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), 
s.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "trackFirstEvent",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventName && (P.event(e.eventName) && P.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = s.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = s.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
firstCheckId: e.firstCheckId || this.getDeviceId()
}, i)) : this._queue.push([ "trackFirstEvent", [ e ] ]) : (g.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), 
s.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "_internalTrack",
value: function(e, t, i, r, n) {
var a;
this._hasDisabled() || (a = s.checkCalibration(t, i, this.config.enableCalibrationTime), 
i = s.isDate(i) ? i : new Date(), this._isReady() ? this._sendRequest({
type: "track",
eventName: e,
properties: a,
onComplete: r
}, i, n) : this._queue.push([ "_internalTrack", [ e, t, i, r ] ]));
}
}, {
key: "userSet",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), P.propertiesMust(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_set",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userSet", [ e, t, i ] ])) : (g.warn("calling userSet failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userSetOnce",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), P.propertiesMust(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_setOnce",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userSetOnce", [ e, t, i ] ])) : (g.warn("calling userSetOnce failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userUnset",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(r) && (e = r.property, t = r.time, 
i = r.onComplete), P.propertyName(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? ((r = {})[e] = 0, this._sendRequest({
type: "user_unset",
properties: r,
onComplete: i
}, t)) : this._queue.push([ "userUnset", [ e, i, t ] ])) : (g.warn("calling userUnset failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userDel",
value: function(e, t) {
var i;
this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).time, t = i.onComplete), 
e = s.isDate(e) ? e : new Date(), this._isReady() ? this._sendRequest({
type: "user_del",
onComplete: t
}, e) : this._queue.push([ "userDel", [ e, t ] ]));
}
}, {
key: "userAdd",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), P.userAddProperties(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_add",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userAdd", [ e, t, i ] ])) : (g.warn("calling userAdd failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userAppend",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), P.userAppendProperties(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_append",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userAppend", [ e, t, i ] ])) : (g.warn("calling userAppend failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userUniqAppend",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), P.userAppendProperties(e) || !this.config.strict ? (t = s.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_uniq_append",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userUniqAppend", [ e, t, i ] ])) : (g.warn("calling userAppend failed due to invalid arguments"), 
s.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "flush",
value: function() {
this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush();
}
}, {
key: "authorizeOpenID",
value: function(e) {
this.identify(e);
}
}, {
key: "identify",
value: function(e) {
if (!this._hasDisabled()) {
if ("number" == typeof e) e = String(e); else if ("string" != typeof e) return !1;
this.store.setDistinctId(e), g.info("Setting distinct ID, DistinctId = " + e);
}
}
}, {
key: "getDistinctId",
value: function() {
return this.store.getDistinctId();
}
}, {
key: "login",
value: function(e) {
if (!this._hasDisabled()) {
if ("number" == typeof e) e = String(e); else if ("string" != typeof e) return !1;
this.store.setAccountId(e), g.info("Login SDK, AccountId = " + e);
}
}
}, {
key: "getAccountId",
value: function() {
return this.store.getAccountId();
}
}, {
key: "logout",
value: function() {
this._hasDisabled() || (this.store.setAccountId(null), g.info("Logout SDK"));
}
}, {
key: "setSuperProperties",
value: function(e) {
this._hasDisabled() || (P.propertiesMust(e) || !this.config.strict ? this.store.setSuperProperties(e) : g.warn("setSuperProperties parameter must be a valid property value"));
}
}, {
key: "clearSuperProperties",
value: function() {
this._hasDisabled() || this.store.setSuperProperties({}, !0);
}
}, {
key: "unsetSuperProperty",
value: function(e) {
var t;
this._hasDisabled() || s.isString(e) && (delete (t = this.getSuperProperties())[e], 
this.store.setSuperProperties(t, !0));
}
}, {
key: "getSuperProperties",
value: function() {
return this.store.getSuperProperties();
}
}, {
key: "getPresetProperties",
value: function() {
var e = T.properties, t = {}, i = e["#os"];
t.os = s.isUndefined(i) ? "" : i;
i = e["#screen_width"];
t.screenWidth = s.isUndefined(i) ? 0 : i;
i = e["#screen_height"];
t.screenHeight = s.isUndefined(i) ? 0 : i;
i = e["#network_type"];
t.networkType = s.isUndefined(i) ? "" : i;
i = e["#device_model"];
t.deviceModel = s.isUndefined(i) ? "" : i;
i = e["#os_version"];
t.osVersion = s.isUndefined(i) ? "" : i, t.deviceId = this.getDeviceId();
var r = 0 - new Date().getTimezoneOffset() / 60;
t.zoneOffset = r;
e = e["#manufacturer"];
return t.manufacturer = s.isUndefined(e) ? "" : e, t.toEventPresetProperties = function() {
return {
"#device_model": t.deviceModel,
"#device_id": t.deviceId,
"#screen_width": t.screenWidth,
"#screen_height": t.screenHeight,
"#os": t.os,
"#os_version": t.osVersion,
"#network_type": t.networkType,
"#zone_offset": r,
"#manufacturer": t.manufacturer
};
}, t;
}
}, {
key: "setDynamicSuperProperties",
value: function(e) {
this._hasDisabled() || ("function" == typeof e ? P.properties(e()) || !this.config.strict ? this.dynamicProperties = e : g.warn("A dynamic public property must return a valid property value") : g.warn("setDynamicSuperProperties parameter must be a function type"));
}
}, {
key: "timeEvent",
value: function(e, t) {
this._hasDisabled() || (t = s.isDate(t) ? t : new Date(), this._isReady() ? P.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : g.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push([ "timeEvent", [ e, t ] ]));
}
}, {
key: "getDeviceId",
value: function() {
return T.properties["#device_id"];
}
}, {
key: "enableTracking",
value: function(e) {
this.enabled = e, this.store._set("ta_enabled", e);
}
}, {
key: "optOutTracking",
value: function() {
this.store.setSuperProperties({}, !0), this.store.setDistinctId(s.UUID()), this.store.setAccountId(null), 
this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0);
}
}, {
key: "optOutTrackingAndDeleteUser",
value: function() {
var e = new Date();
this._sendRequest({
type: "user_del"
}, e), this.optOutTracking();
}
}, {
key: "optInTracking",
value: function() {
this.isOptOut = !1, this.store._set("ta_isOptOut", !1);
}
}, {
key: "setTrackStatus",
value: function(e) {
switch (e) {
case "PAUSE":
this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
break;

case "STOP":
this.eventSaveOnly = !1, this.optOutTracking(!0);
break;

case "SAVE_ONLY":
break;

case "NORMAL":
default:
this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0);
}
g.info("Change Status to " + e);
}
} ]), e;
}(), L = {
name: "thinkingdata",
enableLog: !0,
enableNative: !1
}, U = function() {
function e(t) {
r(this, e), t.appId = t.appId ? s.checkAppId(t.appId) : s.checkAppId(t.appid), t.serverUrl = t.serverUrl ? s.checkUrl(t.serverUrl) : s.checkUrl(t.server_url);
var i = s.extend({}, L, I.getConfig());
s.isObject(t) ? this.config = s.extend(i, t) : this.config = i, this._init(this.config);
}
return a(e, [ {
key: "_isNativePlatform",
value: function() {
return !(!this._isIOS() && !this._isAndroid() || !this.config.enableNative);
}
}, {
key: "_isIOS",
value: function() {
return !(!cc.sys.isNative || "iOS" !== cc.sys.os);
}
}, {
key: "_isAndroid",
value: function() {
return !(!cc.sys.isNative || "Android" !== cc.sys.os);
}
}, {
key: "_init",
value: function(e) {
this.name = e.name, this.appId = e.appId || e.appid, this._isNativePlatform() ? (this.initInstanceForNative(e), 
this._readStorage(e)) : this.taJs = new ThinkingAnalyticsAPIForJS(e);
}
}, {
key: "_readStorage",
value: function(e) {
var t = this, i = e.persistenceName, r = e.persistenceNameOld;
e.isChildInstance && (i = e.persistenceName + "_" + e.name, r = e.persistenceNameOld + "_" + e.name), 
this._state = I.getStorage(i) || {}, s.isEmptyObject(this._state) && (this._state = I.getStorage(r) || {}), 
s.isEmptyObject(this._state) ? I.getStorage(i, !0, function(e) {
s.isEmptyObject(e) ? I.getStorage(r, !0, function(e) {
t._state = s.extend2Layers({}, e, t._state);
}) : t._state = s.extend2Layers({}, e, t._state), t._state.distinct_id && t.identifyForNative(t._state.distinct_id), 
t._state.account_id && t.loginForNative(t._state.account_id);
}) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), 
this._state.account_id && this.loginForNative(this._state.account_id));
}
}, {
key: "initInstance",
value: function(e, t) {
return this._isNativePlatform() ? s.isUndefined(t) ? this[e] = new ThinkingAnalyticsAPI(this.config) : this[e] = new ThinkingAnalyticsAPI(t) : this[e] = this.taJs.initInstance(e, t), 
this[e];
}
}, {
key: "lightInstance",
value: function() {
return this._isNativePlatform() ? this.lightInstanceForNative(this.appId) : this;
}
}, {
key: "init",
value: function() {
if (this._isNativePlatform()) {
var e = window, t = this;
return e.__autoTrackCallback = function(e) {
if (s.isFunction(t.config.autoTrack.callback)) {
e = t.config.autoTrack.callback(e);
return JSON.stringify(e);
}
return "{}";
}, void this.startThinkingAnalyticsForNative(this.appId);
}
this.taJs.init();
}
}, {
key: "track",
value: function(e, t, i, r) {
this._isNativePlatform() ? this.trackForNative(e, t, i, this.appId) : this.taJs.track(e, t, i, r);
}
}, {
key: "trackUpdate",
value: function(e) {
this._isNativePlatform() ? this.trackUpdateForNative(e, this.appId) : this.taJs.trackUpdate(e);
}
}, {
key: "trackOverwrite",
value: function(e) {
this._isNativePlatform() ? this.trackOverwriteForNative(e, this.appId) : this.taJs.trackOverwrite(e);
}
}, {
key: "trackFirstEvent",
value: function(e) {
this._isNativePlatform() ? this.trackFirstEventForNative(e, this.appId) : this.taJs.trackFirstEvent(e);
}
}, {
key: "userSet",
value: function(e, t, i) {
this._isNativePlatform() ? this.userSetForNative(e, this.appId) : this.taJs.userSet(e, t, i);
}
}, {
key: "userSetOnce",
value: function(e, t, i) {
this._isNativePlatform() ? this.userSetOnceForNative(e, this.appId) : this.taJs.userSetOnce(e, t, i);
}
}, {
key: "userUnset",
value: function(e, t, i) {
this._isNativePlatform() ? this.userUnsetForNative(e, this.appId) : this.taJs.userUnset(e, t, i);
}
}, {
key: "userDel",
value: function(e, t) {
this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(e, t);
}
}, {
key: "userAdd",
value: function(e, t, i) {
this._isNativePlatform() ? this.userAddForNative(e, this.appId) : this.taJs.userAdd(e, t, i);
}
}, {
key: "userAppend",
value: function(e, t, i) {
this._isNativePlatform() ? this.userAppendForNative(e, this.appId) : this.taJs.userAppend(e, t, i);
}
}, {
key: "userUniqAppend",
value: function(e, t, i) {
this._isNativePlatform() ? this.userUniqAppendForNative(e, this.appId) : this.taJs.userUniqAppend(e, t, i);
}
}, {
key: "flush",
value: function() {
this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush();
}
}, {
key: "authorizeOpenID",
value: function(e) {
this.identify(e);
}
}, {
key: "identify",
value: function(e) {
this._isNativePlatform() ? this.identifyForNative(e, this.appId) : this.taJs.identify(e);
}
}, {
key: "getDistinctId",
value: function() {
return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId();
}
}, {
key: "login",
value: function(e) {
this._isNativePlatform() ? this.loginForNative(e, this.appId) : this.taJs.login(e);
}
}, {
key: "getAccountId",
value: function() {
return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId();
}
}, {
key: "logout",
value: function() {
this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout();
}
}, {
key: "setSuperProperties",
value: function(e) {
this._isNativePlatform() ? this.setSuperPropertiesForNative(e, this.appId) : this.taJs.setSuperProperties(e);
}
}, {
key: "clearSuperProperties",
value: function() {
this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties();
}
}, {
key: "unsetSuperProperty",
value: function(e) {
this._isNativePlatform() ? this.unsetSuperPropertyForNative(e, this.appId) : this.taJs.unsetSuperProperty(e);
}
}, {
key: "getSuperProperties",
value: function() {
return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties();
}
}, {
key: "getPresetProperties",
value: function() {
if (this._isNativePlatform()) {
var e = this.getPresetPropertiesForNative(this.appId), t = {}, i = e["#os"];
t.os = s.isUndefined(i) ? "" : i;
i = e["#screen_width"];
t.screenWidth = s.isUndefined(i) ? 0 : i;
i = e["#screen_height"];
t.screenHeight = s.isUndefined(i) ? 0 : i;
i = e["#network_type"];
t.networkType = s.isUndefined(i) ? "" : i;
i = e["#device_model"];
t.deviceModel = s.isUndefined(i) ? "" : i;
i = e["#os_version"];
t.osVersion = s.isUndefined(i) ? "" : i, t.deviceId = this.getDeviceId();
var r = 0 - new Date().getTimezoneOffset() / 60;
t.zoneOffset = r;
e = e["#manufacturer"];
return t.manufacturer = s.isUndefined(e) ? "" : e, t.toEventPresetProperties = function() {
return {
"#device_model": t.deviceModel,
"#device_id": t.deviceId,
"#screen_width": t.screenWidth,
"#screen_height": t.screenHeight,
"#os": t.os,
"#os_version": t.osVersion,
"#network_type": t.networkType,
"#zone_offset": r,
"#manufacturer": t.manufacturer
};
}, t;
}
return this.taJs.getPresetProperties();
}
}, {
key: "setDynamicSuperProperties",
value: function(e) {
this._isNativePlatform() ? "function" == typeof e ? (this.dynamicProperties = e, 
window.__dynamicPropertiesForNative = function(t) {
console.log("__dynamicPropertiesForNative: native msg: ", t);
t = e(), t = s.encodeDates(t);
return JSON.stringify(t);
}, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(e);
}
}, {
key: "timeEvent",
value: function(e, t) {
return this._isNativePlatform() ? this.timeEventForNative(e, this.appId) : this.taJs.timeEvent(e, t);
}
}, {
key: "getDeviceId",
value: function() {
return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId();
}
}, {
key: "enableTracking",
value: function(e) {
this._isNativePlatform() ? this.enableTrackingForNative(e, this.appId) : this.taJs.enableTracking(e);
}
}, {
key: "optOutTracking",
value: function() {
this._isNativePlatform() ? this.optOutTrackingForNative(this.appId) : this.taJs.optOutTracking();
}
}, {
key: "optOutTrackingAndDeleteUser",
value: function() {
this._isNativePlatform() ? this.optOutTrackingAndDeleteUserForNative(this.appId) : this.taJs.optOutTrackingAndDeleteUser();
}
}, {
key: "optInTracking",
value: function() {
this._isNativePlatform() ? this.optInTrackingForNative(this.appId) : this.taJs.optInTracking();
}
}, {
key: "setTrackStatus",
value: function(e) {
this._isNativePlatform() ? this.setTrackStatusForNative(e, this.appId) : this.taJs.setTrackStatus(e);
}
}, {
key: "trackForNative",
value: function(e, t, i, r) {
i = s.isDate(i) ? s.formatDate(i) : "";
s.isUndefined(t) && (t = {}), t = s.extend(t, this.dynamicProperties ? this.dynamicProperties() : {}), 
t = s.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t), i, r) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:time:appId:", e, JSON.stringify(t), i, r);
}
}, {
key: "trackUpdateForNative",
value: function(e, t) {
e.properties = s.extend(s.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(e), t);
}
}, {
key: "trackFirstEventForNative",
value: function(e, t) {
e.properties = s.extend(s.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(e), t);
}
}, {
key: "trackOverwriteForNative",
value: function(e, t) {
e.properties = s.extend(s.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(e), t);
}
}, {
key: "timeEventForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", e, t);
}
}, {
key: "loginForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", e, t);
}
}, {
key: "logoutForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", e);
}
}, {
key: "setSuperPropertiesForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(e), t);
}
}, {
key: "getSuperPropertiesForNative",
value: function(e) {
var t = "{}";
return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", e)), 
JSON.parse(t);
}
}, {
key: "unsetSuperPropertyForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", e, t);
}
}, {
key: "clearSuperPropertiesForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", e);
}
}, {
key: "userSetForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(e), t);
}
}, {
key: "userSetOnceForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(e), t);
}
}, {
key: "userAppendForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(e), t);
}
}, {
key: "userUniqAppendForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(e), t);
}
}, {
key: "userAddForNative",
value: function(e, t) {
e = s.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(e), t);
}
}, {
key: "userUnsetForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", e, t);
}
}, {
key: "userDelForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", e);
}
}, {
key: "flushForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", e);
}
}, {
key: "authorizeOpenIDForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "authorizeOpenID:appId:", e, t);
}
}, {
key: "identifyForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", e, t);
}
}, {
key: "initInstanceForNative",
value: function(e) {
this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", "MG", "3.0.1"), 
jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initWithConfig", "(Ljava/lang/String;)V", JSON.stringify(e))) : this._isIOS() && (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", "MG", "3.0.1"), 
jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initWithConfig:", JSON.stringify(e)));
}
}, {
key: "lightInstanceForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:", e) : void 0;
}
}, {
key: "startThinkingAnalyticsForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", e);
}
}, {
key: "setDynamicSuperPropertiesForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setDynamicSuperProperties:appId:", e, t);
}
}, {
key: "getDeviceIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", e) : void 0;
}
}, {
key: "getDistinctIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", e) : void 0;
}
}, {
key: "getAccountIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", e) : void 0;
}
}, {
key: "getPresetPropertiesForNative",
value: function(e) {
var t = "{}";
return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", e)), 
JSON.parse(t);
}
}, {
key: "enableTrackingForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "enableTracking", "(Ljava/lang/String;Ljava/lang/String;)V", e.toString(), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "enableTracking:appId:", e.toString(), t);
}
}, {
key: "optOutTrackingForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTracking:", e);
}
}, {
key: "optOutTrackingAndDeleteUserForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTrackingAndDeleteUser", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTrackingAndDeleteUser:", e);
}
}, {
key: "optInTrackingForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optInTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optInTracking:", e);
}
}, {
key: "setTrackStatusForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", e, t);
}
} ]), e;
}();
window.ThinkingAnalyticsAPI = U, window.ThinkingAnalyticsAPIForJS = B;
var q = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "_shareInstance",
value: function(e) {
return void 0 !== this._instanceMaps[e] ? this._instanceMaps[e] : void 0 !== this._defaultInstance ? this._defaultInstance : void 0;
}
}, {
key: "init",
value: function(e) {
var t = new U(e);
t.init(), void 0 !== t && (void 0 === this._defaultInstance && (this._defaultInstance = t, 
this._instanceMaps = {}), this._instanceMaps[e.appId] = t);
}
}, {
key: "lightInstance",
value: function(e) {
return this._shareInstance(e).lightInstance();
}
}, {
key: "track",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).track(e.eventName, e.properties, e.time, e.onComplete);
}
}, {
key: "trackFirst",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).trackFirstEvent(e);
}
}, {
key: "trackUpdate",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).trackUpdate(e);
}
}, {
key: "trackOverwrite",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).trackOverwrite(e);
}
}, {
key: "timeEvent",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).timeEvent(e.eventName, e.time);
}
}, {
key: "userSet",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userSet(e.properties, e.time, e.onComplete);
}
}, {
key: "userSetOnce",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userSetOnce(e.properties, e.time, e.onComplete);
}
}, {
key: "userUnset",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userUnset(e.property, e.time, e.onComplete);
}
}, {
key: "userAdd",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userAdd(e.properties, e.time, e.onComplete);
}
}, {
key: "userAppend",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userAppend(e.properties, e.time, e.onComplete);
}
}, {
key: "userUniqAppend",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userUniqAppend(e.properties, e.time, e.onComplete);
}
}, {
key: "userDelete",
value: function(e, t) {
e = 0 < arguments.length && void 0 !== e ? e : {}, t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).userDel(e.time, e.onComplete);
}
}, {
key: "setSuperProperties",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).setSuperProperties(e);
}
}, {
key: "unsetSuperProperty",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).unsetSuperProperty(e);
}
}, {
key: "clearSuperProperties",
value: function(e) {
this._shareInstance(e).clearSuperProperties();
}
}, {
key: "getSuperProperties",
value: function(e) {
return this._shareInstance(e).getSuperProperties();
}
}, {
key: "setDynamicSuperProperties",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).setDynamicSuperProperties(e);
}
}, {
key: "getPresetProperties",
value: function(e) {
return this._shareInstance(e).getPresetProperties();
}
}, {
key: "login",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).login(e);
}
}, {
key: "logout",
value: function(e) {
this._shareInstance(e).logout();
}
}, {
key: "setDistinctId",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).identify(e);
}
}, {
key: "getDistinctId",
value: function(e) {
return this._shareInstance(e).getDistinctId();
}
}, {
key: "getSDKVersion",
value: function() {
return "1.0.0";
}
}, {
key: "getDeviceId",
value: function(e) {
return this._shareInstance(e).getDeviceId();
}
}, {
key: "flush",
value: function(e) {
this._shareInstance(e).flush();
}
}, {
key: "setTrackStatus",
value: function(e, t) {
t = 1 < arguments.length && void 0 !== t ? t : "";
this._shareInstance(t).setTrackStatus(e);
}
}, {
key: "ThinkingDataAPI",
value: function() {
return U;
}
} ]), e;
}();
window.TDAnalytics = q, t.exports = q;
cc._RF.pop();
}, {} ],
"thinkingdata.mg.cocoscreator.min": [ function(e, t) {
"use strict";
cc._RF.push(t, "4cfe4N2sLxOr48ttY16GDH0", "thinkingdata.mg.cocoscreator.min");
function i(e) {
return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
return typeof e;
} : function(e) {
return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
})(e);
}
function r(e, t) {
if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}
function n(e, t) {
for (var i = 0; i < t.length; i++) {
var r = t[i];
r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), 
Object.defineProperty(e, o(r.key), r);
}
}
function a(e, t, i) {
return t && n(e.prototype, t), i && n(e, i), Object.defineProperty(e, "prototype", {
writable: !1
}), e;
}
function s(e, t) {
if ("object" != typeof e || null === e) return e;
var i = e[Symbol.toPrimitive];
if (void 0 === i) return ("string" === t ? String : Number)(e);
if ("object" != typeof (i = i.call(e, t || "default"))) return i;
throw new TypeError("@@toPrimitive must return a primitive value.");
}
function o(e) {
return "symbol" == typeof (e = s(e, "string")) ? e : String(e);
}
var c = {}, f = Array.prototype, h = Object.prototype, u = f.slice, d = h.toString, l = Object.prototype.hasOwnProperty, p = f.forEach, b = Array.isArray, g = {}, m = [ "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term" ], v = (c.each = function(e, t, i) {
if (null == e) return !1;
if (p && e.forEach === p) e.forEach(t, i); else if (e.length === +e.length) {
for (var r = 0, n = e.length; r < n; r++) if (r in e && t.call(i, e[r], r, e) === g) return !1;
} else for (var a in e) if (l.call(e, a) && t.call(i, e[a], a, e) === g) return !1;
}, c.extend = function(e) {
return c.each(u.call(arguments, 1), function(t) {
for (var i in t) void 0 !== t[i] && (e[i] = t[i]);
}), e;
}, c.extend2Layers = function(e) {
return c.each(u.call(arguments, 1), function(t) {
for (var i in t) void 0 !== t[i] && (c.isObject(t[i]) && c.isObject(e[i]) ? c.extend(e[i], t[i]) : e[i] = t[i]);
}), e;
}, c.isArray = b || function(e) {
return "[object Array]" === d.call(e);
}, c.isFunction = function(e) {
try {
return "function" == typeof e;
} catch (e) {
return !1;
}
}, c.isPromise = function(e) {
return "[object Promise]" === d.call(e) && null != e;
}, c.isObject = function(e) {
return "[object Object]" === d.call(e) && null != e;
}, c.isEmptyObject = function(e) {
if (c.isObject(e)) {
for (var t in e) if (l.call(e, t)) return !1;
return !0;
}
return !1;
}, c.isUndefined = function(e) {
return void 0 === e;
}, c.isString = function(e) {
return "[object String]" === d.call(e);
}, c.isDate = function(e) {
return "[object Date]" === d.call(e);
}, c.isBoolean = function(e) {
return "[object Boolean]" === d.call(e);
}, c.isNumber = function(e) {
return "[object Number]" === d.call(e) && /[\d\.]+/.test(String(e));
}, c.isJSONString = function(e) {
try {
JSON.parse(e);
} catch (e) {
return !1;
}
return !0;
}, c.decodeURIComponent = function(e) {
var t = "";
try {
t = decodeURIComponent(e);
} catch (i) {
t = e;
}
return t;
}, c.encodeURIComponent = function(e) {
var t = "";
try {
t = encodeURIComponent(e);
} catch (i) {
t = e;
}
return t;
}, c.utf8Encode = function(e) {
for (var t, i = "", r = t = 0, n = (e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, a = 0; a < n; a++) {
var s = e.charCodeAt(a), o = null;
s < 128 ? t++ : o = 127 < s && s < 2048 ? String.fromCharCode(s >> 6 | 192, 63 & s | 128) : String.fromCharCode(s >> 12 | 224, s >> 6 & 63 | 128, 63 & s | 128), 
null !== o && (r < t && (i += e.substring(r, t)), i += o, r = t = a + 1);
}
return r < t && (i += e.substring(r, e.length)), i;
}, c.base64Encode = function(e) {
var t, i, r, n, a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", s = 0, o = 0, f = "", h = [];
if (!e) return e;
for (e = c.utf8Encode(e); t = (n = e.charCodeAt(s++) << 16 | e.charCodeAt(s++) << 8 | e.charCodeAt(s++)) >> 12 & 63, 
i = n >> 6 & 63, r = 63 & n, h[o++] = a.charAt(n >> 18 & 63) + a.charAt(t) + a.charAt(i) + a.charAt(r), 
s < e.length; ) ;
switch (f = h.join(""), e.length % 3) {
case 1:
f = f.slice(0, -2) + "==";
break;

case 2:
f = f.slice(0, -1) + "=";
}
return f;
}, c.encodeDates = function(e) {
return c.each(e, function(t, i) {
if (c.isDate(t)) e[i] = c.formatDate(t); else if (c.isObject(t)) e[i] = c.encodeDates(t); else if (c.isArray(t)) for (var r = 0; r < t.length; r++) c.isDate(t[r]) && (e[i][r] = c.formatDate(t[r]));
}), e;
}, c.formatDate = function(e) {
function t(e) {
return e < 10 ? "0" + e : e;
}
return e.getFullYear() + "-" + t(e.getMonth() + 1) + "-" + t(e.getDate()) + " " + t(e.getHours()) + ":" + t(e.getMinutes()) + ":" + t(e.getSeconds()) + "." + ((e = e.getMilliseconds()) < 100 && 9 < e ? "0" + e : e < 10 ? "00" + e : e);
}, c.searchObjDate = function(e) {
try {
(c.isObject(e) || c.isArray(e)) && c.each(e, function(t, i) {
c.isObject(t) || c.isArray(t) ? c.searchObjDate(e[i]) : c.isDate(t) && (e[i] = c.formatDate(t));
});
} catch (e) {
v.warn(e);
}
}, c.UUID = function() {
var e = new Date().getTime();
return String(Math.random()).replace(".", "").slice(1, 11) + "-" + e;
}, c.UUIDv4 = function() {
return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
var t = 16 * Math.random() | 0;
return ("x" === e ? t : 3 & t | 8).toString(16);
});
}, c.setMpPlatform = function(e) {
c.mpPlatform = e;
}, c.getMpPlatform = function() {
return c.mpPlatform;
}, c.createExtraHeaders = function() {
return {
"TA-Integration-Type": "MG",
"TA-Integration-Version": "2.2.1",
"TA-Integration-Count": "1",
"TA-Integration-Extra": c.getMpPlatform()
};
}, c.checkAppId = function(e) {
return e.replace(/\s*/g, "");
}, c.checkUrl = function(e) {
return e = e.replace(/\s*/g, ""), c.url("basic", e);
}, c.url = function() {
function e() {
return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/);
}
function t(e, t) {
var i = e.charAt(0);
t = t.split(i);
return i === e ? t : t[(e = parseInt(e.substring(1), 10)) < 0 ? t.length + e : e - 1];
}
function i(e, t) {
for (var i, r = e.charAt(0), n = t.split("&"), a = [], s = {}, o = e.substring(1), f = 0, h = n.length; f < h; f++) if ("" !== (a = (a = n[f].match(/(.*?)=(.*)/)) || [ n[f], n[f], "" ])[1].replace(/\s/g, "")) {
if (a[2] = (i = a[2] || "", c.decodeURIComponent(i.replace(/\+/g, " "))), o === a[1]) return a[2];
(i = a[1].match(/(.*)\[([0-9]+)\]/)) ? (s[i[1]] = s[i[1]] || [], s[i[1]][i[2]] = a[2]) : s[a[1]] = a[2];
}
return r === e ? s : s[o];
}
return function(r, n) {
var a, s = {};
if ("tld?" === r) return e();
if (n = n || window.location.toString(), !r) return n;
if (r = r.toString(), n.match(/^mailto:([^/].+)/)) a = n.match(/^mailto:([^/].+)/), 
s.protocol = "mailto", s.email = a[1]; else {
if ((n = n.match(/(.*?)\/#!(.*)/) ? (a = n.match(/(.*?)\/#!(.*)/))[1] + a[2] : n).match(/(.*?)#(.*)/) && (a = n.match(/(.*?)#(.*)/), 
s.hash = a[2], n = a[1]), s.hash && r.match(/^#/)) return i(r, s.hash);
if (n.match(/(.*?)\?(.*)/) && (a = n.match(/(.*?)\?(.*)/), s.query = a[2], n = a[1]), 
s.query && r.match(/^\?/)) return i(r, s.query);
if (n.match(/(.*?):?\/\/(.*)/) && (a = n.match(/(.*?):?\/\/(.*)/), s.protocol = a[1].toLowerCase(), 
n = a[2]), n.match(/(.*?)(\/.*)/) && (a = n.match(/(.*?)(\/.*)/), s.path = a[2], 
n = a[1]), s.path = (s.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), 
(r = r.match(/^[-0-9]+$/) ? r.replace(/^([^/])/, "/$1") : r).match(/^\//)) return t(r, s.path.substring(1));
if ((a = (a = t("/-1", s.path.substring(1))) && a.match(/(.*?)\.(.*)/)) && (s.file = a[0], 
s.filename = a[1], s.fileext = a[2]), n.match(/(.*):([0-9]+)$/) && (a = n.match(/(.*):([0-9]+)$/), 
s.port = a[2], n = a[1]), n.match(/(.*?)@(.*)/) && (a = n.match(/(.*?)@(.*)/), s.auth = a[1], 
n = a[2]), s.auth && (a = s.auth.match(/(.*):(.*)/), s.user = a ? a[1] : s.auth, 
s.pass = a ? a[2] : void 0), s.hostname = n.toLowerCase(), "." === r.charAt(0)) return t(r, s.hostname);
e() && (a = s.hostname.match(e())) && (s.tld = a[3], s.domain = a[2] ? a[2] + "." + a[3] : void 0, 
s.sub = a[1] || void 0);
n = s.port ? ":" + s.port : "";
s.protocol = s.protocol || window.location.protocol.replace(":", ""), s.port = s.port || ("https" === s.protocol ? "443" : "80"), 
s.protocol = s.protocol || ("443" === s.port ? "https" : "http"), s.basic = s.protocol + "://" + s.hostname + n;
}
return r in s ? s[r] : "{}" === r ? s : "";
};
}(), c.createString = function(e) {
for (var t = e, i = Math.random().toString(36).substr(2); i.length < t; ) i += Math.random().toString(36).substr(2);
return i.substr(0, e);
}, c.createAesKey = function() {
return c.createString(16);
}, c.generateEncryptyData = function(e, t) {
if (void 0 !== t) {
var i = t.publicKey;
t = t.version;
if (void 0 !== i && void 0 !== t && "undefined" != typeof CryptoJS && "undefined" != typeof JSEncrypt) {
var r = c.createAesKey();
try {
var n = CryptoJS.enc.Utf8.parse(r), a = CryptoJS.enc.Utf8.parse(JSON.stringify(e)), s = c.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7, o = CryptoJS.AES.encrypt(a, n, {
mode: CryptoJS.mode.ECB,
padding: s
}).toString(), f = new JSEncrypt(), h = (f.setPublicKey(i), f.encrypt(r));
return !1 === h ? (v.warn("Encryption failed, return the original data"), e) : {
pkv: t,
ekey: h,
payload: o
};
} catch (e) {
v.warn("Encryption failed, return the original data: " + e);
}
}
}
return e;
}, c.getUtm = function() {
var e = {};
return c.each(m, function(t) {
try {
var i = c.getQueryParam(location.href, t);
i.length && (e[t] = i);
} catch (t) {
v.warn("get utm fail: " + t);
}
}), JSON.stringify(e);
}, c.getQueryParam = function(e, t) {
t = t.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), e = c.decodeURIComponent(e);
return null === (t = new RegExp("[\\?&]" + t + "=([^&#]*)").exec(e)) || t && "string" != typeof t[1] && t[1].length ? "" : c.decodeURIComponent(t[1]);
}, c.getUtmFromQuery = function(e) {
var t = {};
return c.each(m, function(i) {
e[i] && (t[i] = e[i]);
}), JSON.stringify(t);
}, c.indexOf = function(e, t) {
var i = e.indexOf;
if (i) return i.call(e, t);
for (var r = 0; r < e.length; r++) if (t === e[r]) return r;
return -1;
}, c.checkCalibration = function(e) {
return e;
}, "object" === i(v) ? v : {}), y = (v.info = function() {
if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && v.enabled) try {
return console.log.apply(console, arguments);
} catch (e) {
console.log(arguments[0]);
}
}, v.warn = function() {
if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && v.enabled) try {
return console.warn.apply(console, arguments);
} catch (e) {
console.warn(arguments[0]);
}
}, function() {
function e() {
r(this, e), this.config = {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_mg"
};
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config;
}
}, {
key: "getStorage",
value: function(e, t, i) {
e = localStorage.getItem(e);
if (!t) return c.isJSONString(e) ? JSON.parse(e) : {};
c.isJSONString(e) ? i(JSON.parse(e)) : i({});
}
}, {
key: "setStorage",
value: function(e, t) {
localStorage.setItem(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
localStorage.removeItem(e);
}
}, {
key: "_setSystemProxy",
value: function(e) {
this._sysCallback = e;
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = {
mp_platform: "web",
system: this._getOs(),
screenWidth: window.screen.width,
screenHeight: window.screen.height,
systemLanguage: navigator.language
};
this._sysCallback && (t = c.extend(t, this._sysCallback(e))), e.success(t), e.complete();
}
}, {
key: "_getOs",
value: function() {
var e = navigator.userAgent;
return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(e) ? "iOS" : /Android/.test(e) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(e) ? "BlackBerry" : /Mac/i.test(e) ? "MacOS" : /Linux/.test(e) ? "Linux" : /CrOS/.test(e) ? "ChromeOS" : "";
}
}, {
key: "getNetworkType",
value: function(e) {
e.complete();
}
}, {
key: "onNetworkStatusChange",
value: function() {}
}, {
key: "request",
value: function(e) {
var t = {}, i = new XMLHttpRequest();
if (i.open(e.method, e.url), e.header) for (var r in e.header) i.setRequestHeader(r, e.header[r]);
return i.onreadystatechange = function() {
4 === i.readyState && 200 === i.status ? (t.statusCode = 200, c.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), 
e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
}, i.ontimeout = function() {
t.errMsg = "timeout", e.fail(t);
}, i.send(e.data), i;
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
this.instance = e, this.autoTrack = t.autoTrack;
var i = this;
"onpagehide" in window ? window.onpagehide = function() {
i.onPageHide(!0);
} : window.onbeforeunload = function() {
i.onPageHide(!0);
}, i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"), 
"onvisibilitychange" in document && (document.onvisibilitychange = function() {
document.hidden ? i.onPageHide(!1) : (i.onPageShow(), i.autoTrack.appHide && i.instance.timeEvent("ta_page_hide"));
});
}
}, {
key: "setGlobal",
value: function(e, t) {
window[t] = e;
}
}, {
key: "getAppOptions",
value: function() {}
}, {
key: "showToast",
value: function() {}
}, {
key: "onPageShow",
value: function() {
var e;
this.autoTrack.appShow && (c.extend(e = {}, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(e, this.autoTrack.callback("appShow")), 
this.instance._internalTrack("ta_page_show", e));
}
}, {
key: "onPageHide",
value: function(e) {
var t;
this.autoTrack.appHide && (c.extend(t = {}, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(t, this.autoTrack.callback("appHide")), 
this.instance._internalTrack("ta_page_hide", t, new Date(), null, e));
}
} ], [ {
key: "createInstance",
value: function() {
return new e();
}
} ]), e;
}()), _ = function() {
function e(t, i) {
r(this, e), this.taInstance = t, this.config = i || {}, this.referrer = "Directly open", 
this.config.isPlugin ? (t.App = function() {
App.apply(this, arguments);
}, inension(t.Page)) : (i = App, App = this._initAppExtention(i), t = Page, Page = this._initPageExtension(t));
}
return a(e, [ {
key: "_initPageExtension",
value: function(e) {
var t = this;
return function(i) {
var r = i.onShow, n = i.onShareAppMessage;
return i.onShow = function(e) {
t.onPageShow(), "function" == typeof r && r.call(this, e);
}, "function" == typeof n && (i.onShareAppMessage = function(e) {
e = n.call(this, e);
return t.onPageShare(e);
}), e(i);
};
}
}, {
key: "_initAppExtention",
value: function(e) {
var t = this;
return function(i) {
var r = i.onLaunch, n = i.onShow, a = i.onHide;
return i.onLaunch = function(e) {
t.onAppLaunch(e, this), "function" == typeof r && r.call(this, e);
}, i.onShow = function(e) {
t.onAppShow(e), "function" == typeof n && n.call(this, e);
}, i.onHide = function() {
t.onAppHide(), "function" == typeof a && a.call(this);
}, e(i);
};
}
}, {
key: "onAppLaunch",
value: function(e, t) {
this._setAutoTrackProperties(e), c.isUndefined(t) || (t[this.taInstance.name] = this.taInstance), 
this.config.appLaunch && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), 
e && e.query && (t["#utm"] = c.getUtmFromQuery(e.query)), this.taInstance._internalTrack("ta_mp_launch", t));
}
}, {
key: "onAppShow",
value: function(e) {
var t;
this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(e), 
this.config.appShow && (t = {}, e && e.path && (t["#url_path"] = this._getPath(e.path)), 
e && e.query && (t["#utm"] = c.getUtmFromQuery(e.query)), c.extend(t, this.config.properties), 
c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mp_show", t));
}
}, {
key: "onAppHide",
value: function() {
var e;
this.config.appHide && (e = {
"#url_path": this._getCurrentPath()
}, c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appHide")), 
this.taInstance._internalTrack("ta_mp_hide", e));
}
}, {
key: "_getCurrentPath",
value: function() {
var e = "Not to get";
try {
var t = getCurrentPages();
e = t[t.length - 1].route;
} catch (e) {
v.info(e);
}
return e;
}
}, {
key: "_setAutoTrackProperties",
value: function(e) {
e = {
"#scene": e.scene
};
this.taInstance._setAutoTrackProperties(e);
}
}, {
key: "_getPath",
value: function(e) {
return "string" == typeof e ? e.replace(/^\//, "") : "Abnormal values";
}
}, {
key: "onPageShare",
value: function(e) {
return this.config.pageShare && this.taInstance._internalTrack("ta_mp_share", {
"#url_path": this._getCurrentPath()
}), c.isObject(e) ? e : {};
}
}, {
key: "onPageShow",
value: function() {
var e, t;
this.config.pageShow && (t = {
"#url_path": (e = this._getCurrentPath()) || "The system did not get a value",
"#referrer": this.referrer
}, this.referrer = e, this.taInstance._internalTrack("ta_mp_view", t));
}
} ]), e;
}(), w = function() {
function e(t, i, n) {
var a = this;
t = (r(this, e), this.taInstance = t, this.config = i || {}, n.getLaunchOptionsSync());
this._onShow(t), this.startTracked = !0, n.onShow(function(e) {
a._onShow(e);
}), n.onHide(function() {
var e;
a.startTracked = !1, a.config.appHide && (c.extend(e = {}, a.config.properties), 
c.isFunction(a.config.callback) && c.extend(e, a.config.callback("appHide")), a.taInstance._internalTrack("ta_mg_hide", e));
});
}
return a(e, [ {
key: "_onShow",
value: function(e) {
this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), 
e && e.scene && this.taInstance._setAutoTrackProperties({
"#scene": e.scene
}), this.config.appShow && (c.extend(e = {}, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mg_show", e)));
}
} ]), e;
}(), S = function() {
function e(t, i, n) {
r(this, e), this.api = t, this.config = i, this._config = n;
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config;
}
}, {
key: "getStorage",
value: function(e, t, i) {
if (!t) return "dd_mp" === this._config.platform ? (t = this.api.getStorageSync({
key: e
}), c.isJSONString(t.data) ? JSON.parse(t.data) : {}) : (t = this.api.getStorageSync(e), 
c.isJSONString(t) ? JSON.parse(t) : {});
this.api.getStorage({
key: e,
success: function(e) {
e = c.isJSONString(e.data) ? JSON.parse(e.data) : {};
i(e);
},
fail: function() {
v.warn("getStorage faild"), i({});
}
});
}
}, {
key: "setStorage",
value: function(e, t) {
this.api.setStorage({
key: e,
data: t
});
}
}, {
key: "removeStorage",
value: function(e) {
c.isFunction(this.api.removeStorage) ? this.api.removeStorage({
key: e
}) : c.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
key: e
});
}
}, {
key: "_getPlatform",
value: function() {
return "";
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = this._config.mpPlatform;
this.api.getSystemInfo({
success: function(i) {
c.isFunction(t) ? i.mp_platform = t(i) : i.mp_platform = t, e.success(i), "wechat" === t && e.complete();
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
c.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
success: function(t) {
e.success(t);
},
complete: function() {
e.complete();
}
}) : (e.success({}), e.complete());
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
c.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(e) : e({});
}
}, {
key: "request",
value: function(e) {
var t;
return "ali_mp" === this._config.platform || "dd_mp" === this._config.platform ? ((t = c.extend({}, e)).headers = e.header, 
t.success = function(t) {
t.statusCode = t.status, e.success(t);
}, t.fail = function(t) {
t.errMsg = t.errorMessage, e.fail(t);
}, "dd_mp" === this._config.platform ? this.api.httpRequest(t) : this.api.request(t)) : this.api.request(e);
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return c.isObject(t.autoTrack) && (t.autoTrack.isPlugin = t.is_plugin), new (this._config.mp ? _ : w)(e, t.autoTrack, this.api);
}
}, {
key: "setGlobal",
value: function(e, t) {
this._config.mp ? v.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : GameGlobal[t] = e;
}
}, {
key: "getAppOptions",
value: function(e) {
var t = {};
try {
t = this.api.getLaunchOptionsSync();
} catch (e) {
v.warn("Cannot get launch options.");
}
if (c.isFunction(e)) try {
this._config.mp ? this.api.onAppShow(e) : this.api.onShow(e);
} catch (e) {
v.warn("Cannot register onShow callback.");
}
return t;
}
}, {
key: "showToast",
value: function(e) {
var t;
c.isFunction(this.api.showToast) && (t = {
title: e
}, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (t.content = e), 
this.api.showToast(t));
}
} ], [ {
key: "createInstance",
value: function() {
return this._createInstance("R_CURRENT_PLATFORM");
}
}, {
key: "_createInstance",
value: function(t) {
switch (t) {
case "wechat_mp":
return new e(wx, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_wechat"
}, {
mpPlatform: "wechat",
mp: !0,
platform: t
});

case "wechat_mg":
return new e(wx, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_wechat_game"
}, {
mpPlatform: "wechat",
platform: t
});

case "qq_mp":
return new e(qq, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qq"
}, {
mpPlatform: "qq",
mp: !0,
platform: t
});

case "qq_mg":
return new e(qq, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qq_game"
}, {
mpPlatform: "qq",
platform: t
});

case "baidu_mp":
return new e(swan, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_swan"
}, {
mpPlatform: function(e) {
return e.host;
},
mp: !0,
platform: t
});

case "baidu_mg":
return new e(swan, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_swan_game"
}, {
mpPlatform: function(e) {
return e.host;
},
platform: t
});

case "tt_mg":
return new e(tt, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tt_game"
}, {
mpPlatform: function(e) {
return e.appName;
},
platform: t
});

case "tt_mp":
return new e(tt, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tt"
}, {
mpPlatform: function(e) {
return e.appName;
},
mp: !0,
platform: t
});

case "ali_mp":
return new e(my, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_ali"
}, {
mpPlatform: function(e) {
return e.app;
},
mp: !0,
platform: t
});

case "dd_mp":
return new e(dd, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_dd"
}, {
mpPlatform: "dingding",
mp: !0,
platform: t
});

case "bl_mg":
return new e(bl, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_mg"
}, {
mpPlatform: "bilibili",
platform: t
});

case "kuaishou_mp":
return new e(ks, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_kuaishou"
}, {
mpPlatform: "kuaishou",
mp: !0,
platform: t
});

case "qh360_mg":
return new e(qh, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qh360"
}, {
mpPlatform: "qh360",
platform: t
});

case "tb_mp":
return new e(my, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_tb"
}, {
mpPlatform: "tb",
mp: !0,
platform: t
});

case "jd_mp":
return new e(jd, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_jd"
}, {
mpPlatform: "jd",
mp: !0,
platform: t
});

case "qh360_mp":
return new e(qh, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qh360"
}, {
mpPlatform: "qh360",
mp: !0,
platform: t
});

case "WEB":
return new y.createInstance();
}
}
} ]), e;
}(), k = a(function e(t, i) {
var n = this;
r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), 
this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function() {
var e;
n.config.appHide && n.taInstance.timeEvent("ta_mg_hide"), n.config.appShow && (c.extend(e = {}, n.config.properties), 
c.isFunction(n.config.callback) && c.extend(e, n.config.callback("appShow")), n.taInstance._internalTrack("ta_mg_show"));
}), qg.onHide(function() {
var e;
n.config.appHide && (c.extend(e = {}, n.config.properties), c.isFunction(n.config.callback) && c.extend(e, n.config.callback("appHide")), 
n.taInstance._internalTrack("ta_mg_hide"));
});
}), M = function() {
function e() {
r(this, e), this.config = {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_vivo_game",
asyncPersistence: !0
};
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config || {};
}
}, {
key: "getStorage",
value: function(e, t, i) {
if (!t) return t = qg.getStorageSync({
key: e
}), c.isJSONString(t) ? JSON.parse(t) : {};
qg.getStorage({
key: e,
success: function(e) {
e = c.isJSONString(e) ? JSON.parse(e) : {};
i(e);
},
fail: function() {
i({});
}
});
}
}, {
key: "setStorage",
value: function(e, t) {
qg.setStorage({
key: e,
value: t
});
}
}, {
key: "removeStorage",
value: function(e) {
qg.deleteStorage({
key: e
});
}
}, {
key: "getSystemInfo",
value: function(e) {
qg.getSystemInfo({
success: function(t) {
var i = t, r = [ t.osType, t.osVersionName ].join(" ");
i.brand = t.manufacturer, i.system = r, i.mp_platform = "vivo_qg", e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
qg.getNetworkType({
success: function(t) {
var i = t;
i.networkType = t.type, e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
qg.subscribeNetworkStatus({
callback: function(t) {
var i = t;
i.networkType = t.type, e(i);
}
});
}
}, {
key: "request",
value: function(e) {
return qg.request({
url: e.url,
data: e.data,
method: e.method,
header: e.header,
success: function(t) {
e.success(t);
},
fail: function(t) {
e.fail(t);
}
});
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return new k(e, t.autoTrack);
}
}, {
key: "setGlobal",
value: function(e, t) {
globalThis[t] = e;
}
}, {
key: "getAppOptions",
value: function() {
return {};
}
}, {
key: "showToast",
value: function(e) {
qg.showToast({
message: e,
duration: 0
});
}
} ], [ {
key: "createInstance",
value: function() {
return new e();
}
} ]), e;
}(), A = a(function e(t, i, n) {
var a = this;
r(this, e), this.taInstance = t, this.config = i || {}, this.config.appShow && (c.extend(t = {}, this.config.properties), 
c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appShow")), 
this.taInstance._internalTrack("ta_mg_show", t)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), 
n.onShow(function() {
var e;
a.config.appHide && a.taInstance.timeEvent("ta_mg_hide"), a.config.appShow && (c.extend(e = {}, a.config.properties), 
c.isFunction(a.config.callback) && c.extend(e, a.config.callback("appShow")), a.taInstance._internalTrack("ta_mg_show", e));
}), n.onHide(function() {
var e;
a.config.appHide && (c.extend(e = {}, a.config.properties), c.isFunction(a.config.callback) && c.extend(e, a.config.callback("appHide")), 
a.taInstance._internalTrack("ta_mg_hide", e));
});
}), I = function() {
function e(t, i, n) {
r(this, e), this.api = t, this.config = i, this._config = n;
}
return a(e, [ {
key: "getConfig",
value: function() {
return this.config || {};
}
}, {
key: "getStorage",
value: function(e, t, i) {
e = localStorage.getItem(e);
if (!t) return c.isJSONString(e) ? JSON.parse(e) : {};
c.isJSONString(e) ? i(JSON.parse(e)) : i({});
}
}, {
key: "setStorage",
value: function(e, t) {
localStorage.setItem(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
localStorage.removeItem(e);
}
}, {
key: "getSystemInfo",
value: function(e) {
var t = this._config.mpPlatform;
this.api.getSystemInfo({
success: function(i) {
i.mp_platform = t, e.success(i);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "getNetworkType",
value: function(e) {
this.api.getNetworkType({
success: function(t) {
e.success(t);
},
complete: function() {
e.complete();
}
});
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
this.api.onNetworkStatusChange({
callback: function(t) {
e(t);
}
});
}
}, {
key: "request",
value: function(e) {
var t = {}, i = new XMLHttpRequest();
if (i.open(e.method, e.url), e.header) for (var r in e.header) i.setRequestHeader(r, e.header[r]);
return i.onreadystatechange = function() {
4 === i.readyState && 200 === i.status ? (t.statusCode = 200, c.isJSONString(i.responseText) && (t.data = JSON.parse(i.responseText)), 
e.success(t)) : 200 !== i.status && (t.errMsg = "network error", e.fail(t));
}, i.ontimeout = function() {
t.errMsg = "timeout", e.fail(t);
}, i.send(e.data), i;
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return new A(e, t.autoTrack, this.api);
}
}, {
key: "setGlobal",
value: function(e, t) {
globalThis[t] = e;
}
}, {
key: "getAppOptions",
value: function() {
return this.api.getLaunchOptionsSync();
}
}, {
key: "showToast",
value: function(e) {
this.api.showToast({
title: e,
icon: "none",
duration: 2e3
});
}
} ], [ {
key: "createInstance",
value: function() {
return this._createInstance("R_CURRENT_PLATFORM");
}
}, {
key: "_createInstance",
value: function(t) {
switch (t) {
case "oppo":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_oppo_game"
}, {
mpPlatform: "oppo_qg"
});

case "huawei":
return new e(hbs, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_huawei_game"
}, {
mpPlatform: "huawei_qg"
});

case "mz":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg_mz_game"
}, {
mpPlatform: "mz"
});

case "xiaomi":
return new e(qg, {
persistenceName: "thinkingdata",
persistenceNameOld: "thinkingdata_qg"
}, {
mpPlatform: "xiaomi"
});
}
}
} ]), e;
}(), E = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "createInstance",
value: function() {
var e, t = Object.freeze({
WECHAT_GAME: 104,
QQ_PLAY: 105,
BAIDU_GAME: 107,
VIVO_GAME: 108,
OPPO_GAME: 109,
HUAWEI_GAME: 110,
XIAOMI_GAME: 111,
BYTEDANCE_GAME: 117,
QTT_GAME: 116,
LINKSURE: 119,
WECHAT_MINI_GAME: "WECHAT_GAME",
BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
OPPO_MINI_GAME: "OPPO_MINI_GAME",
VIVO_MINI_GAME: "VIVO_MINI_GAME",
HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
QTT_MINI_GAME: "QTT_MINI_GAME",
LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME"
});
return cc.sys.platform === t.WECHAT_GAME || cc.sys.platform === t.WECHAT_MINI_GAME ? S._createInstance("wechat_mg") : cc.sys.platform === t.BAIDU_GAME || cc.sys.platform === t.BAIDU_MIN_GAME ? S._createInstance("baidu_mg") : cc.sys.platform === t.VIVO_GAME || cc.sys.platform === t.VIVO_MINI_GAME ? M.createInstance() : cc.sys.platform === t.QQ_PLAY ? S._createInstance("qq_mg") : cc.sys.platform === t.OPPO_GAME || cc.sys.platform === t.OPPO_MINI_GAME ? I._createInstance("oppo") : cc.sys.platform === t.HUAWEI_GAME || cc.sys.platform === t.HUAWEI_QUICK_GAME ? I._createInstance("huawei") : cc.sys.platform === t.XIAOMI_GAME || cc.sys.platform === t.XIAOMI_QUICK_GAME ? I._createInstance("xiaomi") : cc.sys.platform === t.BYTEDANCE_GAME || cc.sys.platform === t.BYTEDANCE_MINI_GAME ? S._createInstance("tt_mg") : ((e = y.createInstance())._sysCallback = function() {
return {
system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
};
}, e.getNetworkType = function(e) {
var t = {};
switch (cc.sys.getNetworkType()) {
case cc.sys.NetworkType.LAN:
t.networkType = "WIFI";
break;

case cc.sys.NetworkType.WWAN:
t.networkType = "WWAN";
break;

default:
t.networkType = "NONE";
}
e.success(t), e.complete();
}, e.getSystemInfo = function(t) {
var i = {
mp_platform: cc.sys.platform.toString(),
system: e._getOs(),
screenWidth: window.screen.width,
screenHeight: window.screen.height
};
e._sysCallback && (i = c.extend(i, e._sysCallback(t))), t.success(i), t.complete();
}, e);
}
} ]), e;
}(), P = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "_getCurrentPlatform",
value: function() {
return this.currentPlatform || (this.currentPlatform = E.createInstance());
}
}, {
key: "getConfig",
value: function() {
return this._getCurrentPlatform().getConfig();
}
}, {
key: "getStorage",
value: function(e, t, i) {
return this._getCurrentPlatform().getStorage(e, t, i);
}
}, {
key: "setStorage",
value: function(e, t) {
return this._getCurrentPlatform().setStorage(e, t);
}
}, {
key: "removeStorage",
value: function(e) {
return this._getCurrentPlatform().removeStorage(e);
}
}, {
key: "getSystemInfo",
value: function(e) {
return this._getCurrentPlatform().getSystemInfo(e);
}
}, {
key: "getNetworkType",
value: function(e) {
return this._getCurrentPlatform().getNetworkType(e);
}
}, {
key: "onNetworkStatusChange",
value: function(e) {
this._getCurrentPlatform().onNetworkStatusChange(e);
}
}, {
key: "request",
value: function(e) {
return this._getCurrentPlatform().request(e);
}
}, {
key: "initAutoTrackInstance",
value: function(e, t) {
return this._getCurrentPlatform().initAutoTrackInstance(e, t);
}
}, {
key: "setGlobal",
value: function(e, t) {
e && t && this._getCurrentPlatform().setGlobal(e, t);
}
}, {
key: "getAppOptions",
value: function(e) {
return this._getCurrentPlatform().getAppOptions(e);
}
}, {
key: "showDebugToast",
value: function(e) {
this._getCurrentPlatform().showToast(e);
}
} ]), e;
}(), C = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/, x = function() {
function e() {
r(this, e);
}
return a(e, null, [ {
key: "stripProperties",
value: function(e) {
return c.isObject(e) && c.each(e, function(e, t) {
c.isString(e) || c.isNumber(e) || c.isDate(e) || c.isBoolean(e) || c.isArray(e) || c.isObject(e) || v.warn("Your data -", t, e, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object");
}), e;
}
}, {
key: "_checkPropertiesKey",
value: function(e) {
var t = !0;
return c.each(e, function(e, i) {
C.test(i) || (v.warn("Invalid KEY: " + i), t = !1);
}), t;
}
}, {
key: "event",
value: function(e) {
return !(!c.isString(e) || !C.test(e)) || (v.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + e), 
!1);
}
}, {
key: "propertyName",
value: function(e) {
return !(!c.isString(e) || !C.test(e)) || (v.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + e), 
!1);
}
}, {
key: "properties",
value: function(e) {
return this.stripProperties(e), !(e && (c.isObject(e) ? !this._checkPropertiesKey(e) && (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 
1) : (v.warn("properties can be none, but it must be an object"), 1)));
}
}, {
key: "propertiesMust",
value: function(e) {
return this.stripProperties(e), void 0 === e || !c.isObject(e) || c.isEmptyObject(e) ? (v.warn("properties must be an object with a value"), 
!1) : !!this._checkPropertiesKey(e) || (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 
!1);
}
}, {
key: "userId",
value: function(e) {
return !(!c.isString(e) || !/^.{1,64}$/.test(e)) || (v.warn("The user ID must be a string of less than 64 characters and cannot be null"), 
!1);
}
}, {
key: "userAddProperties",
value: function(e) {
if (!this.propertiesMust(e)) return !1;
for (var t in e) if (!c.isNumber(e[t])) return v.warn("The attributes of userAdd need to be Number"), 
!1;
return !0;
}
}, {
key: "userAppendProperties",
value: function(e) {
if (!this.propertiesMust(e)) return !1;
for (var t in e) if (!c.isArray(e[t])) return v.warn("The attribute of userAppend must be Array"), 
!1;
return !0;
}
} ]), e;
}(), O = function() {
function e(t, i, n, a, s) {
r(this, e), this.data = t, this.serverUrl = i, this.callback = s, this.tryCount = c.isNumber(n) ? n : 1, 
this.timeout = c.isNumber(a) ? a : 3e3, this.taClassName = "HttpTask";
}
return a(e, [ {
key: "run",
value: function() {
var e = this, t = c.createExtraHeaders(), i = (t["content-type"] = "application/json", 
P.request({
url: this.serverUrl,
method: "POST",
data: this.data,
header: t,
success: function(t) {
e.onSuccess(t);
},
fail: function(t) {
e.onFailed(t);
}
}));
setTimeout(function() {
(c.isObject(i) || c.isPromise(i)) && c.isFunction(i.abort) && i.abort();
}, this.timeout);
}
}, {
key: "onSuccess",
value: function(e) {
if (200 === e.statusCode) {
var t;
switch (e.data.code) {
case 0:
t = "success";
break;

case -1:
t = "invalid data";
break;

case -2:
t = "invalid APP ID";
break;

default:
t = "Unknown return code";
}
this.callback({
code: e.data.code,
msg: t
});
} else this.callback({
code: -3,
msg: e.statusCode
});
}
}, {
key: "onFailed",
value: function(e) {
0 < --this.tryCount ? this.run() : this.callback({
code: -3,
msg: e.errMsg
});
}
} ]), e;
}(), N = function() {
function e(t, i, n, a, s, o, f) {
r(this, e), this.data = t, this.serverDebugUrl = i, this.callback = f, this.tryCount = c.isNumber(n) ? n : 1, 
this.timeout = c.isNumber(a) ? a : 3e3, this.dryrun = s, this.deviceId = o, this.taClassName = "HttpTaskDebug";
}
return a(e, [ {
key: "run",
value: function() {
var e = this, t = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])), i = c.createExtraHeaders(), r = (i["content-type"] = "application/x-www-form-urlencoded", 
P.request({
url: this.serverDebugUrl,
method: "POST",
data: t,
header: i,
success: function(t) {
e.onSuccess(t);
},
fail: function(t) {
e.onFailed(t);
}
}));
setTimeout(function() {
(c.isObject(r) || c.isPromise(r)) && c.isFunction(r.abort) && r.abort();
}, this.timeout);
}
}, {
key: "onSuccess",
value: function(e) {
if (200 === e.statusCode) {
var t;
if (0 === e.data.errorLevel) t = "Verify data success."; else if (1 === e.data.errorLevel) {
for (var i = e.data.errorProperties, r = "", n = 0; n < i.length; n++) {
var a = i[n].errorReason;
r = r + " propertyName:" + i[n].propertyName + " errorReasons:" + a + "\n";
}
t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + r;
} else 2 !== e.data.errorLevel && -1 !== e.data.errorLevel || (t = "Debug data error. errorLevel:" + e.data.errorLevel + " reason:" + e.data.errorReasons);
v.info(t), this.callback({
code: e.data.errorLevel,
msg: t
});
} else this.callback({
code: -3,
msg: e.statusCode
});
}
}, {
key: "onFailed",
value: function(e) {
0 < --this.tryCount ? this.run() : this.callback({
code: -3,
msg: e.errMsg
});
}
} ]), e;
}(), T = new (function() {
function e() {
r(this, e), this.items = [], this.isRunning = !1, this.showDebug = !1;
}
return a(e, [ {
key: "enqueue",
value: function(e, t, i) {
var r = !(3 < arguments.length && void 0 !== arguments[3]) || arguments[3], n = this;
e = "debug" === i.debugMode ? new N(e, t, i.maxRetries, i.sendTimeout, 0, i.deviceId, function(e) {
n.isRunning = !1, c.isFunction(i.callback) && i.callback(e), n._runNext(), !1 !== n.showDebug || 0 !== e.code && 1 !== e.code && 2 !== e.code || (n.showDebug = !0, 
c.isFunction(P.showDebugToast) && P.showDebugToast("The current mode is Debug"));
}) : "debugOnly" === i.debugMode ? new N(e, t, i.maxRetries, i.sendTimeout, 1, i.deviceId, function(e) {
n.isRunning = !1, c.isFunction(i.callback) && i.callback(e), n._runNext(), !1 !== n.showDebug || 0 !== e.code && 1 !== e.code && 2 !== e.code || (n.showDebug = !0, 
c.isFunction(P.showDebugToast) && P.showDebugToast("The current mode is debugOnly"));
}) : new O(JSON.stringify(e), t, i.maxRetries, i.sendTimeout, function(e) {
n.isRunning = !1, c.isFunction(i.callback) && i.callback(e), n._runNext();
});
!0 === r ? (this.items.push(e), this._runNext()) : e.run();
}
}, {
key: "_dequeue",
value: function() {
return this.items.shift();
}
}, {
key: "_runNext",
value: function() {
if (0 < this.items.length && !this.isRunning) if (this.isRunning = !0, "HttpTask" !== this.items[0].taClassName) this._dequeue().run(); else {
var e = this.items.splice(0, this.items.length), t = e[0], i = JSON.parse(t.data), r = i["#app_id"], n = [];
n.push(t.callback);
for (var a = 1; a < e.length; a++) {
var s = e[a], o = JSON.parse(s.data);
o["#app_id"] === r && t.serverUrl === s.serverUrl ? (i.data = i.data.concat(o.data), 
n.push(s.callback)) : this.items.push(s);
}
var c = new Date().getTime();
i["#flush_time"] = c, new O(JSON.stringify(i), t.serverUrl, t.tryCount, t.timeout, function(e) {
for (var t in n) Object.hasOwnProperty.call(n, t) && (0, n[t])(e);
}).run();
}
}
} ]), e;
}())(), j = {
name: "thinkingdata",
is_plugin: !1,
maxRetries: 3,
sendTimeout: 3e3,
enablePersistence: !0,
asyncPersistence: !1,
enableLog: !0,
strict: !1,
debugMode: "none",
enableCalibrationTime: !1
}, R = {
properties: {
"#lib": "MG",
"#lib_version": "2.2.1"
},
initDeviceId: function(e) {
c.isString(e) && (this.properties["#device_id"] = e);
},
getSystemInfo: function(e) {
var t = this;
P.onNetworkStatusChange(function(e) {
t.properties["#network_type"] = e.networkType;
}), P.getNetworkType({
success: function(e) {
t.properties["#network_type"] = e.networkType;
},
complete: function() {
P.getSystemInfo({
success: function(e) {
v.info(JSON.stringify(e, null, 4));
var i = e.system ? e.system.replace(/\s+/g, " ").split(" ") : [];
i = {
"#manufacturer": e.brand,
"#device_model": e.model,
"#screen_width": Number(e.screenWidth),
"#screen_height": Number(e.screenHeight),
"#os": i[0],
"#os_version": i[1],
"#mp_platform": e.mp_platform,
"#system_language": e.systemLanguage
};
c.extend(t.properties, i), c.setMpPlatform(e.mp_platform);
},
complete: function() {
e();
}
});
}
});
}
}, D = function() {
function e(t, i) {
var n = this;
r(this, e), this.enabled = t.enablePersistence, this.enabled ? (t.isChildInstance ? (this.name = t.persistenceName + "_" + t.name, 
this.nameOld = t.persistenceNameOld + "_" + t.name) : (this.name = t.persistenceName, 
this.nameOld = t.persistenceNameOld), t.asyncPersistence ? (this._state = {}, P.getStorage(this.name, !0, function(e) {
c.isEmptyObject(e) ? P.getStorage(n.nameOld, !0, function(e) {
n._state = c.extend2Layers({}, e, n._state), n._init(t, i), n._save();
}) : (n._state = c.extend2Layers({}, e, n._state), n._init(t, i), n._save());
})) : (this._state = P.getStorage(this.name) || {}, c.isEmptyObject(this._state) && (this._state = P.getStorage(this.nameOld) || {}), 
this._init(t, i))) : (this._state = {}, this._init(t, i));
}
return a(e, [ {
key: "_init",
value: function(e, t) {
this.getDistinctId() || this.setDistinctId(c.UUID()), e.isChildInstance || (this.getDeviceId() || this._setDeviceId(c.UUID()), 
R.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == typeof t && t(), 
this._save();
}
}, {
key: "_save",
value: function() {
this.enabled && this.initComplete && P.setStorage(this.name, JSON.stringify(this._state));
}
}, {
key: "_set",
value: function(e, t) {
var r, n = this;
"string" == typeof e ? (r = {})[e] = t : "object" === i(e) && (r = e), c.each(r, function(e, t) {
n._state[t] = e;
}), this._save();
}
}, {
key: "_get",
value: function(e) {
return this._state[e];
}
}, {
key: "setEventTimer",
value: function(e, t) {
var i = this._state.event_timers || {};
i[e] = t, this._set("event_timers", i);
}
}, {
key: "removeEventTimer",
value: function(e) {
var t = (this._state.event_timers || {})[e];
return c.isUndefined(t) || (delete this._state.event_timers[e], this._save()), t;
}
}, {
key: "getDeviceId",
value: function() {
return this._state.device_id;
}
}, {
key: "_setDeviceId",
value: function(e) {
this.getDeviceId() ? v.warn("cannot modify the device id.") : this._set("device_id", e);
}
}, {
key: "getDistinctId",
value: function() {
return this._state.distinct_id;
}
}, {
key: "setDistinctId",
value: function(e) {
this._set("distinct_id", e);
}
}, {
key: "getAccountId",
value: function() {
return this._state.account_id;
}
}, {
key: "setAccountId",
value: function(e) {
this._set("account_id", e);
}
}, {
key: "getSuperProperties",
value: function() {
return this._state.props || {};
}
}, {
key: "setSuperProperties",
value: function(e, t) {
t = t ? e : c.extend(this.getSuperProperties(), e);
this._set("props", t);
}
} ]), e;
}(), B = "tab_tampsdk_", L = function() {
function e(t, i) {
r(this, e), this.config = t, this.ta = i, this.timer = null, this.batchConfig = c.extend({
size: 5,
interval: 5e3,
storageLimit: 200
}, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 
30 < this.batchConfig.size && (this.batchConfig.size = 30), this.tabKey = B + this.config.appId, 
this.storageLimit = this.batchConfig.storageLimit;
}
return a(e, [ {
key: "batchInterval",
value: function() {
var e = this;
e.timer = setTimeout(function() {
e.recycle(), e.send(), clearTimeout(e.timer), e.batchInterval();
}, this.batchConfig.interval);
}
}, {
key: "add",
value: function(e) {
var t = "tampsdk_" + this.config.appId + "_" + String(c.UUID()), i = P.getStorage(this.tabKey);
if ((i = c.isArray(i) ? i : []).length <= this.storageLimit) i.push(t), P.setStorage(this.tabKey, JSON.stringify(i)), 
P.setStorage(t, JSON.stringify(e)); else {
for (var r = i.splice(0, 20), n = (i = (console.log("deleted events data:" + r), 
i.push(t), P.setStorage(this.tabKey, JSON.stringify(i)), P.setStorage(t, JSON.stringify(e)), 
{}), []), a = 0; a < r.length; a++) {
var s = P.getStorage(r[a]);
n.push(s);
}
i.data = n, i["#app_id"] = this.config.appId, this.request(i, r);
}
}
}, {
key: "flush",
value: function() {
clearTimeout(this.timer), this.send(), this.batchInterval();
}
}, {
key: "send",
value: function() {
var e = P.getStorage(this.tabKey);
if (e && e.length) {
for (var t = {}, i = [], r = [], n = e.length < this.batchConfig.size ? e.length : this.batchConfig.size, a = 0; a < n; a++) {
var s = P.getStorage(e[a]);
i.push(s), r.push(e[a]);
}
t.data = i, t["#app_id"] = this.config.appId, this.request(t, r);
}
}
}, {
key: "request",
value: function(e, t) {
var i = this;
v.info("flush data: " + JSON.stringify(e)), T.enqueue(e, this.ta.serverUrl, {
maxRetries: this.config.maxRetries,
sendTimeout: this.config.sendTimeout,
callback: function() {
i.remove(t);
},
debugMode: this.config.debugMode,
deviceId: this.ta.getDeviceId()
});
}
}, {
key: "remove",
value: function(e) {
var t = P.getStorage(this.tabKey);
if (t) {
for (var i = 0; i < e.length; i++) {
var r = c.indexOf(t, e[i]);
-1 < r && t.splice(r, 1), P.removeStorage(e[i]);
}
P.setStorage(this.tabKey, JSON.stringify(t));
}
}
}, {
key: "recycle",
value: function() {}
} ]), e;
}(), U = function() {
function e(t) {
r(this, e), t.appId = t.appId ? c.checkAppId(t.appId) : c.checkAppId(t.appid), t.serverUrl = t.serverUrl ? c.checkUrl(t.serverUrl) : c.checkUrl(t.server_url);
var i = c.extend({}, j, P.getConfig());
c.isObject(t) ? this.config = c.extend(i, t) : this.config = i, this._init(this.config);
}
return a(e, [ {
key: "_init",
value: function(e) {
var t = this, i = (this.name = e.name, this.appId = e.appId || e.appid, e.serverUrl || e.server_url);
this.serverUrl = i + "/sync_xcx", this.serverDebugUrl = i + "/data_debug", this.configUrl = i + "/config", 
this.autoTrackProperties = {}, this._queue = [], this.updateConfig(this.configUrl, this.appId), 
e.isChildInstance ? this._state = {} : (v.enabled = e.enableLog, this.instances = [], 
this._state = {
getSystemInfo: !1,
initComplete: !1
}, P.setGlobal(this, this.name)), this.store = new D(e, function() {
t.config.asyncPersistence && c.isFunction(t.config.persistenceComplete) && t.config.persistenceComplete(t), 
t._updateState();
}), this.enabled = !c.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), 
this.isOptOut = !!c.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), 
!e.isChildInstance && e.autoTrack && (this.autoTrack = P.initAutoTrackInstance(this, e)), 
void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new L(this.config, this), 
this.batchConsumer.batchInterval());
}
}, {
key: "initSystemInfo",
value: function() {
var e = this;
this.config.isChildInstance || R.getSystemInfo(function() {
e._updateState({
getSystemInfo: !0
});
});
}
}, {
key: "updateConfig",
value: function(e, t) {
var i = this, r = c.createExtraHeaders(), n = (r["content-type"] = "application/json", 
P.request({
url: e + "?appid=" + t,
method: "GET",
header: r,
success: function(e) {
c.isUndefined(e) || c.isUndefined(e.data) || (v.info("config update success(" + t + ") :" + JSON.stringify(e.data)), 
c.isUndefined(e.data.data)) || (i.config.syncBatchSize = e.data.data.sync_batch_size, 
i.config.syncInterval = e.data.data.sync_interval, i.config.disableEventList = e.data.data.disable_event_list, 
c.isUndefined(e.data.data.secret_key)) || (e = e.data.data.secret_key, i.config.secretKey = {
publicKey: e.key,
version: e.version
});
},
fail: function(e) {
v.info("config update fail(" + t + ") :" + e.errMsg);
}
}));
setTimeout(function() {
(c.isObject(n) || c.isPromise(n)) && c.isFunction(n.abort) && n.abort();
}, 3e3);
}
}, {
key: "initInstance",
value: function(t, i) {
if (!this.config.isChildInstance) return c.isString(t) && t !== this.name && c.isUndefined(this[t]) ? (i = new e(c.extend({}, this.config, {
enablePersistence: !1,
isChildInstance: !0,
name: t
}, i)), this[t] = i, this.instances.push(t), this[t]._state = this._state, i) : void v.warn("initInstance() failed due to the name is invalid: " + t);
v.warn("initInstance() cannot be called on child instance");
}
}, {
key: "lightInstance",
value: function(e) {
return this[e];
}
}, {
key: "_setAutoTrackProperties",
value: function(e) {
c.extend(this.autoTrackProperties, e);
}
}, {
key: "init",
value: function() {
if (this.initSystemInfo(), this._state.initComplete) return !1;
this._updateState({
initComplete: !0
}), v.info("Thinking Analytics SDK initialized successfully with mode: " + this.config.debugMode + ", APP ID : " + this.config.appId + ", server url: " + this.config.serverUrl + ", libversion: 2.2.1");
}
}, {
key: "_isReady",
value: function() {
return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete && this.getDeviceId();
}
}, {
key: "_updateState",
value: function(e) {
var t = this;
c.isObject(e) && c.extend(this._state, e), this._onStateChange(), c.each(this.instances, function(e) {
t[e]._onStateChange();
});
}
}, {
key: "_onStateChange",
value: function() {
var e = this;
this._isReady() && this._queue && 0 < this._queue.length && (c.each(this._queue, function(t) {
e[t[0]].apply(e, u.call(t[1]));
}), this._queue = []);
}
}, {
key: "_hasDisabled",
value: function() {
var e = !this.enabled || this.isOptOut;
return e && v.info("ThinkingData is Pause or Stop!"), e;
}
}, {
key: "_sendRequest",
value: function(e, t, i) {
var r, n;
this._hasDisabled() || (!c.isUndefined(this.config.disableEventList) && this.config.disableEventList.includes(e.eventName) ? v.info("disabled Event : " + e.eventName) : (t = c.isDate(t) ? t : new Date(), 
r = {
data: [ {
"#type": e.type,
"#time": c.formatDate(t),
"#distinct_id": this.store.getDistinctId()
} ]
}, this.store.getAccountId() && (r.data[0]["#account_id"] = this.store.getAccountId()), 
"track" === e.type || "track_update" === e.type || "track_overwrite" === e.type ? (r.data[0]["#event_name"] = e.eventName, 
"track_update" === e.type || "track_overwrite" === e.type ? r.data[0]["#event_id"] = e.extraId : e.firstCheckId && (r.data[0]["#first_check_id"] = e.firstCheckId), 
r.data[0].properties = c.extend({
"#zone_offset": 0 - t.getTimezoneOffset() / 60
}, R.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), 
t = this.store.removeEventTimer(e.eventName), c.isUndefined(t) || (t = new Date().getTime() - t, 
86400 < (t = parseFloat((t / 1e3).toFixed(3))) ? t = 86400 : t < 0 && (t = 0), r.data[0].properties["#duration"] = t)) : r.data[0].properties = {}, 
c.isObject(e.properties) && !c.isEmptyObject(e.properties) && c.extend(r.data[0].properties, e.properties), 
c.searchObjDate(r.data[0]), 1 < this.config.maxRetries && (r.data[0]["#uuid"] = c.UUIDv4()), 
r["#app_id"] = this.appId, v.info(JSON.stringify(r, null, 4)), t = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl, 
c.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (r.data[0] = c.generateEncryptyData(r.data[0], this.config.secretKey)), 
this.batchConsumer && "none" === this.config.debugMode && !i ? (this.batchConsumer.add(r.data[0]), 
c.isFunction(e.onComplete) && e.onComplete({
code: 0,
msg: "success"
})) : i ? (i = new FormData(), "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (i.append("source", "client"), 
i.append("appid", this.appId), i.append("dryRun", "debugOnly" === this.config.debugMode ? 1 : 0), 
i.append("deviceId", this.getDeviceId()), i.append("data", JSON.stringify(r.data[0]))) : (n = c.base64Encode(JSON.stringify(r)), 
i.append("data", n)), navigator.sendBeacon(t, i), c.isFunction(e.onComplete) && e.onComplete({
statusCode: 200
})) : T.enqueue(r, t, {
maxRetries: this.config.maxRetries,
sendTimeout: this.config.sendTimeout,
callback: e.onComplete,
debugMode: this.config.debugMode,
deviceId: this.getDeviceId()
})));
}
}, {
key: "_isObjectParams",
value: function(e) {
return c.isObject(e) && c.isFunction(e.onComplete);
}
}, {
key: "track",
value: function(e, t, i, r) {
var n;
this._hasDisabled() || (this._isObjectParams(e) && (e = (n = e).eventName, t = n.properties, 
i = n.time, r = n.onComplete), x.event(e) && x.properties(t) || !this.config.strict ? this._internalTrack(e, t, i, r) : c.isFunction(r) && r({
code: -1,
msg: "invalid parameters"
}));
}
}, {
key: "trackUpdate",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventId && (x.event(e.eventName) && x.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = c.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track_update",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
extraId: e.eventId
}, i)) : this._queue.push([ "trackUpdate", [ e ] ]) : (v.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), 
c.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "trackOverwrite",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventId && (x.event(e.eventName) && x.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = c.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track_overwrite",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
extraId: e.eventId
}, i)) : this._queue.push([ "trackOverwrite", [ e ] ]) : (v.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), 
c.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "trackFirstEvent",
value: function(e) {
var t, i;
this._hasDisabled() || (e && e.eventName && (x.event(e.eventName) && x.properties(e.properties) || !this.config.strict) ? this._isReady() ? (t = c.checkCalibration(e.properties, e.time, this.config.enableCalibrationTime), 
i = c.isDate(e.time) ? e.time : new Date(), this._sendRequest({
type: "track",
eventName: e.eventName,
properties: t,
onComplete: e.onComplete,
firstCheckId: e.firstCheckId || this.getDeviceId()
}, i)) : this._queue.push([ "trackFirstEvent", [ e ] ]) : (v.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), 
c.isFunction(e.onComplete) && e.onComplete({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "_internalTrack",
value: function(e, t, i, r, n) {
var a;
this._hasDisabled() || (a = c.checkCalibration(t, i, this.config.enableCalibrationTime), 
i = c.isDate(i) ? i : new Date(), this._isReady() ? this._sendRequest({
type: "track",
eventName: e,
properties: a,
onComplete: r
}, i, n) : this._queue.push([ "_internalTrack", [ e, t, i, r ] ]));
}
}, {
key: "userSet",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), x.propertiesMust(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_set",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userSet", [ e, t, i ] ])) : (v.warn("calling userSet failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userSetOnce",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), x.propertiesMust(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_setOnce",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userSetOnce", [ e, t, i ] ])) : (v.warn("calling userSetOnce failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userUnset",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(void 0) && (e = (r = void 0).property, 
t = r.time, i = r.onComplete), x.propertyName(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? ((r = {})[e] = 0, this._sendRequest({
type: "user_unset",
properties: r,
onComplete: i
}, t)) : this._queue.push([ "userUnset", [ e, i, t ] ])) : (v.warn("calling userUnset failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userDel",
value: function(e, t) {
var i;
this._hasDisabled() || (this._isObjectParams(e) && (e = (i = e).time, t = i.onComplete), 
e = c.isDate(e) ? e : new Date(), this._isReady() ? this._sendRequest({
type: "user_del",
onComplete: t
}, e) : this._queue.push([ "userDel", [ e, t ] ]));
}
}, {
key: "userAdd",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), x.userAddProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_add",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userAdd", [ e, t, i ] ])) : (v.warn("calling userAdd failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userAppend",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), x.userAppendProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_append",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userAppend", [ e, t, i ] ])) : (v.warn("calling userAppend failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "userUniqAppend",
value: function(e, t, i) {
var r;
this._hasDisabled() || (this._isObjectParams(e) && (e = (r = e).properties, t = r.time, 
i = r.onComplete), x.userAppendProperties(e) || !this.config.strict ? (t = c.isDate(t) ? t : new Date(), 
this._isReady() ? this._sendRequest({
type: "user_uniq_append",
properties: e,
onComplete: i
}, t) : this._queue.push([ "userUniqAppend", [ e, t, i ] ])) : (v.warn("calling userAppend failed due to invalid arguments"), 
c.isFunction(i) && i({
code: -1,
msg: "invalid parameters"
})));
}
}, {
key: "flush",
value: function() {
this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush();
}
}, {
key: "authorizeOpenID",
value: function(e) {
this.identify(e);
}
}, {
key: "identify",
value: function(e) {
if (!this._hasDisabled()) {
if ("number" == typeof e) e = String(e); else if ("string" != typeof e) return !1;
this.store.setDistinctId(e);
}
}
}, {
key: "getDistinctId",
value: function() {
return this.store.getDistinctId();
}
}, {
key: "login",
value: function(e) {
if (!this._hasDisabled()) {
if ("number" == typeof e) e = String(e); else if ("string" != typeof e) return !1;
this.store.setAccountId(e);
}
}
}, {
key: "getAccountId",
value: function() {
return this.store.getAccountId();
}
}, {
key: "logout",
value: function() {
this._hasDisabled() || this.store.setAccountId(null);
}
}, {
key: "setSuperProperties",
value: function(e) {
this._hasDisabled() || (x.propertiesMust(e) || !this.config.strict ? this.store.setSuperProperties(e) : v.warn("setSuperProperties parameter must be a valid property value"));
}
}, {
key: "clearSuperProperties",
value: function() {
this._hasDisabled() || this.store.setSuperProperties({}, !0);
}
}, {
key: "unsetSuperProperty",
value: function(e) {
var t;
this._hasDisabled() || c.isString(e) && (delete (t = this.getSuperProperties())[e], 
this.store.setSuperProperties(t, !0));
}
}, {
key: "getSuperProperties",
value: function() {
return this.store.getSuperProperties();
}
}, {
key: "getPresetProperties",
value: function() {
var e = R.properties, t = {}, i = e["#os"], r = (i = (t.os = c.isUndefined(i) ? "" : i, 
e["#screen_width"]), i = (t.screenWidth = c.isUndefined(i) ? 0 : i, e["#screen_height"]), 
i = (t.screenHeight = c.isUndefined(i) ? 0 : i, e["#network_type"]), i = (t.networkType = c.isUndefined(i) ? "" : i, 
e["#device_model"]), i = (t.deviceModel = c.isUndefined(i) ? "" : i, e["#os_version"]), 
t.osVersion = c.isUndefined(i) ? "" : i, t.deviceId = this.getDeviceId(), 0 - new Date().getTimezoneOffset() / 60);
i = (t.zoneOffset = r, e["#manufacturer"]);
return t.manufacturer = c.isUndefined(i) ? "" : i, t.toEventPresetProperties = function() {
return {
"#device_model": t.deviceModel,
"#device_id": t.deviceId,
"#screen_width": t.screenWidth,
"#screen_height": t.screenHeight,
"#os": t.os,
"#os_version": t.osVersion,
"#network_type": t.networkType,
"#zone_offset": r,
"#manufacturer": t.manufacturer
};
}, t;
}
}, {
key: "setDynamicSuperProperties",
value: function(e) {
this._hasDisabled() || ("function" == typeof e ? x.properties(e()) || !this.config.strict ? this.dynamicProperties = e : v.warn("A dynamic public property must return a valid property value") : v.warn("setDynamicSuperProperties parameter must be a function type"));
}
}, {
key: "timeEvent",
value: function(e, t) {
this._hasDisabled() || (t = c.isDate(t) ? t : new Date(), this._isReady() ? x.event(e) || !this.config.strict ? this.store.setEventTimer(e, t.getTime()) : v.warn("calling timeEvent failed due to invalid eventName: " + e) : this._queue.push([ "timeEvent", [ e, t ] ]));
}
}, {
key: "getDeviceId",
value: function() {
return R.properties["#device_id"];
}
}, {
key: "enableTracking",
value: function(e) {
this.enabled = e, this.store._set("ta_enabled", e);
}
}, {
key: "optOutTracking",
value: function() {
this.store.setSuperProperties({}, !0), this.store.setDistinctId(c.UUID()), this.store.setAccountId(null), 
this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0);
}
}, {
key: "optOutTrackingAndDeleteUser",
value: function() {
var e = new Date();
this._sendRequest({
type: "user_del"
}, e), this.optOutTracking();
}
}, {
key: "optInTracking",
value: function() {
this.isOptOut = !1, this.store._set("ta_isOptOut", !1);
}
}, {
key: "setTrackStatus",
value: function(e) {
switch (e) {
case "PAUSE":
this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
break;

case "STOP":
this.eventSaveOnly = !1, this.optOutTracking(!0);
break;

case "SAVE_ONLY":
break;

default:
this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0);
}
v.info("switch track status:" + e);
}
} ]), e;
}(), q = {
name: "thinkingdata",
enableLog: !0,
enableNative: !1
}, F = function() {
function e(t) {
r(this, e), t.appId = t.appId ? c.checkAppId(t.appId) : c.checkAppId(t.appid), t.serverUrl = t.serverUrl ? c.checkUrl(t.serverUrl) : c.checkUrl(t.server_url);
var i = c.extend({}, q, P.getConfig());
c.isObject(t) ? this.config = c.extend(i, t) : this.config = i, this._init(this.config);
}
return a(e, [ {
key: "_isNativePlatform",
value: function() {
return !(!this._isIOS() && !this._isAndroid() || !this.config.enableNative);
}
}, {
key: "_isIOS",
value: function() {
return !(!cc.sys.isNative || "iOS" !== cc.sys.os);
}
}, {
key: "_isAndroid",
value: function() {
return !(!cc.sys.isNative || "Android" !== cc.sys.os);
}
}, {
key: "_init",
value: function(e) {
this.name = e.name, this.appId = e.appId || e.appid, this._isNativePlatform() ? (this.initInstanceForNative(this.name, e, this.appId), 
this._readStorage(e)) : this.taJs = new ThinkingAnalyticsAPIForJS(e);
}
}, {
key: "_readStorage",
value: function(e) {
var t = this, i = e.persistenceName, r = e.persistenceNameOld;
e.isChildInstance && (i = e.persistenceName + "_" + e.name, r = e.persistenceNameOld + "_" + e.name), 
this._state = P.getStorage(i) || {}, c.isEmptyObject(this._state) && (this._state = P.getStorage(r) || {}), 
c.isEmptyObject(this._state) ? P.getStorage(i, !0, function(e) {
c.isEmptyObject(e) ? P.getStorage(r, !0, function(e) {
t._state = c.extend2Layers({}, e, t._state);
}) : t._state = c.extend2Layers({}, e, t._state), t._state.distinct_id && t.identifyForNative(t._state.distinct_id), 
t._state.account_id && t.loginForNative(t._state.account_id);
}) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), 
this._state.account_id && this.loginForNative(this._state.account_id));
}
}, {
key: "initInstance",
value: function(e, t) {
return this._isNativePlatform() ? c.isUndefined(t) ? this[e] = new ThinkingAnalyticsAPI(this.config) : this[e] = new ThinkingAnalyticsAPI(t) : this[e] = this.taJs.initInstance(e, t), 
this[e];
}
}, {
key: "lightInstance",
value: function(e) {
return this[e];
}
}, {
key: "init",
value: function() {
var e, t;
this._isNativePlatform() ? (e = window, t = this, e.__autoTrackCallback = function(e) {
return c.isFunction(t.config.autoTrack.callback) ? (e = t.config.autoTrack.callback(e), 
JSON.stringify(e)) : "{}";
}, this.startThinkingAnalyticsForNative()) : this.taJs.init();
}
}, {
key: "track",
value: function(e, t, i, r) {
this._isNativePlatform() ? this.trackForNative(e, t, i, this.appId) : this.taJs.track(e, t, i, r);
}
}, {
key: "trackUpdate",
value: function(e) {
this._isNativePlatform() ? this.trackUpdateForNative(e, this.appId) : this.taJs.trackUpdate(e);
}
}, {
key: "trackOverwrite",
value: function(e) {
this._isNativePlatform() ? this.trackOverwriteForNative(e, this.appId) : this.taJs.trackOverwrite(e);
}
}, {
key: "trackFirstEvent",
value: function(e) {
this._isNativePlatform() ? this.trackFirstEventForNative(e, this.appId) : this.taJs.trackFirstEvent(e);
}
}, {
key: "userSet",
value: function(e, t, i) {
this._isNativePlatform() ? this.userSetForNative(e, this.appId) : this.taJs.userSet(e, t, i);
}
}, {
key: "userSetOnce",
value: function(e, t, i) {
this._isNativePlatform() ? this.userSetOnceForNative(e, this.appId) : this.taJs.userSetOnce(e, t, i);
}
}, {
key: "userUnset",
value: function(e, t, i) {
this._isNativePlatform() ? this.userUnsetForNative(e, this.appId) : this.taJs.userUnset(e, t, i);
}
}, {
key: "userDel",
value: function(e, t) {
this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(e, t);
}
}, {
key: "userAdd",
value: function(e, t, i) {
this._isNativePlatform() ? this.userAddForNative(e, this.appId) : this.taJs.userAdd(e, t, i);
}
}, {
key: "userAppend",
value: function(e, t, i) {
this._isNativePlatform() ? this.userAppendForNative(e, this.appId) : this.taJs.userAppend(e, t, i);
}
}, {
key: "userUniqAppend",
value: function(e, t, i) {
this._isNativePlatform() ? this.userUniqAppendForNative(e, this.appId) : this.taJs.userUniqAppend(e, t, i);
}
}, {
key: "flush",
value: function() {
this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush();
}
}, {
key: "authorizeOpenID",
value: function(e) {
this.identify(e);
}
}, {
key: "identify",
value: function(e) {
this._isNativePlatform() ? this.identifyForNative(e, this.appId) : this.taJs.identify(e);
}
}, {
key: "getDistinctId",
value: function() {
return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId();
}
}, {
key: "login",
value: function(e) {
this._isNativePlatform() ? this.loginForNative(e, this.appId) : this.taJs.login(e);
}
}, {
key: "getAccountId",
value: function() {
return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId();
}
}, {
key: "logout",
value: function() {
this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout();
}
}, {
key: "setSuperProperties",
value: function(e) {
this._isNativePlatform() ? this.setSuperPropertiesForNative(e, this.appId) : this.taJs.setSuperProperties(e);
}
}, {
key: "clearSuperProperties",
value: function() {
this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties();
}
}, {
key: "unsetSuperProperty",
value: function(e) {
this._isNativePlatform() ? this.unsetSuperPropertyForNative(e, this.appId) : this.taJs.unsetSuperProperty(e);
}
}, {
key: "getSuperProperties",
value: function() {
return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties();
}
}, {
key: "getPresetProperties",
value: function() {
var e, t, i, r;
return this._isNativePlatform() ? (e = this.getPresetPropertiesForNative(this.appId), 
t = {}, r = e["#os"], t.os = c.isUndefined(r) ? "" : r, r = e["#screen_width"], 
t.screenWidth = c.isUndefined(r) ? 0 : r, r = e["#screen_height"], t.screenHeight = c.isUndefined(r) ? 0 : r, 
r = e["#network_type"], t.networkType = c.isUndefined(r) ? "" : r, r = e["#device_model"], 
t.deviceModel = c.isUndefined(r) ? "" : r, r = e["#os_version"], t.osVersion = c.isUndefined(r) ? "" : r, 
t.deviceId = this.getDeviceId(), i = 0 - new Date().getTimezoneOffset() / 60, t.zoneOffset = i, 
r = e["#manufacturer"], t.manufacturer = c.isUndefined(r) ? "" : r, t.toEventPresetProperties = function() {
return {
"#device_model": t.deviceModel,
"#device_id": t.deviceId,
"#screen_width": t.screenWidth,
"#screen_height": t.screenHeight,
"#os": t.os,
"#os_version": t.osVersion,
"#network_type": t.networkType,
"#zone_offset": i,
"#manufacturer": t.manufacturer
};
}, t) : this.taJs.getPresetProperties();
}
}, {
key: "setDynamicSuperProperties",
value: function(e) {
this._isNativePlatform() ? "function" == typeof e ? (this.dynamicProperties = e, 
window.__dynamicPropertiesForNative = function(t) {
console.log("__dynamicPropertiesForNative: native msg: ", t);
t = e(), t = c.encodeDates(t);
return JSON.stringify(t);
}, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(e);
}
}, {
key: "timeEvent",
value: function(e, t) {
return this._isNativePlatform() ? this.timeEventForNative(e, this.appId) : this.taJs.timeEvent(e, t);
}
}, {
key: "getDeviceId",
value: function() {
return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId();
}
}, {
key: "enableTracking",
value: function(e) {
this._isNativePlatform() ? this.enableTrackingForNative(e, this.appId) : this.taJs.enableTracking(e);
}
}, {
key: "optOutTracking",
value: function() {
this._isNativePlatform() ? this.optOutTrackingForNative(this.appId) : this.taJs.optOutTracking();
}
}, {
key: "optOutTrackingAndDeleteUser",
value: function() {
this._isNativePlatform() ? this.optOutTrackingAndDeleteUserForNative(this.appId) : this.taJs.optOutTrackingAndDeleteUser();
}
}, {
key: "optInTracking",
value: function() {
this._isNativePlatform() ? this.optInTrackingForNative(this.appId) : this.taJs.optInTracking();
}
}, {
key: "setTrackStatus",
value: function(e) {
this._isNativePlatform() ? this.setTrackStatusForNative(e, this.appId) : this.taJs.setTrackStatus(e);
}
}, {
key: "trackForNative",
value: function(e, t, i, r) {
i = c.isDate(i) ? c.formatDate(i) : "";
c.isUndefined(t) && (t = {}), t = c.extend(t, this.dynamicProperties ? this.dynamicProperties() : {}), 
t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t), i, r) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:time:appId:", e, JSON.stringify(t), i, r);
}
}, {
key: "trackUpdateForNative",
value: function(e, t) {
e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(e), t);
}
}, {
key: "trackFirstEventForNative",
value: function(e, t) {
e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(e), t);
}
}, {
key: "trackOverwriteForNative",
value: function(e, t) {
e.properties = c.extend(c.isUndefined(e.properties) ? {} : e.properties, this.dynamicProperties ? this.dynamicProperties() : {}), 
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(e), t);
}
}, {
key: "timeEventForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", e, t);
}
}, {
key: "loginForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", e, t);
}
}, {
key: "logoutForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", e);
}
}, {
key: "setSuperPropertiesForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(e), t);
}
}, {
key: "getSuperPropertiesForNative",
value: function(e) {
var t = "{}";
return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", e)), 
JSON.parse(t);
}
}, {
key: "unsetSuperPropertyForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", e, t);
}
}, {
key: "clearSuperPropertiesForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", e);
}
}, {
key: "userSetForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(e), t);
}
}, {
key: "userSetOnceForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(e), t);
}
}, {
key: "userAppendForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(e), t);
}
}, {
key: "userUniqAppendForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(e), t);
}
}, {
key: "userAddForNative",
value: function(e, t) {
e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(e), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(e), t);
}
}, {
key: "userUnsetForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", e, t);
}
}, {
key: "userDelForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", e);
}
}, {
key: "flushForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", e);
}
}, {
key: "authorizeOpenIDForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "authorizeOpenID:appId:", e, t);
}
}, {
key: "identifyForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", e, t);
}
}, {
key: "initInstanceForNative",
value: function(e, t, i) {
this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", "MG", "2.2.1"), 
c.isUndefined(t) ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initInstanceAppId", "(Ljava/lang/String;Ljava/lang/String;)V", e, i) : jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initInstanceConfig", "(Ljava/lang/String;Ljava/lang/String;)V", e, JSON.stringify(t))) : this._isIOS() && (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", "MG", "2.2.1"), 
c.isUndefined(t) ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initInstance:appId:", e, i) : jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initInstance:config:", e, JSON.stringify(t)));
}
}, {
key: "lightInstanceForNative",
value: function(e, t) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:appId:", e, t) : void 0;
}
}, {
key: "startThinkingAnalyticsForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", e);
}
}, {
key: "setDynamicSuperPropertiesForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setDynamicSuperProperties:appId:", e, t);
}
}, {
key: "getDeviceIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", e) : void 0;
}
}, {
key: "getDistinctIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", e) : void 0;
}
}, {
key: "getAccountIdForNative",
value: function(e) {
return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", e) : void 0;
}
}, {
key: "getPresetPropertiesForNative",
value: function(e) {
var t = "{}";
return this._isAndroid() ? t = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", e) : this._isIOS() && (t = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", e)), 
JSON.parse(t);
}
}, {
key: "enableTrackingForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "enableTracking", "(Ljava/lang/String;Ljava/lang/String;)V", e.toString(), t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "enableTracking:appId:", e.toString(), t);
}
}, {
key: "optOutTrackingForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTracking:", e);
}
}, {
key: "optOutTrackingAndDeleteUserForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTrackingAndDeleteUser", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTrackingAndDeleteUser:", e);
}
}, {
key: "optInTrackingForNative",
value: function(e) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optInTracking", "(Ljava/lang/String;)V", e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optInTracking:", e);
}
}, {
key: "setTrackStatusForNative",
value: function(e, t) {
this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", e, t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", e, t);
}
} ]), e;
}();
window.ThinkingAnalyticsAPI = F, window.ThinkingAnalyticsAPIForJS = U, t.exports = F;
cc._RF.pop();
}, {} ]
}, {}, [ "DotAction", "SESDKHelper", "TESDKHelper", "UpdateMgr", "crypto-js", "startscreen", "tdanalytics.mg.cocoscreator.min", "thinkingdata.mg.cocoscreator.min" ]);