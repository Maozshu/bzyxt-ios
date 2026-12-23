ComicsStoryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "69677i5C79LhZw3eip4hzUs", "ComicsStoryUI");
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
o.ComicsStoryUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/models/RoleOtherInfo"), h = t("../../../scripts/models/InventoryModel"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/AdModel"), g = t("../../../scripts/gui/uicomponents/Screenshot"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.currentIndex = 0;
e.isClickEnter = !1;
e.callBack = null;
e.shareBtn = null;
e.spriteNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteNode = this.getPathByNode("bg/sprite");
this.addButtonListen(this.spriteNode, this, this.onClick);
this.shareBtn = this.getPathByNode("bg/shareBtn");
this.addButtonListen(this.shareBtn, this, this.onShare);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
c.MessageCenter.on(l.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
c.MessageCenter.off(l.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.start = function() {
this.setSpriteFrame(this.spriteNode, this.data.Data1[0]);
if (this.data.hasOwnProperty("ID")) {
var t = this.data.ID;
p.RoleOtherInfo.getShareBtnState() && this.scheduleOnce(function() {
r.getItem(t, "share_pic") && h.InventoryModel.reqCanShareItem(t);
}, .1);
}
var e = this;
this.scheduleOnce(function() {
e.isClickEnter = !0;
}, 1.5);
this.data.hasOwnProperty("fun") && (this.callBack = this.data.fun);
};
e.prototype.onClick = function() {
var t = this;
if (this.isClickEnter) {
this.isClickEnter = !1;
this.currentIndex++;
if (this.currentIndex < this.data.Data1.length) this.setSpriteFrame(this.spriteNode, this.data.Data1[this.currentIndex], !0, function() {
t.isClickEnter = !0;
}); else {
this.callBack && this.callBack();
d.PopUpMgr.removePopUp(this.node);
}
}
};
e.prototype.onShare = function() {
var t = this;
u.AdModel.shareRewardFunc(1, function() {
t.shareBtn.active = !1;
});
};
e.prototype.onShareCallBack = function(t, e) {
if (!u.AdModel.yybShareAutoReward()) {
cc.sys.isNative && g.Screenshot.createrScreenShots(function(t) {
u.AdModel.share(t, e);
});
u.AdModel.iosShareRewardTW();
}
};
e.prototype.onItemShareCallBack = function() {
this.shareBtn.active = !0;
};
return n([ f ], e);
}(a.UIComponent);
o.ComicsStoryUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],