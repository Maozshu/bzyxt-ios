ShareAdReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5afd9CJyHJPDpfNplF6dWba", "ShareAdReward");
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
o.ShareAdReward = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../uicomponents/UIComponent"), l = t("../../gameconfigs/CFMgr"), c = t("../../gameconfigs/LangMgr"), p = t("../../gameconfigs/AppData"), h = t("../../utils/EvName"), u = t("../../core/events/MessageCenter"), f = t("../../models/AdModel"), d = t("../../models/BytedanceModel"), g = t("../../mgrs/UIMgr"), m = cc._decorator.ccclass, y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "ShareRewardUI";
e.title = null;
e.label = null;
e.timeLabel = null;
e.btnwxLabel = null;
e.btnqqLabel = null;
e.qqBtn = null;
e.wxBtn = null;
e.rewardType = 0;
e.callBack = null;
e.adType = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label = this.getPathByNode("Label").getComponent(cc.Label);
this.title = this.getPathByNode("title").getComponent(cc.Label);
this.timeLabel = this.getPathByNode("timeLabel").getComponent(cc.Label);
this.btnwxLabel = this.getPathByNode("Button/Label").getComponent(cc.Label);
this.btnqqLabel = this.getPathByNode("Button2/Label").getComponent(cc.Label);
var e = this.getPathByNode("close");
this.wxBtn = this.getPathByNode("Button");
this.qqBtn = this.getPathByNode("Button2");
this.addButtonListen(e, this, this.onClose.bind(this));
this.addButtonListen(this.wxBtn, this, this.onShareReward.bind(this));
this.addButtonListen(this.qqBtn, this, this.onShareQQReward.bind(this));
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(h.EvName.REQ_ADINFO_RET, this.onRewardData, this);
u.MessageCenter.on(h.EvName.BEGIN_PLAYING_AD, this.onBeginRewardData, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(h.EvName.REQ_ADINFO_RET, this.onRewardData, this);
u.MessageCenter.off(h.EvName.BEGIN_PLAYING_AD, this.onBeginRewardData, this);
};
e.prototype.start = function() {
if (0 == this.rewardType) {
if (this.adType) {
this.title.string = c.getText(559);
this.label.string = c.getText(4255);
this.timeLabel.string = c.getText(4254);
if (10 == this.adType) {
this.title.string = c.getText(8827);
this.label.string = c.getText(8828);
this.timeLabel.string = "";
}
} else {
this.title.string = c.getText(559);
this.label.string = c.getText(506) + " + 2";
f.AdModel.reqNumAds(1002);
}
if ("zh" == p.lang) {
this.btnwxLabel.string = c.getText(554);
this.btnqqLabel.string = c.getText(556);
if (8 == p.platformID) {
this.btnwxLabel.string = c.getText(553);
this.qqBtn.active = !1;
} else {
this.wxBtn.setPosition(cc.v3(-100, -97.271, 0));
this.qqBtn.active = !0;
}
} else {
this.btnwxLabel.string = c.getText(806);
this.qqBtn.active = !1;
}
} else if (3 == this.rewardType) {
this.title.string = c.getText(559);
this.label.string = c.getText(506) + " + 2";
this.btnwxLabel.string = c.getText(553);
this.qqBtn.active = !1;
f.AdModel.reqNumAds(1002);
} else {
this.title.string = c.getText(691);
this.label.string = c.getText(506) + " + 2";
this.btnwxLabel.string = c.getText(692);
this.wxBtn.getChildByName("Playicon").active = cc.sys.platform == cc.sys.BYTEDANCE_GAME;
this.qqBtn.active = !1;
f.AdModel.reqNumAds(1003);
}
};
e.prototype.onClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onShareQQReward = function() {
if (0 == this.rewardType) {
a.PopUpMgr.removePopUp(this.node);
u.MessageCenter.dispatch(h.EvName.SHARE_REWRAD_EVENT, "qq");
this.adType && this.callBack && this.callBack();
}
};
e.prototype.onShareReward = function() {
var t = this;
if (0 == this.rewardType) {
a.PopUpMgr.removePopUp(this.node);
u.MessageCenter.dispatch(h.EvName.SHARE_REWRAD_EVENT, "wx");
this.adType && this.callBack && this.callBack();
} else if (3 == this.rewardType) {
a.PopUpMgr.removePopUp(this.node);
this.callBack && this.callBack();
} else if (f.AdModel.showAd(1003)) {
g.uiMgr.showNetworkUI();
this.scheduleOnce(function() {
a.PopUpMgr.removePopUp(t.node);
g.uiMgr.hideNetworkUI();
}, 3);
f.AdModel.setLastWatchTs(Date.now());
}
};
e.prototype.setRewardData = function(t, e, o) {
void 0 === o && (o = null);
this.rewardType = t;
this.callBack = e;
this.adType = o;
};
e.prototype.onRewardData = function(t, e) {
var o = "";
if (e.hasOwnProperty("awardArr")) {
var i = e.awardArr;
for (var n in i) {
var r = l.getItem(n, "item");
o += c.getText(r.Name) + " + " + i[n] + "\n";
}
}
this.label.string = o;
this.timeLabel.string = c.getText(693).replace(/\[1\]/, e.advertisementNum);
d.ByteDanceModel.isGetShareRaward = !0;
3 != this.rewardType && (this.wxBtn.getComponent(cc.Button).interactable = !0);
0 == this.rewardType && "zh" == p.lang && (this.qqBtn.getComponent(cc.Button).interactable = !0);
};
e.prototype.onBeginRewardData = function() {};
return r([ m ], e);
}(s.UIComponent);
o.ShareAdReward = y;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/UIMgr": "UIMgr",
"../../models/AdModel": "AdModel",
"../../models/BytedanceModel": "BytedanceModel",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],