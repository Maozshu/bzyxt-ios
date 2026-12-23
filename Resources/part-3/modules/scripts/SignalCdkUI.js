SignalCdkUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e184cIOcSlAGIrmrqB8yULy", "SignalCdkUI");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SignalCdkUI = void 0;
var a = t("../../uicomponents/UIComponent"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../gameconfigs/AppData"), c = t("../../../gameconfigs/CFMgr"), p = t("../../../models/vos/RoleBaseInfo"), h = t("../../../models/SkillTable"), u = t("../../../net/NetMgr"), f = t("../../../net/HttpConst"), d = (t("../../../models/UserModel"), 
t("../../../models/IntimacyModel"), t("../../../../splashscreen/crypto-js")), g = t("../../uicomponents/Alert"), m = (t("../../../models/InventoryModel"), 
t("../../../utils/CryptoMgr")), y = (t("../../../models/AchieveModel"), t("../../../mgrs/TimeMgr"), 
t("../../../models/RoleOtherInfo"), cc._decorator), v = y.ccclass, _ = y.property, S = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.inputText = null;
e.textList = [];
e.prefabName = "network/settingUI/SignalCdkUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = [ 534, 537, 538 ];
switch (l.mode) {
case l.M_NATIVE:
0 != l.platformID && (e = [ 534, 537, 1167 ]);
break;

case l.M_WEB:
e = [ 534, 537, 1167 ];
}
for (var o = 0; o < 3; o++) this.textList[o].string = s.getText(e[o]);
};
e.prototype.byteArrayToWordArray = function(t) {
for (var e = [], o = 0; o < t.length; o++) e[o / 4 | 0] |= t[o] << 24 - 8 * o;
return d.lib.WordArray.create(e, t.length);
};
e.prototype.onEnterBtn = function() {
var t = {
roleID: p.RoleBaseInfo.roleID,
secretKey: this.inputText.string,
artLevel: h.SkillTable.skillEvaluation()
}, e = this.inputText.string.split(" ");
if (e.length > 0 && "versioncheck" === e[0]) {
var o = e[1];
if (jsb.fileUtils.isFileExist(o)) {
var i = jsb.fileUtils.getDataFromFile(o), n = d.MD5(this.byteArrayToWordArray(i)).toString(d.enc.Hex);
g.default.show(n);
}
} else {
"showlog" === e[0] && cc.debug._resetDebugSetting(3);
u.NetMgr.http.sendRequest(f.HttpConst.SECRET_ORDER_AWARD, t, function() {}.bind(this));
}
};
e.prototype.encryptTxt = function(t) {
console.log("路径location:" + t);
cc.assetManager.getBundle("startres").load("configs/badwordEncrypt", cc.TextAsset, function(e, o) {
console.log("file 1:" + o.text);
o.text = m.encrypt(o.text, c.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
console.log("file 2:" + o.text);
var i = t + "/assets/startres/configs/badwordEncrypt1.txt";
console.log("路径:" + i);
jsb.fileUtils.writeStringToFile(o.text, i);
});
};
r([ _(cc.EditBox) ], e.prototype, "inputText", void 0);
r([ _([ cc.Label ]) ], e.prototype, "textList", void 0);
return r([ v ], e);
}(a.UIComponent);
o.SignalCdkUI = S;
cc._RF.pop();
}, {
"../../../../scripts3/model3/AchievementModel": void 0,
"../../../../splashscreen/crypto-js": void 0,
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/AchieveModel": "AchieveModel",
"../../../models/FishingModel": "FishingModel",
"../../../models/IntimacyModel": "IntimacyModel",
"../../../models/InventoryModel": "InventoryModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/SkillTable": "SkillTable",
"../../../models/UserModel": "UserModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../net/HttpConst": "HttpConst",
"../../../net/NetMgr": "NetMgr",
"../../../utils/CryptoMgr": "CryptoMgr",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent"
} ],