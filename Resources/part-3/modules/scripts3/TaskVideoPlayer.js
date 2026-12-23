TaskVideoPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d875bUc+5lAaY8ZmAZocx+g", "TaskVideoPlayer");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/LoginMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.videoPlayerNode = null;
e.videoClipName = "";
e.callFun = null;
e.cdTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = null);
this.videoClipName = t[0];
this.callFun = e;
};
e.prototype.playVideo = function() {
this.videoPlayerNode.play();
this.videoPlayerNode.node.on("completed", this.onVideoCompleted, this);
var t = cc.winSize.width, e = cc.winSize.height, o = t / this.videoPlayerNode.node.width, i = e / this.videoPlayerNode.node.height;
if (!(o >= 1 && i >= 1)) {
if (o < 1 && i < 1) {
var s = Math.min(o, i);
this.videoPlayerNode.node.setScale(s);
} else o < 1 && i >= 1 ? this.videoPlayerNode.node.setScale(o) : this.videoPlayerNode.node.setScale(i);
cc.log("screenWidth " + t + " screenHeight " + e);
}
};
e.prototype.onVideoCompleted = function() {
if (this.cdTime > 0) var t = this, e = setTimeout(function() {
clearTimeout(e);
t.closeCallEvent();
}, 1e3 * this.cdTime); else this.closeCallEvent();
};
e.prototype.closeCallEvent = function() {
null != this.callFun && this.callFun();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.start = function() {
cc.log("-----clip = " + this.videoPlayerNode.clip);
if (cc.sys.isNative || c.LoginMgr.checkMiniGame()) {
this.videoPlayerNode.resourceType = cc.VideoPlayer.ResourceType.REMOTE;
var t = "tw" == p.lang ? "http://updatebztw.gmmaple.com/TW/tw_cdn/updates/android2/" : "http://cdn.maple-game.com/bz/appupdates/android2/";
this.videoPlayerNode.remoteURL = t + "1/" + this.videoClipName + ".mp4";
this.playVideo();
} else {
this.videoPlayerNode.resourceType = cc.VideoPlayer.ResourceType.LOCAL;
var e = this;
cc.assetManager.getBundle("sfx").load(this.videoClipName, cc.VideoClip, function(t, o) {
if (t) {
cc.log("error");
e.closeCallEvent();
} else {
e.videoPlayerNode.clip = o;
cc.log("-----clip ----= " + e.videoPlayerNode.clip);
e.playVideo();
}
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ u(cc.VideoPlayer) ], e.prototype, "videoPlayerNode", void 0);
return n([ h ], e);
}(a.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0
} ],