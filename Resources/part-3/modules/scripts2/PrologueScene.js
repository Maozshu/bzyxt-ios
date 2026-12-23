PrologueScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6fb146F7NFZYAw4X2ekfBI", "PrologueScene");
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
o.PrologueScene = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/LoginModel"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/SoundMgr"), h = t("../../../scripts/mgrs/LoginMgr"), d = t("../../../scripts/models/BytedanceModel"), u = t("../../../scripts/models/WeiXinQQModel"), g = t("../../../scripts/models/TalkDataModel"), f = t("../../../splashscreen/TESDKHelper"), m = cc._decorator, v = m.ccclass, y = m.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.action = null;
e.jumpBtn = null;
e.curIndex = 1;
e.touchCount = 0;
e.bgMusic = "";
e.tempMusic = "";
e.isLoading = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.jumpBtn.active = !1;
(h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5()) && (this.jumpBtn.getComponent(cc.Widget).top += 120);
};
e.prototype.start = function() {
var t = this, e = this, o = this.action.getComponent(sp.Skeleton);
l.default.common.load("ui/uiSpine/piantou/piantou1", sp.SkeletonData, function(i, s) {
o.skeletonData = s;
o.skeletonData.addRef();
o.setAnimation(0, "piantou1", !1);
o.setCompleteListener(function() {
e.touchCount = 1;
});
o.setEventListener(function(e, o) {
var i, s = o.data.name;
if (s.indexOf("sfx_bg_") >= 0) {
var n = s.substring(7);
p.SoundMgr.playBgMusic(n, !0, !1);
t.bgMusic = n;
} else if (s.indexOf("sfx_") >= 0) {
var r = s.substring(4);
null === (i = p.SoundMgr.playEffect(r)) || void 0 === i || i.then(function() {
cc.isValid(t.node, !0) || p.SoundMgr.stopEffect(r);
});
}
});
e.jumpBtn.active = !0;
});
g.talkDataModel.postData(g.TalkDataEnum.intoComic);
};
e.prototype.clickNextCallBack = function() {
this.isLoading || this.playActionNext();
};
e.prototype.playActionNext = function() {
var t = this, e = this;
p.SoundMgr.stopEffects();
var o = this.action.getComponent(sp.Skeleton);
if ("" != this.tempMusic && this.tempMusic != this.bgMusic) {
this.bgMusic = this.tempMusic;
p.SoundMgr.playBgMusic(this.bgMusic, !0, !1);
this.tempMusic = "";
}
if (e.curIndex >= 10) e.jumpCallBack(null); else if (1 == this.touchCount) {
this.curIndex += 1;
this.touchCount += 2;
this.isLoading = !0;
l.default.common.load("ui/uiSpine/piantou/piantou" + e.curIndex.toString(), sp.SkeletonData, function(i, s) {
o.skeletonData && o.skeletonData.decRef();
o.skeletonData = s;
o.skeletonData.addRef();
o.setAnimation(0, "piantou" + e.curIndex.toString(), !1);
var n = s.skeletonJson.events;
n && (e.tempMusic = e.getEventMusic(n));
o.setCompleteListener(function() {
e.touchCount = 1;
});
o.setEventListener(function(o, i) {
var s, n = i.data.name;
if (n.indexOf("sfx_bg_") >= 0) {
var r = n.substring(7);
p.SoundMgr.playBgMusic(r, !0, !1);
e.bgMusic = r;
} else if (n.indexOf("sfx_") >= 0) {
var a = n.substring(4);
null === (s = p.SoundMgr.playEffect(a)) || void 0 === s || s.then(function() {
cc.isValid(t.node, !0) || p.SoundMgr.stopEffect(a);
});
}
});
e.touchCount = 0;
e.isLoading = !1;
});
} else if (0 == this.touchCount) {
this.touchCount += 1;
o && o.setAnimation(0, "piantou" + e.curIndex.toString() + "_end", !1);
}
};
e.prototype.getEventMusic = function(t) {
for (var e in t) if (e.indexOf("sfx_bg_") >= 0) return e.substring(7);
return "";
};
e.prototype.jumpCallBack = function(t) {
cc.sys.platform == cc.sys.BYTEDANCE_GAME ? d.ByteDanceModel.login() : cc.sys.platform == cc.sys.WECHAT_GAME && u.WeiXinQQModel.login();
cc.sys.localStorage.setItem("firstInBz", "1");
p.SoundMgr.playBgMusic("login");
p.SoundMgr.stopEffects();
r.PopUpMgr.removePopUp(this.node);
c.loginModel.showSvrSelection();
var e = this.action.getComponent(sp.Skeleton);
e.enabled = !1;
e.skeletonData && e.skeletonData.decRef();
if (t) {
f.TESDKHelper.trackEvent(f.TEEnum.Skip_Anim);
g.talkDataModel.postData(g.TalkDataEnum.skipComic);
}
};
n([ y(cc.Node) ], e.prototype, "action", void 0);
n([ y(cc.Node) ], e.prototype, "jumpBtn", void 0);
return n([ v ], e);
}(a.UIComponent);
o.PrologueScene = I;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/models/BytedanceModel": void 0,
"../../../scripts/models/LoginModel": void 0,
"../../../scripts/models/TalkDataModel": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../splashscreen/TESDKHelper": void 0
} ],