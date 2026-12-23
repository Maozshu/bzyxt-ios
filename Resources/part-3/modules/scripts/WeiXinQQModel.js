WeiXinQQModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eef45Mm1kpEn7JtKn5kh+oH", "WeiXinQQModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WeiXinQQModel = void 0;
var i = t("../../scripts/mgrs/LoginMgr"), n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/LangMgr"), a = t("./vos/RoleBaseInfo"), s = t("../gui/uicomponents/Alert"), l = function() {
function t() {
this.miniSdk = null;
this.videoAd = null;
this.videoAdIsReady = !1;
this.sharePath = "";
this.friendBtn = null;
}
t.prototype.init = function() {
if (this.isWeiXinGame()) {
var t = this;
this.miniSdk = "undefined" == typeof wx ? qq : wx;
var e = this.miniSdk.getUpdateManager();
e.onUpdateReady(function() {
t.miniSdk.showModal({
title: "更新提示",
content: "新版本已经准备好，是否重启小游戏？",
success: function(t) {
t.confirm && e.applyUpdate();
}
});
});
e.onUpdateFailed(function(e) {
console.log("版本下载失败原因", e);
t.miniSdk.showToast({
title: "新版本下载失败，请稍后再试",
icon: "none"
});
});
this.miniSdk.cloud.init({
env: "bzcloud-1gq4juisbf6a067e",
traceUser: !0
});
} else this.miniInit();
};
t.prototype.isWeiXinGame = function() {
return cc.sys.platform == cc.sys.WECHAT_GAME;
};
t.prototype.isBytedanceGame = function() {
return cc.sys.platform == cc.sys.BYTEDANCE_GAME;
};
t.prototype.initAd = function() {
if (this.isWeiXinGame()) {
if (this.videoAd) {
this.videoAd.offLoad(this.videoAdonLoad);
this.videoAd.offError(this.videoAdError);
this.videoAd.offClose(this.videoAdonClose);
}
this.videoAdIsReady = !1;
this.videoAd || (this.videoAd = this.miniSdk.createRewardedVideoAd({
adUnitId: "adunit-42c2d4e91c1fc552"
}));
if (this.videoAd) {
console.log("initAd");
this.videoAd.onLoad(this.videoAdonLoad());
this.videoAd.onError(this.videoAdError);
this.videoAd.onClose(this.videoAdonClose);
this.videoAd.load();
}
} else this.isMiniGame() && this.createAdLoadEvent();
};
t.prototype.createAdLoadEvent = function() {
if (this.videoAd) {
this.videoAd.offLoad(this.videoAdonLoad);
this.videoAd.offError(this.videoAdError);
this.videoAd.offClose(this.videoAdonClose);
}
this.videoAdIsReady = !1;
this.videoAd || (this.videoAd = this.miniSdk.createRewardedVideoAd({
adUnitId: "adunit-42c2d4e91c1fc552"
}));
if (this.videoAd) {
console.log("initAd");
this.videoAd.onLoad(this.videoAdonLoad());
this.videoAd.onError(this.videoAdError);
this.videoAd.onClose(this.videoAdonClose);
this.videoAd.load();
}
};
t.prototype.isWeiXinSdk = function() {
return "undefined" != typeof wx;
};
t.prototype.videoAdonLoad = function() {
console.log("videoAdonLoad");
this.videoAdIsReady = !0;
};
t.prototype.isReady = function() {
return this.videoAdIsReady;
};
t.prototype.videoAdShow = function() {
console.log("videoAdShow=" + this.videoAdIsReady);
var t = this;
this.videoAdIsReady && this.videoAd && this.videoAd.show().catch(function() {
t.videoAd.load().then(function() {
t.videoAd.show();
});
});
};
t.prototype.videoAdError = function(t) {
console.log("videoAdError" + t.errCode + ":" + t.errMsg);
this.videoAdIsReady = !1;
};
t.prototype.setClipboardData = function(t) {
(this.isWeiXinGame() || this.isMiniGame()) && this.miniSdk.setClipboardData({
data: t,
success: function() {
console.log("setClipboardData调用成功");
},
fail: function() {
console.log("setClipboardData调用失败");
}
});
};
t.prototype.videoAdonClose = function(t) {
if (t.isEnded) {
console.log("videoAdonClose");
i.LoginMgr.qualify4Reward(!0);
}
this.videoAdIsReady = !1;
};
t.prototype.share = function(t) {
if (this.isWeiXinGame()) {
var e = this.isWeiXinSdk() ? 1 : 2, o = n.getTable("sharePic"), a = o[e][t];
a || (a = o[e][0]);
var s = a[Math.floor(Math.random() * a.length)];
if (0 == s.titleId) {
this.miniSdk.shareAppMessage({
imageUrlId: s.imgId,
imageUrl: s.imgUrl
});
i.LoginMgr.shareEnd();
} else {
this.miniSdk.shareAppMessage({
imageUrlId: s.imgId,
imageUrl: s.imgUrl,
title: r.getText(s.titleId)
});
i.LoginMgr.shareEnd();
}
} else this.isMiniGame() && this.miniSdk.share({
success: function() {},
fail: function() {},
cancel: function() {}
});
};
t.prototype.writeFile = function(t, e) {
var o = this;
this.miniSdk.getFileSystemManager().writeFile({
filePath: this.miniSdk.env.USER_DATA_PATH + "/" + t,
data: e,
encoding: "base64",
success: function(t) {
o.sharePath = t.savedFilePath;
console.log("success:" + o.sharePath);
},
fail: function(t) {
console.log(t);
}
});
};
t.prototype.createContact = function() {
this.isWeiXinGame() && this.miniSdk.openCustomerServiceConversation && this.miniSdk.openCustomerServiceConversation({});
};
t.prototype.login = function(t) {
void 0 === t && (t = null);
this.isWeiXinGame() && this.miniSdk.login({
force: !0,
success: function(e) {
"" == a.RoleBaseInfo.userAccount && (a.RoleBaseInfo.userAccount = e.code);
"" == i.LoginMgr.token && (i.LoginMgr.token = e.code);
i.LoginMgr.checkObj = {
app: "wxxyx",
sdk: "200001",
code: e.code
};
t && t();
}
});
};
t.prototype.miniInit = function() {
if (this.isMiniGame()) {
var t = this;
this.miniSdk = this.getMiniGameSdk();
var e = this.miniSdk.getUpdateManager();
e.onUpdateReady(function() {
t.miniSdk.showModal({
title: "更新提示",
content: "新版本已经准备好，是否重启小游戏？",
success: function(t) {
t.confirm && e.applyUpdate();
}
});
});
e.onUpdateFailed(function(e) {
console.log("版本下载失败原因", e);
t.miniSdk.showToast({
title: "新版本下载失败，请稍后再试",
icon: "none"
});
});
e.onCheckForUpdate(function(t) {
console.log("onCheckForUpdate", t);
});
}
};
t.prototype.isMiniGame = function() {
return cc.sys.platform == cc.sys.VIVO_GAME;
};
t.prototype.getMiniGameSdk = function() {
return cc.sys.platform == cc.sys.VIVO_GAME ? qg : null;
};
t.prototype.checkContent = function(t) {
var e = this;
return new Promise(function(o) {
e.miniSdk.cloud.callFunction({
name: "checkContent",
data: {
contentStr: t
},
success: function(t) {
console.log("callFunction test result: ", t);
var e = t.result;
e && e.result && (e = e.result);
e.hasOwnProperty("suggest") && "pass" === e.suggest && console.log("passed");
o();
}
});
});
};
t.prototype.msgSecCheck = function(t, e) {
this.miniSdk.cloud.callFunction({
name: "checkContent",
data: {
contentStr: t
},
success: function(t) {
console.log("callFunction test result: ", t);
var o = t.result;
o && o.result && (o = o.result);
o.hasOwnProperty("suggest") && "pass" === o.suggest ? e() : s.default.show(r.getText("480"));
}
});
};
t.prototype.checkMinGameApplyFun = function() {
var t = !1;
"" !== i.LoginMgr.WXIosVer && (cc.sys.platform != cc.sys.WECHAT_GAME && cc.sys.platform != cc.sys.VIVO_GAME && cc.sys.platform != cc.sys.BYTEDANCE_GAME || (t = !0));
return t;
};
t.prototype.getSpecialNpcName = function(t) {
return 1003 == t || 1016 == t || 11081 == t ? t + "_wx" : t;
};
t.prototype.getBytedanceNpcName = function(t) {
return 1013 == t ? t + "_dy" : t;
};
t.prototype.createShareFriendBtn = function() {
if (this.isWeiXinGame()) {
this.friendBtn && this.friendBtn.destroy();
this.friendBtn = null;
this.friendBtn = this.miniSdk.createGameClubButton({
icon: "green",
style: {
left: 5,
top: 10,
width: 40,
height: 40
}
});
}
};
t.prototype.deleteFriendButton = function() {
if (this.isWeiXinGame()) {
this.friendBtn && this.friendBtn.destroy();
this.friendBtn = null;
}
};
return t;
}();
o.WeiXinQQModel = new l();
cc._RF.pop();
}, {
"../../scripts/mgrs/LoginMgr": "LoginMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],