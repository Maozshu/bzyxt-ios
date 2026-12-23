AdModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d409dcFiFVDSq+eIhsnGuDS", "AdModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AdModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("../gameconfigs/CFMgr"), s = t("../gameconfigs/LangMgr"), l = t("../gameconfigs/AppData"), c = t("../gameconfigs/Platform"), p = t("./RumorModel"), h = t("./InventoryModel"), u = t("./InventoryDB"), f = t("../gui/uicomponents/Alert"), d = t("./SkillTable"), g = t("../net/NetMgr"), m = t("./vos/RoleBaseInfo"), y = t("../mgrs/BundleMgr"), v = t("../core/ui/mgrs/PopUpMgr"), _ = t("../mgrs/LayerMgr"), S = t("../utils/CryptoMgr"), M = t("../mgrs/LoginMgr"), I = t("./BytedanceModel"), E = t("./WeiXinQQModel"), T = t("./TowerModel"), b = function() {
function t() {
this.unityAdsPlacements = {
1003: "rewardedVideo"
};
this.adContext = 0;
this.currentRewardId = 0;
this.isItemShare = 0;
this.openAd = !1;
this.openShare = !1;
this.openLhAd = !1;
this.openTapTap = !1;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.GET_NUMADS_AVAILABLE, this.onGetNumAds.bind(this), this);
i.MessageCenter.on(n.HttpConst.GET_NEW_NUMADS_AVAILABLE, this.onGetNumAds.bind(this), this);
i.MessageCenter.on(n.HttpConst.GET_AD_REWARD, this.onGetAdReward.bind(this), this);
i.MessageCenter.on(n.HttpConst.GET_NEW_AD_REWARD, this.onGetAdReward.bind(this), this);
i.MessageCenter.on("ADShowBegin", function() {
i.MessageCenter.dispatch(r.EvName.BEGIN_PLAYING_AD);
});
i.MessageCenter.on("ADShowFailed", function() {});
i.MessageCenter.on("ADShowComplete", function() {});
i.MessageCenter.on("ADUserClickAd", function() {});
i.MessageCenter.on("ADAdClosed", function() {});
i.MessageCenter.on("ADQualify4Reward", function() {
var e = 0;
1e3 == t.adContext && (e = p.RumorModel.eventID);
t.reqAdReward(t.adContext, e);
});
i.MessageCenter.on("ADUnqualify4Reward", function() {});
i.MessageCenter.on("WxShareReward", function() {
0 == t.isItemShare ? t.reqAdReward(1002, 0) : h.InventoryModel.reqShareReward();
});
};
t.prototype.ADShowBegin = function() {};
t.prototype.ADShowFailed = function() {};
t.prototype.ADShowComplete = function() {};
t.prototype.ADUserClickAd = function() {};
t.prototype.ADAdClosed = function() {};
t.prototype.ADQualify4Reward = function() {
var t = 0;
1e3 == this.adContext && (t = p.RumorModel.eventID);
this.reqAdReward(this.adContext, t);
};
t.prototype.ADUnqualify4Reward = function() {};
t.prototype.WxShareReward = function() {
if (0 == this.isItemShare) {
this.reqAdReward(1002, 0);
console.log("adtest>>>>>>>>>>>>>>>>1>>>>>>>>WxShareReward");
} else {
h.InventoryModel.reqShareReward();
console.log("adtest>>>>>>>>>>>>>>>>2>>>>>>>>WxShareReward");
}
};
t.prototype.onGetNumAds = function(t, e) {
i.MessageCenter.dispatch(r.EvName.REQ_ADINFO_RET, e);
};
t.prototype.onGetAdReward = function(t, e) {
if (1 == e.eRet) {
var o = s.getText(695) + "\n\n", n = e.awardArr;
for (var l in n) {
u.InventoryDB.addItem(Number(l), n[l]);
var c = a.getItem(l, "item");
o += s.getText(c.Name) + " + " + n[l] + "\n";
}
f.default.show(o);
1002 != this.currentRewardId && i.MessageCenter.dispatch(r.EvName.FINISH_TREASURE_EVENT, this.currentRewardId);
i.MessageCenter.dispatch(r.EvName.GET_PRODUCT, n);
i.MessageCenter.dispatch(r.EvName.BUY_MARKET_ITEM_EVENT, {});
1002 == this.currentRewardId && i.MessageCenter.dispatch(r.EvName.SHARE_SUCCESS_EVENT, 0);
} else if (1e3 == this.currentRewardId) {
2 == e.eRet ? f.default.show(s.getText(920)) : 3 == e.eRet && f.default.show(s.getText(921));
i.MessageCenter.dispatch(r.EvName.FINISH_TREASURE_EVENT, this.currentRewardId);
}
};
t.prototype.reqNumAds = function(t) {
1003 == t ? t = 1 : 1002 == t && (t = 2);
var e = {
typeID: t,
artLevel: d.SkillTable.skillEvaluation()
};
g.NetMgr.http.sendRequest(n.HttpConst.GET_NEW_NUMADS_AVAILABLE, e);
};
t.prototype.reqAdReward = function(t, e) {
this.currentRewardId = t;
void 0 === e && (e = 0);
1003 == t ? t = 1 : 1002 == t && (t = 2);
if (T.TowerModel.isAD && 1 == t) i.MessageCenter.dispatch(r.EvName.AD_LOOK_FINISH_EVENT); else {
var o = {
artLevel: d.SkillTable.skillEvaluation(),
typeID: t,
eventID: e
};
g.NetMgr.http.sendRequest(n.HttpConst.GET_NEW_AD_REWARD, o);
}
};
t.prototype.showAd = function(t) {
if (cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID && "tw" == l.lang) {
this.adContext = t;
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "showAd", "(Ljava/lang/String;)Z", "");
return !0;
}
if ("tw" == l.lang && cc.sys.os == cc.sys.OS_IOS) {
this.adContext = t;
o.AdModel.ADQualify4Reward();
return !0;
}
var e = this.getPlacementID(t);
if (!e) return !1;
if (!this.isReady(e)) {
f.default.show("Ads not ready!");
return !1;
}
this.platformShowAd(e);
this.adContext = t;
return !0;
};
t.prototype.isReady = function(t) {
var e = !1;
if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
e = jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "isReady", "(Ljava/lang/String;)Z", t);
break;

case cc.sys.OS_IOS:
e = jsb.reflection.callStaticMethod("AppController", "isReady:", t);
} else e = cc.sys.platform == cc.sys.BYTEDANCE_GAME ? I.ByteDanceModel.isReady() : cc.sys.platform == cc.sys.WECHAT_GAME || E.WeiXinQQModel.isMiniGame() ? E.WeiXinQQModel.isReady() : M.LoginMgr.isAdVideoReady();
return e;
};
t.prototype.platformShowAd = function(t) {
if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "showAd", "(Ljava/lang/String;)Z", t);
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "showAd:", t);
} else cc.sys.platform == cc.sys.BYTEDANCE_GAME ? I.ByteDanceModel.videoAdShow() : cc.sys.platform == cc.sys.WECHAT_GAME || E.WeiXinQQModel.isMiniGame() ? E.WeiXinQQModel.videoAdShow() : M.LoginMgr.playAdVideo();
};
t.prototype.setLastWatchTs = function(t) {
var e = {};
e.lfts = t;
var o = JSON.stringify(e), i = S.encrypt(o, a.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
cc.sys.localStorage.setItem(m.RoleBaseInfo.userAccount + "_admod", i);
};
t.prototype.getLastWatchTs = function() {
var t = cc.sys.localStorage.getItem(m.RoleBaseInfo.userAccount + "_admod");
try {
if (t && "" != t) {
var e = S.decrypt(t, a.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
if ("" != e) return JSON.parse(e).lfts;
}
} catch (t) {
cc.error(t.stack);
}
return 0;
};
t.prototype.getPlacementID = function(t) {
return M.LoginMgr.checkMiniGame(), this.unityAdsPlacements[t];
};
t.prototype.getPlacementTypeID = function(t) {
var e = {
1003: {
qqinst: "f66f62a4e1ac1b3a070e8074a16f37d8",
facebook: "1997877803873031_2112339285760215"
}
}[t];
return e ? e[l.platfStr] : null;
};
t.prototype.iosShareRewardTW = function() {
if ("tw" == l.lang && cc.sys.os == cc.sys.OS_IOS) var t = this, e = setTimeout(function() {
clearTimeout(e);
0 == t.isItemShare ? t.reqAdReward(1002, 0) : h.InventoryModel.reqShareReward();
}.bind(this), 3e3);
};
t.prototype.yybShareAutoReward = function() {
var t = !1;
if (2 == l.platformID && (32 == parseInt(l.platfStr) || 22 == parseInt(l.platfStr))) {
this.reqGetShareReward();
t = !0;
}
return t;
};
t.prototype.reqGetShareReward = function() {
0 == this.isItemShare ? this.reqAdReward(1002, 0) : h.InventoryModel.reqShareReward();
};
t.prototype.shareRewardFunc = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
if (cc.sys.isNative) y.default.prefabs.load("ShareRewardUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
v.PopUpMgr.addPopUp(n, _.LayerMgr.topLayer, 1, !1);
n.addComponent("ShareAdReward").setRewardData(0, e, t);
}); else if (l.platfStr == c.HUAREN) this.reqGetShareReward(); else {
this.share(null, null);
l.platfStr == c.P4399 && this.reqGetShareReward();
}
};
t.prototype.share = function(t, e, o) {
void 0 === o && (o = 0);
if (cc.sys.isNative) switch (cc.sys.os) {
case cc.sys.OS_ANDROID:
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "share", "(Ljava/lang/String;Ljava/lang/String;)V", t, e);
break;

case cc.sys.OS_IOS:
jsb.reflection.callStaticMethod("AppController", "share:shareType:", t, e);
} else M.LoginMgr.share(o);
};
t.prototype.getIntVersion = function(t) {
for (var e = t.split("."), o = 0, i = 0; i < e.length; i++) o += e[i] * Math.pow(10, e.length - 1 - i);
return o;
};
t.prototype.isHigherVersion = function(t) {
return this.getIntVersion(l.pkgVersion) >= this.getIntVersion(t);
};
t.prototype.destroy = function() {};
return t;
}();
o.AdModel = new b();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gameconfigs/Platform": "Platform",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/CryptoMgr": "CryptoMgr",
"../utils/EvName": "EvName",
"./BytedanceModel": "BytedanceModel",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./RumorModel": "RumorModel",
"./SkillTable": "SkillTable",
"./TowerModel": "TowerModel",
"./WeiXinQQModel": "WeiXinQQModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],