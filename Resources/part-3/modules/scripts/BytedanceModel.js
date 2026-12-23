BytedanceModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "879f5xVtK9Ng6iBoF8n70NV", "BytedanceModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ByteDanceModel = void 0;
var i = t("../../scripts/mgrs/LoginMgr"), n = t("../core/events/MessageCenter"), r = t("../mgrs/StoryDialogMgr"), a = t("../net/HttpConst"), s = t("../net/NetMgr"), l = t("../utils/EvName"), c = t("./AdModel"), p = t("./RoleOtherInfo"), h = t("./vos/RoleBaseInfo"), u = function() {
function t() {
this.gameVideoStatus = 0;
this.gameRecorder = null;
this.isGetShareRaward = !0;
this.appName = "";
this.videoPath = "";
this.videoAd = null;
this.videoAdIsReady = !1;
this.videoTime = null;
this.contactButton = null;
this.isAddShortcut = !1;
}
t.prototype.init = function() {
var t = this;
if (this.isByteDanceGame()) {
var e = tt.getSystemInfoSync();
this.appName = e.appName;
this.gameRecorder = tt.getGameRecorderManager();
if (this.gameRecorder) {
this.gameRecorder.onStart(function() {
console.log("开始录屏");
t.gameVideoStatus = 1;
t.videoTime = Date.now();
});
this.gameRecorder.onStop(function(e) {
t.gameVideoStatus = 2;
if (Date.now() - t.videoTime > 3e3 && Date.now() - t.videoTime < 285e3) {
t.gameVideoStatus = 3;
t.videoPath = e.videoPath;
n.MessageCenter.dispatch(l.EvName.SHOW_GAME_VIDEO_BTN);
console.log("结束录屏");
} else t.gameVideoStatus = 0;
});
this.gameRecorder.onError(function() {
t.gameVideoStatus = 0;
console.log("录屏错误");
});
}
var o = tt.getUpdateManager();
o.onUpdateReady(function() {
tt.showModal({
title: "更新提示",
content: "新版本已经准备好，是否重启小游戏？",
success: function(t) {
t.confirm && o.applyUpdate();
}
});
});
o.onUpdateFailed(function(t) {
console.log("版本下载失败原因", t);
tt.showToast({
title: "新版本下载失败，请稍后再试",
icon: "none"
});
});
this.checkShortcut();
tt.onKeyboardComplete(function(t) {
var e = t.value;
n.MessageCenter.dispatch(l.EvName.STRING_CHANGE_EVENT, e);
});
tt.onKeyboardConfirm(function(t) {
t.value;
});
tt.onShow(function(e) {
"homepage" == e.launch_from && "sidebar_card" == e.location && t.reqGetAward();
});
n.MessageCenter.on(a.HttpConst.BYTEDANCE_ENTER_AWARD, function(t, e) {
if (1 == e.eRet) {
p.RoleOtherInfo.byRewardState = 2;
r.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
n.MessageCenter.dispatch(l.EvName.BYTEDANCE_GOT_ENTER_REWARD);
} else console.log("Receive bytedance reward failed, with code " + e.eRet);
}, this);
}
};
t.prototype.isByteDanceGame = function() {
return cc.sys.platform == cc.sys.BYTEDANCE_GAME;
};
t.prototype.gameVideoClear = function() {
this.gameVideoStatus = 0;
};
t.prototype.gameVideoStart = function() {
this.isByteDanceGame() && this.gameRecorder && this.gameRecorder.start({
duration: 300
});
};
t.prototype.gameVideoStop = function() {
this.isByteDanceGame() && 1 == this.gameVideoStatus && this.gameRecorder && this.gameRecorder.stop();
};
t.prototype.isGameVideoShare = function() {
return this.isByteDanceGame() && 3 == this.gameVideoStatus;
};
t.prototype.checkVideoShare = function() {
return "" != this.appName && "novelapp" != this.appName && "reading" != this.appName;
};
t.prototype.gameVideoShare = function(t) {
var e = this;
this.isByteDanceGame() && (this.checkVideoShare() && 3 == this.gameVideoStatus ? tt.shareAppMessage({
channel: "video",
title: "暴走英雄坛",
desc: "分享赢金条啊！",
extra: {
videoPath: e.videoPath
},
success: function() {
t();
e.isGetShareRaward && c.AdModel.reqGetShareReward();
e.gameVideoStatus = 0;
},
fail: function() {}
}) : this.checkVideoShare() || tt.shareAppMessage({
templateId: "1lnnjdk1n9mfdw2s5v",
query: "",
success: function() {
t();
e.isGetShareRaward && c.AdModel.reqGetShareReward();
e.gameVideoStatus = 0;
},
fail: function() {}
}));
};
t.prototype.initAd = function() {
if (this.isByteDanceGame()) {
if (this.videoAd) {
this.videoAd.offLoad(this.videoAdonLoad);
this.videoAd.offError(this.videoAdError);
this.videoAd.offClose(this.videoAdonClose);
this.videoAd.destroy();
this.videoAd = null;
}
this.videoAdIsReady = !1;
this.videoAd = tt.createRewardedVideoAd({
adUnitId: "muk2inp0la1do7h707"
});
if (this.videoAd) {
this.videoAd.onLoad(this.videoAdonLoad());
this.videoAd.onError(this.videoAdError);
this.videoAd.onClose(this.videoAdonClose);
this.videoAd.load();
}
}
};
t.prototype.videoAdonLoad = function() {
this.videoAdIsReady = !0;
};
t.prototype.isReady = function() {
return this.videoAdIsReady;
};
t.prototype.videoAdShow = function() {
this.videoAdIsReady && this.videoAd && this.videoAd.show().then(function() {}).catch(function() {});
};
t.prototype.videoAdError = function() {
this.videoAdIsReady = !1;
};
t.prototype.checkShortcut = function() {
var t = this;
tt.checkShortcut({
success: function(e) {
console.log("检查快捷方式", e.status);
e.status.exist && !e.status.needUpdate || (t.isAddShortcut = !0);
},
fail: function(t) {
console.log("检查快捷方式失败", t.errMsg);
}
});
};
t.prototype.addShortcut = function(t) {
var e = this;
tt.addShortcut({
success: function() {
e.isAddShortcut = !1;
t();
},
fail: function(t) {
console.log("添加桌面失败", t.errMsg);
},
complete: function() {
console.log("complete");
}
});
};
t.prototype.videoAdonClose = function(t) {
t.isEnded && i.LoginMgr.qualify4Reward(!0);
this.videoAdIsReady = !1;
};
t.prototype.createContactButton = function() {
if (this.isByteDanceGame()) {
this.contactButton && this.contactButton.destroy();
this.contactButton = null;
var t = this;
tt.createInteractiveButton && tt.openCustomerServiceConversation && tt.canIUse("openCustomerServiceConversation.type.3") ? tt.createInteractiveButton({
type: "image",
image: "./assets/btn.png",
style: {
left: 2,
top: 2,
width: 38.5,
height: 38.5,
lineHeight: 40,
backgroundColor: "#ffffff",
textAlign: "center",
fontSize: 30,
borderRadius: 4,
borderColor: "#ffffff",
borderWidth: 1,
textColor: "#000000"
},
success: function(e) {
console.log("create new successbutton" + e);
t.contactButton = e;
e.onTap(function() {
tt.openCustomerServiceConversation({
type: 3,
success: function(t) {
console.log("openCustomerServiceConversation success:" + t);
},
fail: function(t) {
console.log("openCustomerServiceConversation failed:" + t);
},
complete: function(t) {
console.log("openCustomerServiceConversation completed:" + t);
}
});
});
},
fail: function(t) {
console.log("create fail", t);
},
complete: function(t) {
console.log("create completebutton", t);
}
}) : this.contactButton = tt.createContactButton({
type: "image",
image: "./assets/btn.png",
style: {
left: 2,
top: 2,
width: 38.5,
height: 38.5,
lineHeight: 40,
backgroundColor: "#ffffff",
textAlign: "center",
fontSize: 30,
borderRadius: 4,
borderColor: "#ffffff",
borderWidth: 1,
textColor: "#000000"
},
success: function(t) {
console.log("create successbutton", t);
},
fail: function(t) {
console.log("create fail", t);
},
complete: function(t) {
console.log("create completebutton", t);
}
});
}
};
t.prototype.deleteContactButton = function() {
if (this.isByteDanceGame()) {
this.contactButton && this.contactButton.destroy();
this.contactButton = null;
}
};
t.prototype.setClipboardData = function(t) {
this.isByteDanceGame() && tt.setClipboardData({
data: t,
success: function() {
console.log("setClipboardData调用成功");
},
fail: function() {
console.log("setClipboardData调用失败");
}
});
};
t.prototype.login = function(t) {
void 0 === t && (t = null);
this.isByteDanceGame() && tt.login({
force: !0,
success: function(e) {
"" == h.RoleBaseInfo.userAccount && (h.RoleBaseInfo.userAccount = e.anonymousCode);
"" == i.LoginMgr.token && (i.LoginMgr.token = e.code);
i.LoginMgr.checkObj = {
app: "1",
sdk: "200001",
anonymous_code: e.anonymousCode,
code: e.code
};
t && t();
}
});
};
t.prototype.checkSidebar = function(t) {
this.isByteDanceGame() && tt.checkScene ? tt.checkScene({
scene: "sidebar",
success: function(e) {
t(e.isExist);
},
fail: function(e) {
console.log("check scene fail:", e);
t(!1);
}
}) : t(!1);
};
t.prototype.toSideBar = function() {
this.isByteDanceGame() && tt.navigateToScene && tt.navigateToScene({
scene: "sidebar",
success: function() {},
fail: function(t) {
console.log("navigate to scene fail: ", t);
}
});
};
t.prototype.checkReward = function() {
var t = globalThis;
return this.isByteDanceGame() && t.PlatformApi ? t.PlatformApi.sidebarOpen : 0;
};
t.prototype.reqGetAward = function() {
s.NetMgr.http.sendRequest(a.HttpConst.BYTEDANCE_ENTER_AWARD, {});
};
return t;
}();
o.ByteDanceModel = new u();
cc._RF.pop();
}, {
"../../scripts/mgrs/LoginMgr": "LoginMgr",
"../core/events/MessageCenter": "MessageCenter",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./AdModel": "AdModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],