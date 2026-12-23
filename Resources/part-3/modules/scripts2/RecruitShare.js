RecruitShare: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4936enP/eBHLqfIBqn/7Wj7", "RecruitShare");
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
o.RecruitShare = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/RoleOtherInfo"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/models/AdModel"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Screenshot"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/RecruitShare";
e.currentIndex = 0;
e.isClickEnter = !1;
e.spriteNode = null;
e.shareBtn = null;
e.playerName = null;
e.playerInvite = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.node, this, this.onClick);
this.spriteNode = this.getPathByNode("bg/sprite");
this.spriteNode.scale = .8;
this.shareBtn = this.getPathByNode("bg/shareBtn");
this.addButtonListen(this.shareBtn, this, this.onShare);
this.playerName = this.getPathByNode("bg/sprite/name");
this.playerInvite = this.getPathByNode("bg/sprite/invite");
};
e.prototype.start = function() {
this.setSpriteFrame(this.spriteNode, this.data.Data1[0]);
this.playerName.getComponent(cc.Label).string = this.data.Name + "的邀请码";
this.playerInvite.getComponent(cc.Label).string = this.data.Invite;
if (this.data.hasOwnProperty("ID")) {
var t = this.data.ID;
if (c.RoleOtherInfo.getShareBtnState()) var e = setTimeout(function() {
clearTimeout(e);
r.getItem(t, "share_pic") && l.InventoryModel.reqCanShareItem(t);
}, 100);
}
var o = this, i = setTimeout(function() {
o.isClickEnter = !0;
clearTimeout(i);
}, 1500);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
d.MessageCenter.on(u.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
d.MessageCenter.off(u.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.onClick = function() {
var t = this;
if (this.isClickEnter) {
this.isClickEnter = !1;
this.currentIndex++;
this.currentIndex < this.data.Data1.length ? this.setSpriteFrame(this.spriteNode, this.data.Data1[this.currentIndex], null, function() {
t.isClickEnter = !0;
}) : p.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onShare = function() {
var t = this;
h.AdModel.shareRewardFunc(10, function() {
t.shareBtn.active = !1;
});
};
e.prototype.onShareCallBack = function(t, e) {
if (!h.AdModel.yybShareAutoReward()) {
cc.sys.isNative && g.Screenshot.createrScreenShots(function(t) {
h.AdModel.share(t, e);
});
h.AdModel.iosShareRewardTW();
}
};
e.prototype.onItemShareCallBack = function() {
this.shareBtn.active = !0;
};
return n([ f ], e);
}(a.UIComponent);
o.RecruitShare = m;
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