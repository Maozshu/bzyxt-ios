UpdateMgr: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "8750daZRPBDurpBjlkmSLxg", "UpdateMgr");
Object.defineProperty(i, "__esModule", {
value: !0
});
i.UpdateMgr = i.UpdateOverState = void 0;
var r, n = e("./crypto-js"), a = e("./DotAction"), s = e("./TESDKHelper");
(function(e) {
e[e.FAILED = 0] = "FAILED";
e[e.UP_TO_DATE = 1] = "UP_TO_DATE";
e[e.SUCCEED = 2] = "SUCCEED";
e[e.SUCCEED_TO_REBOOT = 3] = "SUCCEED_TO_REBOOT";
})(r = i.UpdateOverState || (i.UpdateOverState = {}));
jsb.EventAssetsManager.DOWNLOAD_COMPLETE = 11;
jsb.EventAssetsManager.FINALIZING_PROGRESS = 12;
var o = function() {
function e(e, t, i, r) {
this.verificationRequired = !0;
this.displayLabel = null;
this.msgLabel = null;
this._updating = !1;
this._canRetry = !1;
this._storagePath = "";
this._am = null;
this._completeCb = null;
this._failCount = 0;
this._manifestNativUrl = "";
this.versionCompareHandle = null;
this._manifestNativUrl = e;
this._storagePath = t;
this._completeCb = r;
this.versionCompareHandle = function(e, t) {
console.log("JS Custom Version Compare: version A is " + e + ", version B is " + t);
var i = Number(e) - Number(t);
return i > 0 ? 1 : i < 0 ? -1 : 0;
};
this._am = new jsb.AssetsManager(i, this._manifestNativUrl, this._storagePath, this.versionCompareHandle);
var a = this;
this._am.setVerifyCallback(function(e, t) {
if (a.verificationRequired) {
var i = jsb.fileUtils.getDataFromFile(e);
return n.MD5(a.byteArrayToWordArray(i)).toString(n.enc.Hex) === t.md5.toString();
}
return !0;
});
}
e.prototype.byteArrayToWordArray = function(e) {
for (var t = [], i = 0; i < e.length; i++) t[i / 4 | 0] |= e[i] << 24 - 8 * i;
return n.lib.WordArray.create(t, e.length);
};
e.prototype.checkCb = function(e) {
console.log("Code: " + e.getEventCode());
var t = 0;
switch (e.getEventCode()) {
case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
this.displayLabel.string = "No local manifest file found, hot fix skipped.";
break;

case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
this.displayLabel.string = "Fail to download manifest file, hot fix skipped.";
break;

case jsb.EventAssetsManager.UPDATE_FINISHED:
case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
this.displayLabel.string = "up-to-date.";
t = 1;
break;

case jsb.EventAssetsManager.NEW_VERSION_FOUND:
t = 2;
break;

default:
return;
}
this._am.setEventCallback(null);
this._updating = !1;
switch (t) {
case 1:
this.updateOver(r.UP_TO_DATE);
break;

case 2:
this.hotUpdate();
break;

default:
this.updateOver(r.FAILED);
}
};
e.prototype.updateCb = function(e) {
var t = !1, i = !1, n = !1;
switch (e.getEventCode()) {
case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
this.displayLabel.string = "No local manifest file found, hot fix skipped.";
i = !0;
break;

case jsb.EventAssetsManager.UPDATE_PROGRESSION:
var o = e.getPercentByFile();
isNaN(o) || (this.displayLabel.string = "Loading....." + Math.floor(100 * o) + "%");
break;

case jsb.EventAssetsManager.DOWNLOAD_COMPLETE:
this.displayLabel.string = "Preparing, plz wait";
this.displayLabel.node.addComponent(a.DotAction);
break;

case jsb.EventAssetsManager.FINALIZING_PROGRESS:
this.displayLabel.getComponent(a.DotAction) && this.displayLabel.node.removeComponent(a.DotAction);
this.displayLabel.string = "Decompressing..." + e.getMessage() + "%";
break;

case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
n = !0;
break;

case jsb.EventAssetsManager.UPDATE_FINISHED:
this.displayLabel.string = "Done!";
t = !0;
break;

case jsb.EventAssetsManager.UPDATE_FAILED:
this._updating = !1;
this._canRetry = this._failCount++ < 3;
i = !this._canRetry;
break;

case jsb.EventAssetsManager.ERROR_UPDATING:
if (this.msgLabel) {
var c = e.getAssetId() + "";
this.msgLabel.string = "update: " + c;
s.TESDKHelper.onFileError(c);
}
break;

case jsb.EventAssetsManager.ERROR_DECOMPRESS:
this.msgLabel && (this.msgLabel.string = e.getMessage());
}
this._canRetry ? this.retry() : i ? this.updateOver(r.FAILED) : t ? "restart" === e.getMessage() ? this.updateOver(r.SUCCEED_TO_REBOOT) : this.updateOver(r.SUCCEED) : n && this.updateOver(r.UP_TO_DATE);
};
e.prototype.retry = function() {
if (!this._updating && this._canRetry) {
this._canRetry = !1;
this._am.downloadFailedAssets();
}
};
e.prototype.checkUpdate = function() {
if (!this._updating) if (this._am.getLocalManifest() && this._am.getLocalManifest().isLoaded()) {
this._am.setEventCallback(this.checkCb.bind(this));
this._am.checkUpdate();
this._updating = !0;
} else this.displayLabel.string = "Failed to load local manifest ...";
};
e.prototype.hotUpdate = function() {
if (this._am && !this._updating) {
this._am.setEventCallback(this.updateCb.bind(this));
this._failCount = 0;
this._am.update();
this._updating = !0;
}
};
e.prototype.updateOver = function(e) {
var t = jsb.fileUtils.getSearchPaths(), i = [];
if (t && t.length > 0) for (var r = 0; r < t.length; ++r) {
var n = t[r];
i.indexOf(n) < 0 && i.push(n);
}
(t = i).indexOf(this._storagePath) < 0 && t.unshift(this._storagePath);
jsb.fileUtils.setSearchPaths(t);
this._completeCb(e);
this.dispose();
};
e.prototype.dispose = function() {
this._updating = !1;
this._completeCb = null;
this._am.setEventCallback(null);
this.displayLabel = null;
};
return e;
}();
i.UpdateMgr = o;
cc._RF.pop();
}, {
"./DotAction": "DotAction",
"./TESDKHelper": "TESDKHelper",
"./crypto-js": "crypto-js"
} ],
"crypto-js": [ function(e, t, i) {
(function(r) {
"use strict";
cc._RF.push(t, "8345fpw42xF+7A68++M0bYQ", "crypto-js");
n = function() {
var t, i, n, a, s, o = o || function(t) {
var i;
"undefined" != typeof window && window.crypto && (i = window.crypto);
"undefined" != typeof self && self.crypto && (i = self.crypto);
"undefined" != typeof globalThis && globalThis.crypto && (i = globalThis.crypto);
!i && "undefined" != typeof window && window.msCrypto && (i = window.msCrypto);
!i && "undefined" != typeof r && r.crypto && (i = r.crypto);
if (!i && "function" == typeof e) try {
i = e("crypto");
} catch (e) {}
var n = function() {
if (i) {
if ("function" == typeof i.getRandomValues) try {
return i.getRandomValues(new Uint32Array(1))[0];
} catch (e) {}
if ("function" == typeof i.randomBytes) try {
return i.randomBytes(4).readInt32LE();
} catch (e) {}
}
throw new Error("Native crypto module could not be used to get secure random number.");
}, a = Object.create || function() {
function e() {}
return function(t) {
var i;
e.prototype = t;
i = new e();
e.prototype = null;
return i;
};
}(), s = {}, o = s.lib = {}, c = o.Base = {
extend: function(e) {
var t = a(this);
e && t.mixIn(e);
t.hasOwnProperty("init") && this.init !== t.init || (t.init = function() {
t.$super.init.apply(this, arguments);
});
t.init.prototype = t;
t.$super = this;
return t;
},
create: function() {
var e = this.extend();
e.init.apply(e, arguments);
return e;
},
init: function() {},
mixIn: function(e) {
for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
e.hasOwnProperty("toString") && (this.toString = e.toString);
},
clone: function() {
return this.init.prototype.extend(this);
}
}, f = o.WordArray = c.extend({
init: function(e, t) {
e = this.words = e || [];
this.sigBytes = null != t ? t : 4 * e.length;
},
toString: function(e) {
return (e || u).stringify(this);
},
concat: function(e) {
var t = this.words, i = e.words, r = this.sigBytes, n = e.sigBytes;
this.clamp();
if (r % 4) for (var a = 0; a < n; a++) {
var s = i[a >>> 2] >>> 24 - a % 4 * 8 & 255;
t[r + a >>> 2] |= s << 24 - (r + a) % 4 * 8;
} else for (var o = 0; o < n; o += 4) t[r + o >>> 2] = i[o >>> 2];
this.sigBytes += n;
return this;
},
clamp: function() {
var e = this.words, i = this.sigBytes;
e[i >>> 2] &= 4294967295 << 32 - i % 4 * 8;
e.length = t.ceil(i / 4);
},
clone: function() {
var e = c.clone.call(this);
e.words = this.words.slice(0);
return e;
},
random: function(e) {
for (var t = [], i = 0; i < e; i += 4) t.push(n());
return new f.init(t, e);
}
}), h = s.enc = {}, u = h.Hex = {
stringify: function(e) {
for (var t = e.words, i = e.sigBytes, r = [], n = 0; n < i; n++) {
var a = t[n >>> 2] >>> 24 - n % 4 * 8 & 255;
r.push((a >>> 4).toString(16));
r.push((15 & a).toString(16));
}
return r.join("");
},
parse: function(e) {
for (var t = e.length, i = [], r = 0; r < t; r += 2) i[r >>> 3] |= parseInt(e.substr(r, 2), 16) << 24 - r % 8 * 4;
return new f.init(i, t / 2);
}
}, d = h.Latin1 = {
stringify: function(e) {
for (var t = e.words, i = e.sigBytes, r = [], n = 0; n < i; n++) {
var a = t[n >>> 2] >>> 24 - n % 4 * 8 & 255;
r.push(String.fromCharCode(a));
}
return r.join("");
},
parse: function(e) {
for (var t = e.length, i = [], r = 0; r < t; r++) i[r >>> 2] |= (255 & e.charCodeAt(r)) << 24 - r % 4 * 8;
return new f.init(i, t);
}
}, l = h.Utf8 = {
stringify: function(e) {
try {
return decodeURIComponent(escape(d.stringify(e)));
} catch (e) {
throw new Error("Malformed UTF-8 data");
}
},
parse: function(e) {
return d.parse(unescape(encodeURIComponent(e)));
}
}, p = o.BufferedBlockAlgorithm = c.extend({
reset: function() {
this._data = new f.init();
this._nDataBytes = 0;
},
_append: function(e) {
"string" == typeof e && (e = l.parse(e));
this._data.concat(e);
this._nDataBytes += e.sigBytes;
},
_process: function(e) {
var i, r = this._data, n = r.words, a = r.sigBytes, s = this.blockSize, o = a / (4 * s), c = (o = e ? t.ceil(o) : t.max((0 | o) - this._minBufferSize, 0)) * s, h = t.min(4 * c, a);
if (c) {
for (var u = 0; u < c; u += s) this._doProcessBlock(n, u);
i = n.splice(0, c);
r.sigBytes -= h;
}
return new f.init(i, h);
},
clone: function() {
var e = c.clone.call(this);
e._data = this._data.clone();
return e;
},
_minBufferSize: 0
}), b = (o.Hasher = p.extend({
cfg: c.extend(),
init: function(e) {
this.cfg = this.cfg.extend(e);
this.reset();
},
reset: function() {
p.reset.call(this);
this._doReset();
},
update: function(e) {
this._append(e);
this._process();
return this;
},
finalize: function(e) {
e && this._append(e);
return this._doFinalize();
},
blockSize: 16,
_createHelper: function(e) {
return function(t, i) {
return new e.init(i).finalize(t);
};
},
_createHmacHelper: function(e) {
return function(t, i) {
return new b.HMAC.init(e, i).finalize(t);
};
}
}), s.algo = {});
return s;
}(Math);
i = (t = o).lib, n = i.Base, a = i.WordArray, (s = t.x64 = {}).Word = n.extend({
init: function(e, t) {
this.high = e;
this.low = t;
}
}), s.WordArray = n.extend({
init: function(e, t) {
e = this.words = e || [];
this.sigBytes = null != t ? t : 8 * e.length;
},
toX32: function() {
for (var e = this.words, t = e.length, i = [], r = 0; r < t; r++) {
var n = e[r];
i.push(n.high);
i.push(n.low);
}
return a.create(i, this.sigBytes);
},
clone: function() {
for (var e = n.clone.call(this), t = e.words = this.words.slice(0), i = t.length, r = 0; r < i; r++) t[r] = t[r].clone();
return e;
}
});
(function() {
if ("function" == typeof ArrayBuffer) {
var e = o.lib.WordArray, t = e.init;
(e.init = function(e) {
e instanceof ArrayBuffer && (e = new Uint8Array(e));
(e instanceof Int8Array || "undefined" != typeof Uint8ClampedArray && e instanceof Uint8ClampedArray || e instanceof Int16Array || e instanceof Uint16Array || e instanceof Int32Array || e instanceof Uint32Array || e instanceof Float32Array || e instanceof Float64Array) && (e = new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
if (e instanceof Uint8Array) {
for (var i = e.byteLength, r = [], n = 0; n < i; n++) r[n >>> 2] |= e[n] << 24 - n % 4 * 8;
t.call(this, r, i);
} else t.apply(this, arguments);
}).prototype = e;
}
})();
(function() {
var e = o, t = e.lib.WordArray, i = e.enc;
i.Utf16 = i.Utf16BE = {
stringify: function(e) {
for (var t = e.words, i = e.sigBytes, r = [], n = 0; n < i; n += 2) {
var a = t[n >>> 2] >>> 16 - n % 4 * 8 & 65535;
r.push(String.fromCharCode(a));
}
return r.join("");
},
parse: function(e) {
for (var i = e.length, r = [], n = 0; n < i; n++) r[n >>> 1] |= e.charCodeAt(n) << 16 - n % 2 * 16;
return t.create(r, 2 * i);
}
};
i.Utf16LE = {
stringify: function(e) {
for (var t = e.words, i = e.sigBytes, n = [], a = 0; a < i; a += 2) {
var s = r(t[a >>> 2] >>> 16 - a % 4 * 8 & 65535);
n.push(String.fromCharCode(s));
}
return n.join("");
},
parse: function(e) {
for (var i = e.length, n = [], a = 0; a < i; a++) n[a >>> 1] |= r(e.charCodeAt(a) << 16 - a % 2 * 16);
return t.create(n, 2 * i);
}
};
function r(e) {
return e << 8 & 4278255360 | e >>> 8 & 16711935;
}
})();
(function() {
var e = o, t = e.lib.WordArray;
e.enc.Base64 = {
stringify: function(e) {
var t = e.words, i = e.sigBytes, r = this._map;
e.clamp();
for (var n = [], a = 0; a < i; a += 3) for (var s = (t[a >>> 2] >>> 24 - a % 4 * 8 & 255) << 16 | (t[a + 1 >>> 2] >>> 24 - (a + 1) % 4 * 8 & 255) << 8 | t[a + 2 >>> 2] >>> 24 - (a + 2) % 4 * 8 & 255, o = 0; o < 4 && a + .75 * o < i; o++) n.push(r.charAt(s >>> 6 * (3 - o) & 63));
var c = r.charAt(64);
if (c) for (;n.length % 4; ) n.push(c);
return n.join("");
},
parse: function(e) {
var t = e.length, r = this._map, n = this._reverseMap;
if (!n) {
n = this._reverseMap = [];
for (var a = 0; a < r.length; a++) n[r.charCodeAt(a)] = a;
}
var s = r.charAt(64);
if (s) {
var o = e.indexOf(s);
-1 !== o && (t = o);
}
return i(e, t, n);
},
_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
};
function i(e, i, r) {
for (var n = [], a = 0, s = 0; s < i; s++) if (s % 4) {
var o = r[e.charCodeAt(s - 1)] << s % 4 * 2 | r[e.charCodeAt(s)] >>> 6 - s % 4 * 2;
n[a >>> 2] |= o << 24 - a % 4 * 8;
a++;
}
return t.create(n, a);
}
})();
(function() {
var e = o, t = e.lib.WordArray;
e.enc.Base64url = {
stringify: function(e, t) {
void 0 === t && (t = !0);
var i = e.words, r = e.sigBytes, n = t ? this._safe_map : this._map;
e.clamp();
for (var a = [], s = 0; s < r; s += 3) for (var o = (i[s >>> 2] >>> 24 - s % 4 * 8 & 255) << 16 | (i[s + 1 >>> 2] >>> 24 - (s + 1) % 4 * 8 & 255) << 8 | i[s + 2 >>> 2] >>> 24 - (s + 2) % 4 * 8 & 255, c = 0; c < 4 && s + .75 * c < r; c++) a.push(n.charAt(o >>> 6 * (3 - c) & 63));
var f = n.charAt(64);
if (f) for (;a.length % 4; ) a.push(f);
return a.join("");
},
parse: function(e, t) {
void 0 === t && (t = !0);
var r = e.length, n = t ? this._safe_map : this._map, a = this._reverseMap;
if (!a) {
a = this._reverseMap = [];
for (var s = 0; s < n.length; s++) a[n.charCodeAt(s)] = s;
}
var o = n.charAt(64);
if (o) {
var c = e.indexOf(o);
-1 !== c && (r = c);
}
return i(e, r, a);
},
_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
_safe_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
};
function i(e, i, r) {
for (var n = [], a = 0, s = 0; s < i; s++) if (s % 4) {
var o = r[e.charCodeAt(s - 1)] << s % 4 * 2 | r[e.charCodeAt(s)] >>> 6 - s % 4 * 2;
n[a >>> 2] |= o << 24 - a % 4 * 8;
a++;
}
return t.create(n, a);
}
})();
(function(e) {
var t = o, i = t.lib, r = i.WordArray, n = i.Hasher, a = t.algo, s = [];
(function() {
for (var t = 0; t < 64; t++) s[t] = 4294967296 * e.abs(e.sin(t + 1)) | 0;
})();
var c = a.MD5 = n.extend({
_doReset: function() {
this._hash = new r.init([ 1732584193, 4023233417, 2562383102, 271733878 ]);
},
_doProcessBlock: function(e, t) {
for (var i = 0; i < 16; i++) {
var r = t + i, n = e[r];
e[r] = 16711935 & (n << 8 | n >>> 24) | 4278255360 & (n << 24 | n >>> 8);
}
var a = this._hash.words, o = e[t + 0], c = e[t + 1], l = e[t + 2], p = e[t + 3], b = e[t + 4], g = e[t + 5], m = e[t + 6], v = e[t + 7], y = e[t + 8], _ = e[t + 9], w = e[t + 10], S = e[t + 11], k = e[t + 12], M = e[t + 13], A = e[t + 14], I = e[t + 15], E = a[0], P = a[1], C = a[2], x = a[3];
E = f(E, P, C, x, o, 7, s[0]);
x = f(x, E, P, C, c, 12, s[1]);
C = f(C, x, E, P, l, 17, s[2]);
P = f(P, C, x, E, p, 22, s[3]);
E = f(E, P, C, x, b, 7, s[4]);
x = f(x, E, P, C, g, 12, s[5]);
C = f(C, x, E, P, m, 17, s[6]);
P = f(P, C, x, E, v, 22, s[7]);
E = f(E, P, C, x, y, 7, s[8]);
x = f(x, E, P, C, _, 12, s[9]);
C = f(C, x, E, P, w, 17, s[10]);
P = f(P, C, x, E, S, 22, s[11]);
E = f(E, P, C, x, k, 7, s[12]);
x = f(x, E, P, C, M, 12, s[13]);
C = f(C, x, E, P, A, 17, s[14]);
E = h(E, P = f(P, C, x, E, I, 22, s[15]), C, x, c, 5, s[16]);
x = h(x, E, P, C, m, 9, s[17]);
C = h(C, x, E, P, S, 14, s[18]);
P = h(P, C, x, E, o, 20, s[19]);
E = h(E, P, C, x, g, 5, s[20]);
x = h(x, E, P, C, w, 9, s[21]);
C = h(C, x, E, P, I, 14, s[22]);
P = h(P, C, x, E, b, 20, s[23]);
E = h(E, P, C, x, _, 5, s[24]);
x = h(x, E, P, C, A, 9, s[25]);
C = h(C, x, E, P, p, 14, s[26]);
P = h(P, C, x, E, y, 20, s[27]);
E = h(E, P, C, x, M, 5, s[28]);
x = h(x, E, P, C, l, 9, s[29]);
C = h(C, x, E, P, v, 14, s[30]);
E = u(E, P = h(P, C, x, E, k, 20, s[31]), C, x, g, 4, s[32]);
x = u(x, E, P, C, y, 11, s[33]);
C = u(C, x, E, P, S, 16, s[34]);
P = u(P, C, x, E, A, 23, s[35]);
E = u(E, P, C, x, c, 4, s[36]);
x = u(x, E, P, C, b, 11, s[37]);
C = u(C, x, E, P, v, 16, s[38]);
P = u(P, C, x, E, w, 23, s[39]);
E = u(E, P, C, x, M, 4, s[40]);
x = u(x, E, P, C, o, 11, s[41]);
C = u(C, x, E, P, p, 16, s[42]);
P = u(P, C, x, E, m, 23, s[43]);
E = u(E, P, C, x, _, 4, s[44]);
x = u(x, E, P, C, k, 11, s[45]);
C = u(C, x, E, P, I, 16, s[46]);
E = d(E, P = u(P, C, x, E, l, 23, s[47]), C, x, o, 6, s[48]);
x = d(x, E, P, C, v, 10, s[49]);
C = d(C, x, E, P, A, 15, s[50]);
P = d(P, C, x, E, g, 21, s[51]);
E = d(E, P, C, x, k, 6, s[52]);
x = d(x, E, P, C, p, 10, s[53]);
C = d(C, x, E, P, w, 15, s[54]);
P = d(P, C, x, E, c, 21, s[55]);
E = d(E, P, C, x, y, 6, s[56]);
x = d(x, E, P, C, I, 10, s[57]);
C = d(C, x, E, P, m, 15, s[58]);
P = d(P, C, x, E, M, 21, s[59]);
E = d(E, P, C, x, b, 6, s[60]);
x = d(x, E, P, C, S, 10, s[61]);
C = d(C, x, E, P, l, 15, s[62]);
P = d(P, C, x, E, _, 21, s[63]);
a[0] = a[0] + E | 0;
a[1] = a[1] + P | 0;
a[2] = a[2] + C | 0;
a[3] = a[3] + x | 0;
},
_doFinalize: function() {
var t = this._data, i = t.words, r = 8 * this._nDataBytes, n = 8 * t.sigBytes;
i[n >>> 5] |= 128 << 24 - n % 32;
var a = e.floor(r / 4294967296), s = r;
i[15 + (n + 64 >>> 9 << 4)] = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8);
i[14 + (n + 64 >>> 9 << 4)] = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8);
t.sigBytes = 4 * (i.length + 1);
this._process();
for (var o = this._hash, c = o.words, f = 0; f < 4; f++) {
var h = c[f];
c[f] = 16711935 & (h << 8 | h >>> 24) | 4278255360 & (h << 24 | h >>> 8);
}
return o;
},
clone: function() {
var e = n.clone.call(this);
e._hash = this._hash.clone();
return e;
}
});
function f(e, t, i, r, n, a, s) {
var o = e + (t & i | ~t & r) + n + s;
return (o << a | o >>> 32 - a) + t;
}
function h(e, t, i, r, n, a, s) {
var o = e + (t & r | i & ~r) + n + s;
return (o << a | o >>> 32 - a) + t;
}
function u(e, t, i, r, n, a, s) {
var o = e + (t ^ i ^ r) + n + s;
return (o << a | o >>> 32 - a) + t;
}
function d(e, t, i, r, n, a, s) {
var o = e + (i ^ (t | ~r)) + n + s;
return (o << a | o >>> 32 - a) + t;
}
t.MD5 = n._createHelper(c);
t.HmacMD5 = n._createHmacHelper(c);
})(Math);
(function() {
var e = o, t = e.lib, i = t.WordArray, r = t.Hasher, n = e.algo, a = [], s = n.SHA1 = r.extend({
_doReset: function() {
this._hash = new i.init([ 1732584193, 4023233417, 2562383102, 271733878, 3285377520 ]);
},
_doProcessBlock: function(e, t) {
for (var i = this._hash.words, r = i[0], n = i[1], s = i[2], o = i[3], c = i[4], f = 0; f < 80; f++) {
if (f < 16) a[f] = 0 | e[t + f]; else {
var h = a[f - 3] ^ a[f - 8] ^ a[f - 14] ^ a[f - 16];
a[f] = h << 1 | h >>> 31;
}
var u = (r << 5 | r >>> 27) + c + a[f];
u += f < 20 ? 1518500249 + (n & s | ~n & o) : f < 40 ? 1859775393 + (n ^ s ^ o) : f < 60 ? (n & s | n & o | s & o) - 1894007588 : (n ^ s ^ o) - 899497514;
c = o;
o = s;
s = n << 30 | n >>> 2;
n = r;
r = u;
}
i[0] = i[0] + r | 0;
i[1] = i[1] + n | 0;
i[2] = i[2] + s | 0;
i[3] = i[3] + o | 0;
i[4] = i[4] + c | 0;
},
_doFinalize: function() {
var e = this._data, t = e.words, i = 8 * this._nDataBytes, r = 8 * e.sigBytes;
t[r >>> 5] |= 128 << 24 - r % 32;
t[14 + (r + 64 >>> 9 << 4)] = Math.floor(i / 4294967296);
t[15 + (r + 64 >>> 9 << 4)] = i;
e.sigBytes = 4 * t.length;
this._process();
return this._hash;
},
clone: function() {
var e = r.clone.call(this);
e._hash = this._hash.clone();
return e;
}
});
e.SHA1 = r._createHelper(s);
e.HmacSHA1 = r._createHmacHelper(s);
})();
(function(e) {
var t = o, i = t.lib, r = i.WordArray, n = i.Hasher, a = t.algo, s = [], c = [];
(function() {
function t(t) {
for (var i = e.sqrt(t), r = 2; r <= i; r++) if (!(t % r)) return !1;
return !0;
}
function i(e) {
return 4294967296 * (e - (0 | e)) | 0;
}
for (var r = 2, n = 0; n < 64; ) {
if (t(r)) {
n < 8 && (s[n] = i(e.pow(r, .5)));
c[n] = i(e.pow(r, 1 / 3));
n++;
}
r++;
}
})();
var f = [], h = a.SHA256 = n.extend({
_doReset: function() {
this._hash = new r.init(s.slice(0));
},
_doProcessBlock: function(e, t) {
for (var i = this._hash.words, r = i[0], n = i[1], a = i[2], s = i[3], o = i[4], h = i[5], u = i[6], d = i[7], l = 0; l < 64; l++) {
if (l < 16) f[l] = 0 | e[t + l]; else {
var p = f[l - 15], b = (p << 25 | p >>> 7) ^ (p << 14 | p >>> 18) ^ p >>> 3, g = f[l - 2], m = (g << 15 | g >>> 17) ^ (g << 13 | g >>> 19) ^ g >>> 10;
f[l] = b + f[l - 7] + m + f[l - 16];
}
var v = r & n ^ r & a ^ n & a, y = (r << 30 | r >>> 2) ^ (r << 19 | r >>> 13) ^ (r << 10 | r >>> 22), _ = d + ((o << 26 | o >>> 6) ^ (o << 21 | o >>> 11) ^ (o << 7 | o >>> 25)) + (o & h ^ ~o & u) + c[l] + f[l];
d = u;
u = h;
h = o;
o = s + _ | 0;
s = a;
a = n;
n = r;
r = _ + (y + v) | 0;
}
i[0] = i[0] + r | 0;
i[1] = i[1] + n | 0;
i[2] = i[2] + a | 0;
i[3] = i[3] + s | 0;
i[4] = i[4] + o | 0;
i[5] = i[5] + h | 0;
i[6] = i[6] + u | 0;
i[7] = i[7] + d | 0;
},
_doFinalize: function() {
var t = this._data, i = t.words, r = 8 * this._nDataBytes, n = 8 * t.sigBytes;
i[n >>> 5] |= 128 << 24 - n % 32;
i[14 + (n + 64 >>> 9 << 4)] = e.floor(r / 4294967296);
i[15 + (n + 64 >>> 9 << 4)] = r;
t.sigBytes = 4 * i.length;
this._process();
return this._hash;
},
clone: function() {
var e = n.clone.call(this);
e._hash = this._hash.clone();
return e;
}
});
t.SHA256 = n._createHelper(h);
t.HmacSHA256 = n._createHmacHelper(h);
})(Math);
(function() {
var e = o, t = e.lib.WordArray, i = e.algo, r = i.SHA256, n = i.SHA224 = r.extend({
_doReset: function() {
this._hash = new t.init([ 3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428 ]);
},
_doFinalize: function() {
var e = r._doFinalize.call(this);
e.sigBytes -= 4;
return e;
}
});
e.SHA224 = r._createHelper(n);
e.HmacSHA224 = r._createHmacHelper(n);
})();
(function() {
var e = o, t = e.lib.Hasher, i = e.x64, r = i.Word, n = i.WordArray, a = e.algo;
function s() {
return r.create.apply(r, arguments);
}
var c = [ s(1116352408, 3609767458), s(1899447441, 602891725), s(3049323471, 3964484399), s(3921009573, 2173295548), s(961987163, 4081628472), s(1508970993, 3053834265), s(2453635748, 2937671579), s(2870763221, 3664609560), s(3624381080, 2734883394), s(310598401, 1164996542), s(607225278, 1323610764), s(1426881987, 3590304994), s(1925078388, 4068182383), s(2162078206, 991336113), s(2614888103, 633803317), s(3248222580, 3479774868), s(3835390401, 2666613458), s(4022224774, 944711139), s(264347078, 2341262773), s(604807628, 2007800933), s(770255983, 1495990901), s(1249150122, 1856431235), s(1555081692, 3175218132), s(1996064986, 2198950837), s(2554220882, 3999719339), s(2821834349, 766784016), s(2952996808, 2566594879), s(3210313671, 3203337956), s(3336571891, 1034457026), s(3584528711, 2466948901), s(113926993, 3758326383), s(338241895, 168717936), s(666307205, 1188179964), s(773529912, 1546045734), s(1294757372, 1522805485), s(1396182291, 2643833823), s(1695183700, 2343527390), s(1986661051, 1014477480), s(2177026350, 1206759142), s(2456956037, 344077627), s(2730485921, 1290863460), s(2820302411, 3158454273), s(3259730800, 3505952657), s(3345764771, 106217008), s(3516065817, 3606008344), s(3600352804, 1432725776), s(4094571909, 1467031594), s(275423344, 851169720), s(430227734, 3100823752), s(506948616, 1363258195), s(659060556, 3750685593), s(883997877, 3785050280), s(958139571, 3318307427), s(1322822218, 3812723403), s(1537002063, 2003034995), s(1747873779, 3602036899), s(1955562222, 1575990012), s(2024104815, 1125592928), s(2227730452, 2716904306), s(2361852424, 442776044), s(2428436474, 593698344), s(2756734187, 3733110249), s(3204031479, 2999351573), s(3329325298, 3815920427), s(3391569614, 3928383900), s(3515267271, 566280711), s(3940187606, 3454069534), s(4118630271, 4000239992), s(116418474, 1914138554), s(174292421, 2731055270), s(289380356, 3203993006), s(460393269, 320620315), s(685471733, 587496836), s(852142971, 1086792851), s(1017036298, 365543100), s(1126000580, 2618297676), s(1288033470, 3409855158), s(1501505948, 4234509866), s(1607167915, 987167468), s(1816402316, 1246189591) ], f = [];
(function() {
for (var e = 0; e < 80; e++) f[e] = s();
})();
var h = a.SHA512 = t.extend({
_doReset: function() {
this._hash = new n.init([ new r.init(1779033703, 4089235720), new r.init(3144134277, 2227873595), new r.init(1013904242, 4271175723), new r.init(2773480762, 1595750129), new r.init(1359893119, 2917565137), new r.init(2600822924, 725511199), new r.init(528734635, 4215389547), new r.init(1541459225, 327033209) ]);
},
_doProcessBlock: function(e, t) {
for (var i = this._hash.words, r = i[0], n = i[1], a = i[2], s = i[3], o = i[4], h = i[5], u = i[6], d = i[7], l = r.high, p = r.low, b = n.high, g = n.low, m = a.high, v = a.low, y = s.high, _ = s.low, w = o.high, S = o.low, k = h.high, M = h.low, A = u.high, I = u.low, E = d.high, P = d.low, C = l, x = p, O = b, N = g, T = m, j = v, R = y, D = _, B = w, L = S, U = k, q = M, F = A, z = I, H = E, J = P, K = 0; K < 80; K++) {
var W, V, G = f[K];
if (K < 16) {
V = G.high = 0 | e[t + 2 * K];
W = G.low = 0 | e[t + 2 * K + 1];
} else {
var Y = f[K - 15], X = Y.high, Z = Y.low, Q = (X >>> 1 | Z << 31) ^ (X >>> 8 | Z << 24) ^ X >>> 7, $ = (Z >>> 1 | X << 31) ^ (Z >>> 8 | X << 24) ^ (Z >>> 7 | X << 25), ee = f[K - 2], te = ee.high, ie = ee.low, re = (te >>> 19 | ie << 13) ^ (te << 3 | ie >>> 29) ^ te >>> 6, ne = (ie >>> 19 | te << 13) ^ (ie << 3 | te >>> 29) ^ (ie >>> 6 | te << 26), ae = f[K - 7], se = ae.high, oe = ae.low, ce = f[K - 16], fe = ce.high, he = ce.low;
V = (V = (V = Q + se + ((W = $ + oe) >>> 0 < $ >>> 0 ? 1 : 0)) + re + ((W += ne) >>> 0 < ne >>> 0 ? 1 : 0)) + fe + ((W += he) >>> 0 < he >>> 0 ? 1 : 0);
G.high = V;
G.low = W;
}
var ue, de = B & U ^ ~B & F, le = L & q ^ ~L & z, pe = C & O ^ C & T ^ O & T, be = x & N ^ x & j ^ N & j, ge = (C >>> 28 | x << 4) ^ (C << 30 | x >>> 2) ^ (C << 25 | x >>> 7), me = (x >>> 28 | C << 4) ^ (x << 30 | C >>> 2) ^ (x << 25 | C >>> 7), ve = (B >>> 14 | L << 18) ^ (B >>> 18 | L << 14) ^ (B << 23 | L >>> 9), ye = (L >>> 14 | B << 18) ^ (L >>> 18 | B << 14) ^ (L << 23 | B >>> 9), _e = c[K], we = _e.high, Se = _e.low, ke = H + ve + ((ue = J + ye) >>> 0 < J >>> 0 ? 1 : 0), Me = me + be;
H = F;
J = z;
F = U;
z = q;
U = B;
q = L;
B = R + (ke = (ke = (ke = ke + de + ((ue += le) >>> 0 < le >>> 0 ? 1 : 0)) + we + ((ue += Se) >>> 0 < Se >>> 0 ? 1 : 0)) + V + ((ue += W) >>> 0 < W >>> 0 ? 1 : 0)) + ((L = D + ue | 0) >>> 0 < D >>> 0 ? 1 : 0) | 0;
R = T;
D = j;
T = O;
j = N;
O = C;
N = x;
C = ke + (ge + pe + (Me >>> 0 < me >>> 0 ? 1 : 0)) + ((x = ue + Me | 0) >>> 0 < ue >>> 0 ? 1 : 0) | 0;
}
p = r.low = p + x;
r.high = l + C + (p >>> 0 < x >>> 0 ? 1 : 0);
g = n.low = g + N;
n.high = b + O + (g >>> 0 < N >>> 0 ? 1 : 0);
v = a.low = v + j;
a.high = m + T + (v >>> 0 < j >>> 0 ? 1 : 0);
_ = s.low = _ + D;
s.high = y + R + (_ >>> 0 < D >>> 0 ? 1 : 0);
S = o.low = S + L;
o.high = w + B + (S >>> 0 < L >>> 0 ? 1 : 0);
M = h.low = M + q;
h.high = k + U + (M >>> 0 < q >>> 0 ? 1 : 0);
I = u.low = I + z;
u.high = A + F + (I >>> 0 < z >>> 0 ? 1 : 0);
P = d.low = P + J;
d.high = E + H + (P >>> 0 < J >>> 0 ? 1 : 0);
},
_doFinalize: function() {
var e = this._data, t = e.words, i = 8 * this._nDataBytes, r = 8 * e.sigBytes;
t[r >>> 5] |= 128 << 24 - r % 32;
t[30 + (r + 128 >>> 10 << 5)] = Math.floor(i / 4294967296);
t[31 + (r + 128 >>> 10 << 5)] = i;
e.sigBytes = 4 * t.length;
this._process();
return this._hash.toX32();
},
clone: function() {
var e = t.clone.call(this);
e._hash = this._hash.clone();
return e;
},
blockSize: 32
});
e.SHA512 = t._createHelper(h);
e.HmacSHA512 = t._createHmacHelper(h);
})();
(function() {
var e = o, t = e.x64, i = t.Word, r = t.WordArray, n = e.algo, a = n.SHA512, s = n.SHA384 = a.extend({
_doReset: function() {
this._hash = new r.init([ new i.init(3418070365, 3238371032), new i.init(1654270250, 914150663), new i.init(2438529370, 812702999), new i.init(355462360, 4144912697), new i.init(1731405415, 4290775857), new i.init(2394180231, 1750603025), new i.init(3675008525, 1694076839), new i.init(1203062813, 3204075428) ]);
},
_doFinalize: function() {
var e = a._doFinalize.call(this);
e.sigBytes -= 16;
return e;
}
});
e.SHA384 = a._createHelper(s);
e.HmacSHA384 = a._createHmacHelper(s);
})();
(function(e) {
var t = o, i = t.lib, r = i.WordArray, n = i.Hasher, a = t.x64.Word, s = t.algo, c = [], f = [], h = [];
(function() {
for (var e = 1, t = 0, i = 0; i < 24; i++) {
c[e + 5 * t] = (i + 1) * (i + 2) / 2 % 64;
var r = (2 * e + 3 * t) % 5;
e = t % 5;
t = r;
}
for (e = 0; e < 5; e++) for (t = 0; t < 5; t++) f[e + 5 * t] = t + (2 * e + 3 * t) % 5 * 5;
for (var n = 1, s = 0; s < 24; s++) {
for (var o = 0, u = 0, d = 0; d < 7; d++) {
if (1 & n) {
var l = (1 << d) - 1;
l < 32 ? u ^= 1 << l : o ^= 1 << l - 32;
}
128 & n ? n = n << 1 ^ 113 : n <<= 1;
}
h[s] = a.create(o, u);
}
})();
var u = [];
(function() {
for (var e = 0; e < 25; e++) u[e] = a.create();
})();
var d = s.SHA3 = n.extend({
cfg: n.cfg.extend({
outputLength: 512
}),
_doReset: function() {
for (var e = this._state = [], t = 0; t < 25; t++) e[t] = new a.init();
this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32;
},
_doProcessBlock: function(e, t) {
for (var i = this._state, r = this.blockSize / 2, n = 0; n < r; n++) {
var a = e[t + 2 * n], s = e[t + 2 * n + 1];
a = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8);
s = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8);
(P = i[n]).high ^= s;
P.low ^= a;
}
for (var o = 0; o < 24; o++) {
for (var d = 0; d < 5; d++) {
for (var l = 0, p = 0, b = 0; b < 5; b++) {
l ^= (P = i[d + 5 * b]).high;
p ^= P.low;
}
var g = u[d];
g.high = l;
g.low = p;
}
for (d = 0; d < 5; d++) {
var m = u[(d + 4) % 5], v = u[(d + 1) % 5], y = v.high, _ = v.low;
for (l = m.high ^ (y << 1 | _ >>> 31), p = m.low ^ (_ << 1 | y >>> 31), b = 0; b < 5; b++) {
(P = i[d + 5 * b]).high ^= l;
P.low ^= p;
}
}
for (var w = 1; w < 25; w++) {
var S = (P = i[w]).high, k = P.low, M = c[w];
if (M < 32) {
l = S << M | k >>> 32 - M;
p = k << M | S >>> 32 - M;
} else {
l = k << M - 32 | S >>> 64 - M;
p = S << M - 32 | k >>> 64 - M;
}
var A = u[f[w]];
A.high = l;
A.low = p;
}
var I = u[0], E = i[0];
I.high = E.high;
I.low = E.low;
for (d = 0; d < 5; d++) for (b = 0; b < 5; b++) {
var P = i[w = d + 5 * b], C = u[w], x = u[(d + 1) % 5 + 5 * b], O = u[(d + 2) % 5 + 5 * b];
P.high = C.high ^ ~x.high & O.high;
P.low = C.low ^ ~x.low & O.low;
}
P = i[0];
var N = h[o];
P.high ^= N.high;
P.low ^= N.low;
}
},
_doFinalize: function() {
var t = this._data, i = t.words, n = (this._nDataBytes, 8 * t.sigBytes), a = 32 * this.blockSize;
i[n >>> 5] |= 1 << 24 - n % 32;
i[(e.ceil((n + 1) / a) * a >>> 5) - 1] |= 128;
t.sigBytes = 4 * i.length;
this._process();
for (var s = this._state, o = this.cfg.outputLength / 8, c = o / 8, f = [], h = 0; h < c; h++) {
var u = s[h], d = u.high, l = u.low;
d = 16711935 & (d << 8 | d >>> 24) | 4278255360 & (d << 24 | d >>> 8);
l = 16711935 & (l << 8 | l >>> 24) | 4278255360 & (l << 24 | l >>> 8);
f.push(l);
f.push(d);
}
return new r.init(f, o);
},
clone: function() {
for (var e = n.clone.call(this), t = e._state = this._state.slice(0), i = 0; i < 25; i++) t[i] = t[i].clone();
return e;
}
});
t.SHA3 = n._createHelper(d);
t.HmacSHA3 = n._createHmacHelper(d);
})(Math);
(function() {
var e = o, t = e.lib, i = t.WordArray, r = t.Hasher, n = e.algo, a = i.create([ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13 ]), s = i.create([ 5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11 ]), c = i.create([ 11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6 ]), f = i.create([ 8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11 ]), h = i.create([ 0, 1518500249, 1859775393, 2400959708, 2840853838 ]), u = i.create([ 1352829926, 1548603684, 1836072691, 2053994217, 0 ]), d = n.RIPEMD160 = r.extend({
_doReset: function() {
this._hash = i.create([ 1732584193, 4023233417, 2562383102, 271733878, 3285377520 ]);
},
_doProcessBlock: function(e, t) {
for (var i = 0; i < 16; i++) {
var r = t + i, n = e[r];
e[r] = 16711935 & (n << 8 | n >>> 24) | 4278255360 & (n << 24 | n >>> 8);
}
var o, d, y, _, w, S, k, M, A, I, E, P = this._hash.words, C = h.words, x = u.words, O = a.words, N = s.words, T = c.words, j = f.words;
S = o = P[0];
k = d = P[1];
M = y = P[2];
A = _ = P[3];
I = w = P[4];
for (i = 0; i < 80; i += 1) {
E = o + e[t + O[i]] | 0;
E += i < 16 ? l(d, y, _) + C[0] : i < 32 ? p(d, y, _) + C[1] : i < 48 ? b(d, y, _) + C[2] : i < 64 ? g(d, y, _) + C[3] : m(d, y, _) + C[4];
E = (E = v(E |= 0, T[i])) + w | 0;
o = w;
w = _;
_ = v(y, 10);
y = d;
d = E;
E = S + e[t + N[i]] | 0;
E += i < 16 ? m(k, M, A) + x[0] : i < 32 ? g(k, M, A) + x[1] : i < 48 ? b(k, M, A) + x[2] : i < 64 ? p(k, M, A) + x[3] : l(k, M, A) + x[4];
E = (E = v(E |= 0, j[i])) + I | 0;
S = I;
I = A;
A = v(M, 10);
M = k;
k = E;
}
E = P[1] + y + A | 0;
P[1] = P[2] + _ + I | 0;
P[2] = P[3] + w + S | 0;
P[3] = P[4] + o + k | 0;
P[4] = P[0] + d + M | 0;
P[0] = E;
},
_doFinalize: function() {
var e = this._data, t = e.words, i = 8 * this._nDataBytes, r = 8 * e.sigBytes;
t[r >>> 5] |= 128 << 24 - r % 32;
t[14 + (r + 64 >>> 9 << 4)] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8);
e.sigBytes = 4 * (t.length + 1);
this._process();
for (var n = this._hash, a = n.words, s = 0; s < 5; s++) {
var o = a[s];
a[s] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8);
}
return n;
},
clone: function() {
var e = r.clone.call(this);
e._hash = this._hash.clone();
return e;
}
});
function l(e, t, i) {
return e ^ t ^ i;
}
function p(e, t, i) {
return e & t | ~e & i;
}
function b(e, t, i) {
return (e | ~t) ^ i;
}
function g(e, t, i) {
return e & i | t & ~i;
}
function m(e, t, i) {
return e ^ (t | ~i);
}
function v(e, t) {
return e << t | e >>> 32 - t;
}
e.RIPEMD160 = r._createHelper(d);
e.HmacRIPEMD160 = r._createHmacHelper(d);
})(Math);
(function() {
var e = o, t = e.lib.Base, i = e.enc.Utf8;
e.algo.HMAC = t.extend({
init: function(e, t) {
e = this._hasher = new e.init();
"string" == typeof t && (t = i.parse(t));
var r = e.blockSize, n = 4 * r;
t.sigBytes > n && (t = e.finalize(t));
t.clamp();
for (var a = this._oKey = t.clone(), s = this._iKey = t.clone(), o = a.words, c = s.words, f = 0; f < r; f++) {
o[f] ^= 1549556828;
c[f] ^= 909522486;
}
a.sigBytes = s.sigBytes = n;
this.reset();
},
reset: function() {
var e = this._hasher;
e.reset();
e.update(this._iKey);
},
update: function(e) {
this._hasher.update(e);
return this;
},
finalize: function(e) {
var t = this._hasher, i = t.finalize(e);
t.reset();
return t.finalize(this._oKey.clone().concat(i));
}
});
})();
(function() {
var e = o, t = e.lib, i = t.Base, r = t.WordArray, n = e.algo, a = n.SHA1, s = n.HMAC, c = n.PBKDF2 = i.extend({
cfg: i.extend({
keySize: 4,
hasher: a,
iterations: 1
}),
init: function(e) {
this.cfg = this.cfg.extend(e);
},
compute: function(e, t) {
for (var i = this.cfg, n = s.create(i.hasher, e), a = r.create(), o = r.create([ 1 ]), c = a.words, f = o.words, h = i.keySize, u = i.iterations; c.length < h; ) {
var d = n.update(t).finalize(o);
n.reset();
for (var l = d.words, p = l.length, b = d, g = 1; g < u; g++) {
b = n.finalize(b);
n.reset();
for (var m = b.words, v = 0; v < p; v++) l[v] ^= m[v];
}
a.concat(d);
f[0]++;
}
a.sigBytes = 4 * h;
return a;
}
});
e.PBKDF2 = function(e, t, i) {
return c.create(i).compute(e, t);
};
})();
(function() {
var e = o, t = e.lib, i = t.Base, r = t.WordArray, n = e.algo, a = n.MD5, s = n.EvpKDF = i.extend({
cfg: i.extend({
keySize: 4,
hasher: a,
iterations: 1
}),
init: function(e) {
this.cfg = this.cfg.extend(e);
},
compute: function(e, t) {
for (var i, n = this.cfg, a = n.hasher.create(), s = r.create(), o = s.words, c = n.keySize, f = n.iterations; o.length < c; ) {
i && a.update(i);
i = a.update(e).finalize(t);
a.reset();
for (var h = 1; h < f; h++) {
i = a.finalize(i);
a.reset();
}
s.concat(i);
}
s.sigBytes = 4 * c;
return s;
}
});
e.EvpKDF = function(e, t, i) {
return s.create(i).compute(e, t);
};
})();
o.lib.Cipher || function(e) {
var t = o, i = t.lib, r = i.Base, n = i.WordArray, a = i.BufferedBlockAlgorithm, s = t.enc, c = (s.Utf8, 
s.Base64), f = t.algo.EvpKDF, h = i.Cipher = a.extend({
cfg: r.extend(),
createEncryptor: function(e, t) {
return this.create(this._ENC_XFORM_MODE, e, t);
},
createDecryptor: function(e, t) {
return this.create(this._DEC_XFORM_MODE, e, t);
},
init: function(e, t, i) {
this.cfg = this.cfg.extend(i);
this._xformMode = e;
this._key = t;
this.reset();
},
reset: function() {
a.reset.call(this);
this._doReset();
},
process: function(e) {
this._append(e);
return this._process();
},
finalize: function(e) {
e && this._append(e);
return this._doFinalize();
},
keySize: 4,
ivSize: 4,
_ENC_XFORM_MODE: 1,
_DEC_XFORM_MODE: 2,
_createHelper: function() {
function e(e) {
return "string" == typeof e ? y : m;
}
return function(t) {
return {
encrypt: function(i, r, n) {
return e(r).encrypt(t, i, r, n);
},
decrypt: function(i, r, n) {
return e(r).decrypt(t, i, r, n);
}
};
};
}()
}), u = (i.StreamCipher = h.extend({
_doFinalize: function() {
return this._process(!0);
},
blockSize: 1
}), t.mode = {}), d = i.BlockCipherMode = r.extend({
createEncryptor: function(e, t) {
return this.Encryptor.create(e, t);
},
createDecryptor: function(e, t) {
return this.Decryptor.create(e, t);
},
init: function(e, t) {
this._cipher = e;
this._iv = t;
}
}), l = u.CBC = function() {
var t = d.extend();
t.Encryptor = t.extend({
processBlock: function(e, t) {
var r = this._cipher, n = r.blockSize;
i.call(this, e, t, n);
r.encryptBlock(e, t);
this._prevBlock = e.slice(t, t + n);
}
});
t.Decryptor = t.extend({
processBlock: function(e, t) {
var r = this._cipher, n = r.blockSize, a = e.slice(t, t + n);
r.decryptBlock(e, t);
i.call(this, e, t, n);
this._prevBlock = a;
}
});
function i(t, i, r) {
var n, a = this._iv;
if (a) {
n = a;
this._iv = e;
} else n = this._prevBlock;
for (var s = 0; s < r; s++) t[i + s] ^= n[s];
}
return t;
}(), p = (t.pad = {}).Pkcs7 = {
pad: function(e, t) {
for (var i = 4 * t, r = i - e.sigBytes % i, a = r << 24 | r << 16 | r << 8 | r, s = [], o = 0; o < r; o += 4) s.push(a);
var c = n.create(s, r);
e.concat(c);
},
unpad: function(e) {
var t = 255 & e.words[e.sigBytes - 1 >>> 2];
e.sigBytes -= t;
}
}, b = (i.BlockCipher = h.extend({
cfg: h.cfg.extend({
mode: l,
padding: p
}),
reset: function() {
var e;
h.reset.call(this);
var t = this.cfg, i = t.iv, r = t.mode;
if (this._xformMode == this._ENC_XFORM_MODE) e = r.createEncryptor; else {
e = r.createDecryptor;
this._minBufferSize = 1;
}
if (this._mode && this._mode.__creator == e) this._mode.init(this, i && i.words); else {
this._mode = e.call(r, this, i && i.words);
this._mode.__creator = e;
}
},
_doProcessBlock: function(e, t) {
this._mode.processBlock(e, t);
},
_doFinalize: function() {
var e, t = this.cfg.padding;
if (this._xformMode == this._ENC_XFORM_MODE) {
t.pad(this._data, this.blockSize);
e = this._process(!0);
} else {
e = this._process(!0);
t.unpad(e);
}
return e;
},
blockSize: 4
}), i.CipherParams = r.extend({
init: function(e) {
this.mixIn(e);
},
toString: function(e) {
return (e || this.formatter).stringify(this);
}
})), g = (t.format = {}).OpenSSL = {
stringify: function(e) {
var t = e.ciphertext, i = e.salt;
return (i ? n.create([ 1398893684, 1701076831 ]).concat(i).concat(t) : t).toString(c);
},
parse: function(e) {
var t, i = c.parse(e), r = i.words;
if (1398893684 == r[0] && 1701076831 == r[1]) {
t = n.create(r.slice(2, 4));
r.splice(0, 4);
i.sigBytes -= 16;
}
return b.create({
ciphertext: i,
salt: t
});
}
}, m = i.SerializableCipher = r.extend({
cfg: r.extend({
format: g
}),
encrypt: function(e, t, i, r) {
r = this.cfg.extend(r);
var n = e.createEncryptor(i, r), a = n.finalize(t), s = n.cfg;
return b.create({
ciphertext: a,
key: i,
iv: s.iv,
algorithm: e,
mode: s.mode,
padding: s.padding,
blockSize: e.blockSize,
formatter: r.format
});
},
decrypt: function(e, t, i, r) {
r = this.cfg.extend(r);
t = this._parse(t, r.format);
return e.createDecryptor(i, r).finalize(t.ciphertext);
},
_parse: function(e, t) {
return "string" == typeof e ? t.parse(e, this) : e;
}
}), v = (t.kdf = {}).OpenSSL = {
execute: function(e, t, i, r) {
r || (r = n.random(8));
var a = f.create({
keySize: t + i
}).compute(e, r), s = n.create(a.words.slice(t), 4 * i);
a.sigBytes = 4 * t;
return b.create({
key: a,
iv: s,
salt: r
});
}
}, y = i.PasswordBasedCipher = m.extend({
cfg: m.cfg.extend({
kdf: v
}),
encrypt: function(e, t, i, r) {
var n = (r = this.cfg.extend(r)).kdf.execute(i, e.keySize, e.ivSize);
r.iv = n.iv;
var a = m.encrypt.call(this, e, t, n.key, r);
a.mixIn(n);
return a;
},
decrypt: function(e, t, i, r) {
r = this.cfg.extend(r);
t = this._parse(t, r.format);
var n = r.kdf.execute(i, e.keySize, e.ivSize, t.salt);
r.iv = n.iv;
return m.decrypt.call(this, e, t, n.key, r);
}
});
}();
o.mode.CFB = function() {
var e = o.lib.BlockCipherMode.extend();
e.Encryptor = e.extend({
processBlock: function(e, i) {
var r = this._cipher, n = r.blockSize;
t.call(this, e, i, n, r);
this._prevBlock = e.slice(i, i + n);
}
});
e.Decryptor = e.extend({
processBlock: function(e, i) {
var r = this._cipher, n = r.blockSize, a = e.slice(i, i + n);
t.call(this, e, i, n, r);
this._prevBlock = a;
}
});
function t(e, t, i, r) {
var n, a = this._iv;
if (a) {
n = a.slice(0);
this._iv = void 0;
} else n = this._prevBlock;
r.encryptBlock(n, 0);
for (var s = 0; s < i; s++) e[t + s] ^= n[s];
}
return e;
}();
o.mode.CTR = function() {
var e = o.lib.BlockCipherMode.extend(), t = e.Encryptor = e.extend({
processBlock: function(e, t) {
var i = this._cipher, r = i.blockSize, n = this._iv, a = this._counter;
if (n) {
a = this._counter = n.slice(0);
this._iv = void 0;
}
var s = a.slice(0);
i.encryptBlock(s, 0);
a[r - 1] = a[r - 1] + 1 | 0;
for (var o = 0; o < r; o++) e[t + o] ^= s[o];
}
});
e.Decryptor = t;
return e;
}();
o.mode.CTRGladman = function() {
var e = o.lib.BlockCipherMode.extend();
function t(e) {
if (255 == (e >> 24 & 255)) {
var t = e >> 16 & 255, i = e >> 8 & 255, r = 255 & e;
if (255 === t) {
t = 0;
if (255 === i) {
i = 0;
255 === r ? r = 0 : ++r;
} else ++i;
} else ++t;
e = 0;
e += t << 16;
e += i << 8;
e += r;
} else e += 1 << 24;
return e;
}
function i(e) {
0 === (e[0] = t(e[0])) && (e[1] = t(e[1]));
return e;
}
var r = e.Encryptor = e.extend({
processBlock: function(e, t) {
var r = this._cipher, n = r.blockSize, a = this._iv, s = this._counter;
if (a) {
s = this._counter = a.slice(0);
this._iv = void 0;
}
i(s);
var o = s.slice(0);
r.encryptBlock(o, 0);
for (var c = 0; c < n; c++) e[t + c] ^= o[c];
}
});
e.Decryptor = r;
return e;
}();
o.mode.OFB = function() {
var e = o.lib.BlockCipherMode.extend(), t = e.Encryptor = e.extend({
processBlock: function(e, t) {
var i = this._cipher, r = i.blockSize, n = this._iv, a = this._keystream;
if (n) {
a = this._keystream = n.slice(0);
this._iv = void 0;
}
i.encryptBlock(a, 0);
for (var s = 0; s < r; s++) e[t + s] ^= a[s];
}
});
e.Decryptor = t;
return e;
}();
o.mode.ECB = function() {
var e = o.lib.BlockCipherMode.extend();
e.Encryptor = e.extend({
processBlock: function(e, t) {
this._cipher.encryptBlock(e, t);
}
});
e.Decryptor = e.extend({
processBlock: function(e, t) {
this._cipher.decryptBlock(e, t);
}
});
return e;
}();
o.pad.AnsiX923 = {
pad: function(e, t) {
var i = e.sigBytes, r = 4 * t, n = r - i % r, a = i + n - 1;
e.clamp();
e.words[a >>> 2] |= n << 24 - a % 4 * 8;
e.sigBytes += n;
},
unpad: function(e) {
var t = 255 & e.words[e.sigBytes - 1 >>> 2];
e.sigBytes -= t;
}
};
o.pad.Iso10126 = {
pad: function(e, t) {
var i = 4 * t, r = i - e.sigBytes % i;
e.concat(o.lib.WordArray.random(r - 1)).concat(o.lib.WordArray.create([ r << 24 ], 1));
},
unpad: function(e) {
var t = 255 & e.words[e.sigBytes - 1 >>> 2];
e.sigBytes -= t;
}
};
o.pad.Iso97971 = {
pad: function(e, t) {
e.concat(o.lib.WordArray.create([ 2147483648 ], 1));
o.pad.ZeroPadding.pad(e, t);
},
unpad: function(e) {
o.pad.ZeroPadding.unpad(e);
e.sigBytes--;
}
};
o.pad.ZeroPadding = {
pad: function(e, t) {
var i = 4 * t;
e.clamp();
e.sigBytes += i - (e.sigBytes % i || i);
},
unpad: function(e) {
var t = e.words, i = e.sigBytes - 1;
for (i = e.sigBytes - 1; i >= 0; i--) if (t[i >>> 2] >>> 24 - i % 4 * 8 & 255) {
e.sigBytes = i + 1;
break;
}
}
};
o.pad.NoPadding = {
pad: function() {},
unpad: function() {}
};
(function() {
var e = o, t = e.lib.CipherParams, i = e.enc.Hex;
e.format.Hex = {
stringify: function(e) {
return e.ciphertext.toString(i);
},
parse: function(e) {
var r = i.parse(e);
return t.create({
ciphertext: r
});
}
};
})();
(function() {
var e = o, t = e.lib.BlockCipher, i = e.algo, r = [], n = [], a = [], s = [], c = [], f = [], h = [], u = [], d = [], l = [];
(function() {
for (var e = [], t = 0; t < 256; t++) e[t] = t < 128 ? t << 1 : t << 1 ^ 283;
var i = 0, o = 0;
for (t = 0; t < 256; t++) {
var p = o ^ o << 1 ^ o << 2 ^ o << 3 ^ o << 4;
p = p >>> 8 ^ 255 & p ^ 99;
r[i] = p;
n[p] = i;
var b = e[i], g = e[b], m = e[g], v = 257 * e[p] ^ 16843008 * p;
a[i] = v << 24 | v >>> 8;
s[i] = v << 16 | v >>> 16;
c[i] = v << 8 | v >>> 24;
f[i] = v;
v = 16843009 * m ^ 65537 * g ^ 257 * b ^ 16843008 * i;
h[p] = v << 24 | v >>> 8;
u[p] = v << 16 | v >>> 16;
d[p] = v << 8 | v >>> 24;
l[p] = v;
if (i) {
i = b ^ e[e[e[m ^ b]]];
o ^= e[e[o]];
} else i = o = 1;
}
})();
var p = [ 0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54 ], b = i.AES = t.extend({
_doReset: function() {
if (!this._nRounds || this._keyPriorReset !== this._key) {
for (var e = this._keyPriorReset = this._key, t = e.words, i = e.sigBytes / 4, n = 4 * ((this._nRounds = i + 6) + 1), a = this._keySchedule = [], s = 0; s < n; s++) if (s < i) a[s] = t[s]; else {
f = a[s - 1];
if (s % i) i > 6 && s % i == 4 && (f = r[f >>> 24] << 24 | r[f >>> 16 & 255] << 16 | r[f >>> 8 & 255] << 8 | r[255 & f]); else {
f = r[(f = f << 8 | f >>> 24) >>> 24] << 24 | r[f >>> 16 & 255] << 16 | r[f >>> 8 & 255] << 8 | r[255 & f];
f ^= p[s / i | 0] << 24;
}
a[s] = a[s - i] ^ f;
}
for (var o = this._invKeySchedule = [], c = 0; c < n; c++) {
s = n - c;
if (c % 4) var f = a[s]; else f = a[s - 4];
o[c] = c < 4 || s <= 4 ? f : h[r[f >>> 24]] ^ u[r[f >>> 16 & 255]] ^ d[r[f >>> 8 & 255]] ^ l[r[255 & f]];
}
}
},
encryptBlock: function(e, t) {
this._doCryptBlock(e, t, this._keySchedule, a, s, c, f, r);
},
decryptBlock: function(e, t) {
var i = e[t + 1];
e[t + 1] = e[t + 3];
e[t + 3] = i;
this._doCryptBlock(e, t, this._invKeySchedule, h, u, d, l, n);
i = e[t + 1];
e[t + 1] = e[t + 3];
e[t + 3] = i;
},
_doCryptBlock: function(e, t, i, r, n, a, s, o) {
for (var c = this._nRounds, f = e[t] ^ i[0], h = e[t + 1] ^ i[1], u = e[t + 2] ^ i[2], d = e[t + 3] ^ i[3], l = 4, p = 1; p < c; p++) {
var b = r[f >>> 24] ^ n[h >>> 16 & 255] ^ a[u >>> 8 & 255] ^ s[255 & d] ^ i[l++], g = r[h >>> 24] ^ n[u >>> 16 & 255] ^ a[d >>> 8 & 255] ^ s[255 & f] ^ i[l++], m = r[u >>> 24] ^ n[d >>> 16 & 255] ^ a[f >>> 8 & 255] ^ s[255 & h] ^ i[l++], v = r[d >>> 24] ^ n[f >>> 16 & 255] ^ a[h >>> 8 & 255] ^ s[255 & u] ^ i[l++];
f = b;
h = g;
u = m;
d = v;
}
b = (o[f >>> 24] << 24 | o[h >>> 16 & 255] << 16 | o[u >>> 8 & 255] << 8 | o[255 & d]) ^ i[l++], 
g = (o[h >>> 24] << 24 | o[u >>> 16 & 255] << 16 | o[d >>> 8 & 255] << 8 | o[255 & f]) ^ i[l++], 
m = (o[u >>> 24] << 24 | o[d >>> 16 & 255] << 16 | o[f >>> 8 & 255] << 8 | o[255 & h]) ^ i[l++], 
v = (o[d >>> 24] << 24 | o[f >>> 16 & 255] << 16 | o[h >>> 8 & 255] << 8 | o[255 & u]) ^ i[l++];
e[t] = b;
e[t + 1] = g;
e[t + 2] = m;
e[t + 3] = v;
},
keySize: 8
});
e.AES = t._createHelper(b);
})();
(function() {
var e = o, t = e.lib, i = t.WordArray, r = t.BlockCipher, n = e.algo, a = [ 57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4 ], s = [ 14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32 ], c = [ 1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28 ], f = [ {
0: 8421888,
268435456: 32768,
536870912: 8421378,
805306368: 2,
1073741824: 512,
1342177280: 8421890,
1610612736: 8389122,
1879048192: 8388608,
2147483648: 514,
2415919104: 8389120,
2684354560: 33280,
2952790016: 8421376,
3221225472: 32770,
3489660928: 8388610,
3758096384: 0,
4026531840: 33282,
134217728: 0,
402653184: 8421890,
671088640: 33282,
939524096: 32768,
1207959552: 8421888,
1476395008: 512,
1744830464: 8421378,
2013265920: 2,
2281701376: 8389120,
2550136832: 33280,
2818572288: 8421376,
3087007744: 8389122,
3355443200: 8388610,
3623878656: 32770,
3892314112: 514,
4160749568: 8388608,
1: 32768,
268435457: 2,
536870913: 8421888,
805306369: 8388608,
1073741825: 8421378,
1342177281: 33280,
1610612737: 512,
1879048193: 8389122,
2147483649: 8421890,
2415919105: 8421376,
2684354561: 8388610,
2952790017: 33282,
3221225473: 514,
3489660929: 8389120,
3758096385: 32770,
4026531841: 0,
134217729: 8421890,
402653185: 8421376,
671088641: 8388608,
939524097: 512,
1207959553: 32768,
1476395009: 8388610,
1744830465: 2,
2013265921: 33282,
2281701377: 32770,
2550136833: 8389122,
2818572289: 514,
3087007745: 8421888,
3355443201: 8389120,
3623878657: 0,
3892314113: 33280,
4160749569: 8421378
}, {
0: 1074282512,
16777216: 16384,
33554432: 524288,
50331648: 1074266128,
67108864: 1073741840,
83886080: 1074282496,
100663296: 1073758208,
117440512: 16,
134217728: 540672,
150994944: 1073758224,
167772160: 1073741824,
184549376: 540688,
201326592: 524304,
218103808: 0,
234881024: 16400,
251658240: 1074266112,
8388608: 1073758208,
25165824: 540688,
41943040: 16,
58720256: 1073758224,
75497472: 1074282512,
92274688: 1073741824,
109051904: 524288,
125829120: 1074266128,
142606336: 524304,
159383552: 0,
176160768: 16384,
192937984: 1074266112,
209715200: 1073741840,
226492416: 540672,
243269632: 1074282496,
260046848: 16400,
268435456: 0,
285212672: 1074266128,
301989888: 1073758224,
318767104: 1074282496,
335544320: 1074266112,
352321536: 16,
369098752: 540688,
385875968: 16384,
402653184: 16400,
419430400: 524288,
436207616: 524304,
452984832: 1073741840,
469762048: 540672,
486539264: 1073758208,
503316480: 1073741824,
520093696: 1074282512,
276824064: 540688,
293601280: 524288,
310378496: 1074266112,
327155712: 16384,
343932928: 1073758208,
360710144: 1074282512,
377487360: 16,
394264576: 1073741824,
411041792: 1074282496,
427819008: 1073741840,
444596224: 1073758224,
461373440: 524304,
478150656: 0,
494927872: 16400,
511705088: 1074266128,
528482304: 540672
}, {
0: 260,
1048576: 0,
2097152: 67109120,
3145728: 65796,
4194304: 65540,
5242880: 67108868,
6291456: 67174660,
7340032: 67174400,
8388608: 67108864,
9437184: 67174656,
10485760: 65792,
11534336: 67174404,
12582912: 67109124,
13631488: 65536,
14680064: 4,
15728640: 256,
524288: 67174656,
1572864: 67174404,
2621440: 0,
3670016: 67109120,
4718592: 67108868,
5767168: 65536,
6815744: 65540,
7864320: 260,
8912896: 4,
9961472: 256,
11010048: 67174400,
12058624: 65796,
13107200: 65792,
14155776: 67109124,
15204352: 67174660,
16252928: 67108864,
16777216: 67174656,
17825792: 65540,
18874368: 65536,
19922944: 67109120,
20971520: 256,
22020096: 67174660,
23068672: 67108868,
24117248: 0,
25165824: 67109124,
26214400: 67108864,
27262976: 4,
28311552: 65792,
29360128: 67174400,
30408704: 260,
31457280: 65796,
32505856: 67174404,
17301504: 67108864,
18350080: 260,
19398656: 67174656,
20447232: 0,
21495808: 65540,
22544384: 67109120,
23592960: 256,
24641536: 67174404,
25690112: 65536,
26738688: 67174660,
27787264: 65796,
28835840: 67108868,
29884416: 67109124,
30932992: 67174400,
31981568: 4,
33030144: 65792
}, {
0: 2151682048,
65536: 2147487808,
131072: 4198464,
196608: 2151677952,
262144: 0,
327680: 4198400,
393216: 2147483712,
458752: 4194368,
524288: 2147483648,
589824: 4194304,
655360: 64,
720896: 2147487744,
786432: 2151678016,
851968: 4160,
917504: 4096,
983040: 2151682112,
32768: 2147487808,
98304: 64,
163840: 2151678016,
229376: 2147487744,
294912: 4198400,
360448: 2151682112,
425984: 0,
491520: 2151677952,
557056: 4096,
622592: 2151682048,
688128: 4194304,
753664: 4160,
819200: 2147483648,
884736: 4194368,
950272: 4198464,
1015808: 2147483712,
1048576: 4194368,
1114112: 4198400,
1179648: 2147483712,
1245184: 0,
1310720: 4160,
1376256: 2151678016,
1441792: 2151682048,
1507328: 2147487808,
1572864: 2151682112,
1638400: 2147483648,
1703936: 2151677952,
1769472: 4198464,
1835008: 2147487744,
1900544: 4194304,
1966080: 64,
2031616: 4096,
1081344: 2151677952,
1146880: 2151682112,
1212416: 0,
1277952: 4198400,
1343488: 4194368,
1409024: 2147483648,
1474560: 2147487808,
1540096: 64,
1605632: 2147483712,
1671168: 4096,
1736704: 2147487744,
1802240: 2151678016,
1867776: 4160,
1933312: 2151682048,
1998848: 4194304,
2064384: 4198464
}, {
0: 128,
4096: 17039360,
8192: 262144,
12288: 536870912,
16384: 537133184,
20480: 16777344,
24576: 553648256,
28672: 262272,
32768: 16777216,
36864: 537133056,
40960: 536871040,
45056: 553910400,
49152: 553910272,
53248: 0,
57344: 17039488,
61440: 553648128,
2048: 17039488,
6144: 553648256,
10240: 128,
14336: 17039360,
18432: 262144,
22528: 537133184,
26624: 553910272,
30720: 536870912,
34816: 537133056,
38912: 0,
43008: 553910400,
47104: 16777344,
51200: 536871040,
55296: 553648128,
59392: 16777216,
63488: 262272,
65536: 262144,
69632: 128,
73728: 536870912,
77824: 553648256,
81920: 16777344,
86016: 553910272,
90112: 537133184,
94208: 16777216,
98304: 553910400,
102400: 553648128,
106496: 17039360,
110592: 537133056,
114688: 262272,
118784: 536871040,
122880: 0,
126976: 17039488,
67584: 553648256,
71680: 16777216,
75776: 17039360,
79872: 537133184,
83968: 536870912,
88064: 17039488,
92160: 128,
96256: 553910272,
100352: 262272,
104448: 553910400,
108544: 0,
112640: 553648128,
116736: 16777344,
120832: 262144,
124928: 537133056,
129024: 536871040
}, {
0: 268435464,
256: 8192,
512: 270532608,
768: 270540808,
1024: 268443648,
1280: 2097152,
1536: 2097160,
1792: 268435456,
2048: 0,
2304: 268443656,
2560: 2105344,
2816: 8,
3072: 270532616,
3328: 2105352,
3584: 8200,
3840: 270540800,
128: 270532608,
384: 270540808,
640: 8,
896: 2097152,
1152: 2105352,
1408: 268435464,
1664: 268443648,
1920: 8200,
2176: 2097160,
2432: 8192,
2688: 268443656,
2944: 270532616,
3200: 0,
3456: 270540800,
3712: 2105344,
3968: 268435456,
4096: 268443648,
4352: 270532616,
4608: 270540808,
4864: 8200,
5120: 2097152,
5376: 268435456,
5632: 268435464,
5888: 2105344,
6144: 2105352,
6400: 0,
6656: 8,
6912: 270532608,
7168: 8192,
7424: 268443656,
7680: 270540800,
7936: 2097160,
4224: 8,
4480: 2105344,
4736: 2097152,
4992: 268435464,
5248: 268443648,
5504: 8200,
5760: 270540808,
6016: 270532608,
6272: 270540800,
6528: 270532616,
6784: 8192,
7040: 2105352,
7296: 2097160,
7552: 0,
7808: 268435456,
8064: 268443656
}, {
0: 1048576,
16: 33555457,
32: 1024,
48: 1049601,
64: 34604033,
80: 0,
96: 1,
112: 34603009,
128: 33555456,
144: 1048577,
160: 33554433,
176: 34604032,
192: 34603008,
208: 1025,
224: 1049600,
240: 33554432,
8: 34603009,
24: 0,
40: 33555457,
56: 34604032,
72: 1048576,
88: 33554433,
104: 33554432,
120: 1025,
136: 1049601,
152: 33555456,
168: 34603008,
184: 1048577,
200: 1024,
216: 34604033,
232: 1,
248: 1049600,
256: 33554432,
272: 1048576,
288: 33555457,
304: 34603009,
320: 1048577,
336: 33555456,
352: 34604032,
368: 1049601,
384: 1025,
400: 34604033,
416: 1049600,
432: 1,
448: 0,
464: 34603008,
480: 33554433,
496: 1024,
264: 1049600,
280: 33555457,
296: 34603009,
312: 1,
328: 33554432,
344: 1048576,
360: 1025,
376: 34604032,
392: 33554433,
408: 34603008,
424: 0,
440: 34604033,
456: 1049601,
472: 1024,
488: 33555456,
504: 1048577
}, {
0: 134219808,
1: 131072,
2: 134217728,
3: 32,
4: 131104,
5: 134350880,
6: 134350848,
7: 2048,
8: 134348800,
9: 134219776,
10: 133120,
11: 134348832,
12: 2080,
13: 0,
14: 134217760,
15: 133152,
2147483648: 2048,
2147483649: 134350880,
2147483650: 134219808,
2147483651: 134217728,
2147483652: 134348800,
2147483653: 133120,
2147483654: 133152,
2147483655: 32,
2147483656: 134217760,
2147483657: 2080,
2147483658: 131104,
2147483659: 134350848,
2147483660: 0,
2147483661: 134348832,
2147483662: 134219776,
2147483663: 131072,
16: 133152,
17: 134350848,
18: 32,
19: 2048,
20: 134219776,
21: 134217760,
22: 134348832,
23: 131072,
24: 0,
25: 131104,
26: 134348800,
27: 134219808,
28: 134350880,
29: 133120,
30: 2080,
31: 134217728,
2147483664: 131072,
2147483665: 2048,
2147483666: 134348832,
2147483667: 133152,
2147483668: 32,
2147483669: 134348800,
2147483670: 134217728,
2147483671: 134219808,
2147483672: 134350880,
2147483673: 134217760,
2147483674: 134219776,
2147483675: 0,
2147483676: 133120,
2147483677: 2080,
2147483678: 131104,
2147483679: 134350848
} ], h = [ 4160749569, 528482304, 33030144, 2064384, 129024, 8064, 504, 2147483679 ], u = n.DES = r.extend({
_doReset: function() {
for (var e = this._key.words, t = [], i = 0; i < 56; i++) {
var r = a[i] - 1;
t[i] = e[r >>> 5] >>> 31 - r % 32 & 1;
}
for (var n = this._subKeys = [], o = 0; o < 16; o++) {
var f = n[o] = [], h = c[o];
for (i = 0; i < 24; i++) {
f[i / 6 | 0] |= t[(s[i] - 1 + h) % 28] << 31 - i % 6;
f[4 + (i / 6 | 0)] |= t[28 + (s[i + 24] - 1 + h) % 28] << 31 - i % 6;
}
f[0] = f[0] << 1 | f[0] >>> 31;
for (i = 1; i < 7; i++) f[i] = f[i] >>> 4 * (i - 1) + 3;
f[7] = f[7] << 5 | f[7] >>> 27;
}
var u = this._invSubKeys = [];
for (i = 0; i < 16; i++) u[i] = n[15 - i];
},
encryptBlock: function(e, t) {
this._doCryptBlock(e, t, this._subKeys);
},
decryptBlock: function(e, t) {
this._doCryptBlock(e, t, this._invSubKeys);
},
_doCryptBlock: function(e, t, i) {
this._lBlock = e[t];
this._rBlock = e[t + 1];
d.call(this, 4, 252645135);
d.call(this, 16, 65535);
l.call(this, 2, 858993459);
l.call(this, 8, 16711935);
d.call(this, 1, 1431655765);
for (var r = 0; r < 16; r++) {
for (var n = i[r], a = this._lBlock, s = this._rBlock, o = 0, c = 0; c < 8; c++) o |= f[c][((s ^ n[c]) & h[c]) >>> 0];
this._lBlock = s;
this._rBlock = a ^ o;
}
var u = this._lBlock;
this._lBlock = this._rBlock;
this._rBlock = u;
d.call(this, 1, 1431655765);
l.call(this, 8, 16711935);
l.call(this, 2, 858993459);
d.call(this, 16, 65535);
d.call(this, 4, 252645135);
e[t] = this._lBlock;
e[t + 1] = this._rBlock;
},
keySize: 2,
ivSize: 2,
blockSize: 2
});
function d(e, t) {
var i = (this._lBlock >>> e ^ this._rBlock) & t;
this._rBlock ^= i;
this._lBlock ^= i << e;
}
function l(e, t) {
var i = (this._rBlock >>> e ^ this._lBlock) & t;
this._lBlock ^= i;
this._rBlock ^= i << e;
}
e.DES = r._createHelper(u);
var p = n.TripleDES = r.extend({
_doReset: function() {
var e = this._key.words;
if (2 !== e.length && 4 !== e.length && e.length < 6) throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");
var t = e.slice(0, 2), r = e.length < 4 ? e.slice(0, 2) : e.slice(2, 4), n = e.length < 6 ? e.slice(0, 2) : e.slice(4, 6);
this._des1 = u.createEncryptor(i.create(t));
this._des2 = u.createEncryptor(i.create(r));
this._des3 = u.createEncryptor(i.create(n));
},
encryptBlock: function(e, t) {
this._des1.encryptBlock(e, t);
this._des2.decryptBlock(e, t);
this._des3.encryptBlock(e, t);
},
decryptBlock: function(e, t) {
this._des3.decryptBlock(e, t);
this._des2.encryptBlock(e, t);
this._des1.decryptBlock(e, t);
},
keySize: 6,
ivSize: 2,
blockSize: 2
});
e.TripleDES = r._createHelper(p);
})();
(function() {
var e = o, t = e.lib.StreamCipher, i = e.algo, r = i.RC4 = t.extend({
_doReset: function() {
for (var e = this._key, t = e.words, i = e.sigBytes, r = this._S = [], n = 0; n < 256; n++) r[n] = n;
n = 0;
for (var a = 0; n < 256; n++) {
var s = n % i, o = t[s >>> 2] >>> 24 - s % 4 * 8 & 255;
a = (a + r[n] + o) % 256;
var c = r[n];
r[n] = r[a];
r[a] = c;
}
this._i = this._j = 0;
},
_doProcessBlock: function(e, t) {
e[t] ^= n.call(this);
},
keySize: 8,
ivSize: 0
});
function n() {
for (var e = this._S, t = this._i, i = this._j, r = 0, n = 0; n < 4; n++) {
i = (i + e[t = (t + 1) % 256]) % 256;
var a = e[t];
e[t] = e[i];
e[i] = a;
r |= e[(e[t] + e[i]) % 256] << 24 - 8 * n;
}
this._i = t;
this._j = i;
return r;
}
e.RC4 = t._createHelper(r);
var a = i.RC4Drop = r.extend({
cfg: r.cfg.extend({
drop: 192
}),
_doReset: function() {
r._doReset.call(this);
for (var e = this.cfg.drop; e > 0; e--) n.call(this);
}
});
e.RC4Drop = t._createHelper(a);
})();
(function() {
var e = o, t = e.lib.StreamCipher, i = e.algo, r = [], n = [], a = [], s = i.Rabbit = t.extend({
_doReset: function() {
for (var e = this._key.words, t = this.cfg.iv, i = 0; i < 4; i++) e[i] = 16711935 & (e[i] << 8 | e[i] >>> 24) | 4278255360 & (e[i] << 24 | e[i] >>> 8);
var r = this._X = [ e[0], e[3] << 16 | e[2] >>> 16, e[1], e[0] << 16 | e[3] >>> 16, e[2], e[1] << 16 | e[0] >>> 16, e[3], e[2] << 16 | e[1] >>> 16 ], n = this._C = [ e[2] << 16 | e[2] >>> 16, 4294901760 & e[0] | 65535 & e[1], e[3] << 16 | e[3] >>> 16, 4294901760 & e[1] | 65535 & e[2], e[0] << 16 | e[0] >>> 16, 4294901760 & e[2] | 65535 & e[3], e[1] << 16 | e[1] >>> 16, 4294901760 & e[3] | 65535 & e[0] ];
this._b = 0;
for (i = 0; i < 4; i++) c.call(this);
for (i = 0; i < 8; i++) n[i] ^= r[i + 4 & 7];
if (t) {
var a = t.words, s = a[0], o = a[1], f = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8), h = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), u = f >>> 16 | 4294901760 & h, d = h << 16 | 65535 & f;
n[0] ^= f;
n[1] ^= u;
n[2] ^= h;
n[3] ^= d;
n[4] ^= f;
n[5] ^= u;
n[6] ^= h;
n[7] ^= d;
for (i = 0; i < 4; i++) c.call(this);
}
},
_doProcessBlock: function(e, t) {
var i = this._X;
c.call(this);
r[0] = i[0] ^ i[5] >>> 16 ^ i[3] << 16;
r[1] = i[2] ^ i[7] >>> 16 ^ i[5] << 16;
r[2] = i[4] ^ i[1] >>> 16 ^ i[7] << 16;
r[3] = i[6] ^ i[3] >>> 16 ^ i[1] << 16;
for (var n = 0; n < 4; n++) {
r[n] = 16711935 & (r[n] << 8 | r[n] >>> 24) | 4278255360 & (r[n] << 24 | r[n] >>> 8);
e[t + n] ^= r[n];
}
},
blockSize: 4,
ivSize: 2
});
function c() {
for (var e = this._X, t = this._C, i = 0; i < 8; i++) n[i] = t[i];
t[0] = t[0] + 1295307597 + this._b | 0;
t[1] = t[1] + 3545052371 + (t[0] >>> 0 < n[0] >>> 0 ? 1 : 0) | 0;
t[2] = t[2] + 886263092 + (t[1] >>> 0 < n[1] >>> 0 ? 1 : 0) | 0;
t[3] = t[3] + 1295307597 + (t[2] >>> 0 < n[2] >>> 0 ? 1 : 0) | 0;
t[4] = t[4] + 3545052371 + (t[3] >>> 0 < n[3] >>> 0 ? 1 : 0) | 0;
t[5] = t[5] + 886263092 + (t[4] >>> 0 < n[4] >>> 0 ? 1 : 0) | 0;
t[6] = t[6] + 1295307597 + (t[5] >>> 0 < n[5] >>> 0 ? 1 : 0) | 0;
t[7] = t[7] + 3545052371 + (t[6] >>> 0 < n[6] >>> 0 ? 1 : 0) | 0;
this._b = t[7] >>> 0 < n[7] >>> 0 ? 1 : 0;
for (i = 0; i < 8; i++) {
var r = e[i] + t[i], s = 65535 & r, o = r >>> 16, c = ((s * s >>> 17) + s * o >>> 15) + o * o, f = ((4294901760 & r) * r | 0) + ((65535 & r) * r | 0);
a[i] = c ^ f;
}
e[0] = a[0] + (a[7] << 16 | a[7] >>> 16) + (a[6] << 16 | a[6] >>> 16) | 0;
e[1] = a[1] + (a[0] << 8 | a[0] >>> 24) + a[7] | 0;
e[2] = a[2] + (a[1] << 16 | a[1] >>> 16) + (a[0] << 16 | a[0] >>> 16) | 0;
e[3] = a[3] + (a[2] << 8 | a[2] >>> 24) + a[1] | 0;
e[4] = a[4] + (a[3] << 16 | a[3] >>> 16) + (a[2] << 16 | a[2] >>> 16) | 0;
e[5] = a[5] + (a[4] << 8 | a[4] >>> 24) + a[3] | 0;
e[6] = a[6] + (a[5] << 16 | a[5] >>> 16) + (a[4] << 16 | a[4] >>> 16) | 0;
e[7] = a[7] + (a[6] << 8 | a[6] >>> 24) + a[5] | 0;
}
e.Rabbit = t._createHelper(s);
})();
(function() {
var e = o, t = e.lib.StreamCipher, i = e.algo, r = [], n = [], a = [], s = i.RabbitLegacy = t.extend({
_doReset: function() {
var e = this._key.words, t = this.cfg.iv, i = this._X = [ e[0], e[3] << 16 | e[2] >>> 16, e[1], e[0] << 16 | e[3] >>> 16, e[2], e[1] << 16 | e[0] >>> 16, e[3], e[2] << 16 | e[1] >>> 16 ], r = this._C = [ e[2] << 16 | e[2] >>> 16, 4294901760 & e[0] | 65535 & e[1], e[3] << 16 | e[3] >>> 16, 4294901760 & e[1] | 65535 & e[2], e[0] << 16 | e[0] >>> 16, 4294901760 & e[2] | 65535 & e[3], e[1] << 16 | e[1] >>> 16, 4294901760 & e[3] | 65535 & e[0] ];
this._b = 0;
for (var n = 0; n < 4; n++) c.call(this);
for (n = 0; n < 8; n++) r[n] ^= i[n + 4 & 7];
if (t) {
var a = t.words, s = a[0], o = a[1], f = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8), h = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), u = f >>> 16 | 4294901760 & h, d = h << 16 | 65535 & f;
r[0] ^= f;
r[1] ^= u;
r[2] ^= h;
r[3] ^= d;
r[4] ^= f;
r[5] ^= u;
r[6] ^= h;
r[7] ^= d;
for (n = 0; n < 4; n++) c.call(this);
}
},
_doProcessBlock: function(e, t) {
var i = this._X;
c.call(this);
r[0] = i[0] ^ i[5] >>> 16 ^ i[3] << 16;
r[1] = i[2] ^ i[7] >>> 16 ^ i[5] << 16;
r[2] = i[4] ^ i[1] >>> 16 ^ i[7] << 16;
r[3] = i[6] ^ i[3] >>> 16 ^ i[1] << 16;
for (var n = 0; n < 4; n++) {
r[n] = 16711935 & (r[n] << 8 | r[n] >>> 24) | 4278255360 & (r[n] << 24 | r[n] >>> 8);
e[t + n] ^= r[n];
}
},
blockSize: 4,
ivSize: 2
});
function c() {
for (var e = this._X, t = this._C, i = 0; i < 8; i++) n[i] = t[i];
t[0] = t[0] + 1295307597 + this._b | 0;
t[1] = t[1] + 3545052371 + (t[0] >>> 0 < n[0] >>> 0 ? 1 : 0) | 0;
t[2] = t[2] + 886263092 + (t[1] >>> 0 < n[1] >>> 0 ? 1 : 0) | 0;
t[3] = t[3] + 1295307597 + (t[2] >>> 0 < n[2] >>> 0 ? 1 : 0) | 0;
t[4] = t[4] + 3545052371 + (t[3] >>> 0 < n[3] >>> 0 ? 1 : 0) | 0;
t[5] = t[5] + 886263092 + (t[4] >>> 0 < n[4] >>> 0 ? 1 : 0) | 0;
t[6] = t[6] + 1295307597 + (t[5] >>> 0 < n[5] >>> 0 ? 1 : 0) | 0;
t[7] = t[7] + 3545052371 + (t[6] >>> 0 < n[6] >>> 0 ? 1 : 0) | 0;
this._b = t[7] >>> 0 < n[7] >>> 0 ? 1 : 0;
for (i = 0; i < 8; i++) {
var r = e[i] + t[i], s = 65535 & r, o = r >>> 16, c = ((s * s >>> 17) + s * o >>> 15) + o * o, f = ((4294901760 & r) * r | 0) + ((65535 & r) * r | 0);
a[i] = c ^ f;
}
e[0] = a[0] + (a[7] << 16 | a[7] >>> 16) + (a[6] << 16 | a[6] >>> 16) | 0;
e[1] = a[1] + (a[0] << 8 | a[0] >>> 24) + a[7] | 0;
e[2] = a[2] + (a[1] << 16 | a[1] >>> 16) + (a[0] << 16 | a[0] >>> 16) | 0;
e[3] = a[3] + (a[2] << 8 | a[2] >>> 24) + a[1] | 0;
e[4] = a[4] + (a[3] << 16 | a[3] >>> 16) + (a[2] << 16 | a[2] >>> 16) | 0;
e[5] = a[5] + (a[4] << 8 | a[4] >>> 24) + a[3] | 0;
e[6] = a[6] + (a[5] << 16 | a[5] >>> 16) + (a[4] << 16 | a[4] >>> 16) | 0;
e[7] = a[7] + (a[6] << 8 | a[6] >>> 24) + a[5] | 0;
}
e.RabbitLegacy = t._createHelper(s);
})();
return o;
}, "object" == typeof i ? t.exports = i = n() : "function" == typeof define && define.amd ? define([], n) : (void 0).CryptoJS = n();
var n;
cc._RF.pop();
}).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
crypto: 75
} ],