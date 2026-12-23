SignShowLuckyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c78f3IfxPJCHKawNSLdjrTi", "SignShowLuckyUI");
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
o.SignShowLuckyUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/mgrs/StoryDialogMgr"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/models/AdModel"), m = t("../../../scripts/gui/uicomponents/Screenshot"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/SignShowLuckyUI";
e.sp1 = null;
e.sp2 = null;
e.labels = [];
e.shareBtn = null;
e.isClick = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sp1 = this.getPathByNode("Bg/Sprite1");
this.sp2 = this.getPathByNode("Bg/Sprite2");
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("Bg/Label" + (e + 1));
this.labels.push(o);
}
this.shareBtn = this.getPathByNode("Bg/Button");
this.addButtonListen(this.shareBtn, this, this.onShare);
this.addButtonListen(this.getPathByNode("Bg"), this, this.onOpenCallBack);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
h.MessageCenter.on(d.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
h.MessageCenter.off(d.EvName.SHARE_ITEM_REWRAD_EVENT, this.onItemShareCallBack, this);
};
e.prototype.start = function() {
var t = a.getItem(this.data.signid, "draw_result");
this.setSpriteFrameName(this.sp1, "ui/avtive/draw_pic", t.pic1);
this.setSpriteFrameName(this.sp2, "ui/avtive/draw_pic", t.pic2);
for (var e = 0; e < 4; e++) this.labels[e].getComponent(cc.Label).string = r.getText(t.text[e]);
var o = this, i = setTimeout(function() {
clearTimeout(i);
o.isClick = !0;
}, 1e3);
if (l.RoleOtherInfo.getShareBtnState()) var s = setTimeout(function() {
clearTimeout(s);
a.getItem(o.data.itemId, "share_pic") && p.InventoryModel.reqCanShareItem(o.data.itemId);
}, 100);
};
e.prototype.onShareCallBack = function(t, e) {
if (!f.AdModel.yybShareAutoReward()) {
cc.sys.isNative && m.Screenshot.createrScreenShots(function(t) {
f.AdModel.share(t, e);
});
f.AdModel.iosShareRewardTW();
}
};
e.prototype.onItemShareCallBack = function() {
this.shareBtn.active = !0;
};
e.prototype.onShare = function() {
var t = this;
f.AdModel.shareRewardFunc(1, function() {
t.shareBtn.active = !1;
});
};
e.prototype.onOpenCallBack = function() {
if (this.isClick) {
this.data.hasOwnProperty("rewardArray") && u.default.addShowRewardUI1(this.data.rewardArray, 0, this.data.equipObj);
g.PopUpMgr.removePopUp(this.node);
}
};
return n([ v ], e);
}(c.UIComponent);
o.SignShowLuckyUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],