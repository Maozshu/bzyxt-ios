OnlineRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "567fe+RCAtCZoJ4iMsfKgsi", "OnlineRewardUI");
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
o.OnlineRewardUI = void 0;
var a = t("../../../../core/events/MessageCenter"), s = t("../../../../core/ui/mgrs/PopUpMgr"), l = t("../../../../mgrs/BundleMgr"), c = t("../../../../mgrs/LayerMgr"), p = t("../../../../models/NetworkModel"), h = t("../../../../models/RoleOtherInfo"), u = t("../../../../utils/EvName"), f = t("../../../uicomponents/UIComponent"), d = cc._decorator, g = d.ccclass, m = d.property, y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.dropMark = null;
e.scrollView = null;
e.content = null;
e.curIndex = null;
e.chargeDataList = [];
e.toBottom = !1;
e.curItemID = null;
e.curObj = null;
e.prefabName = "network/settingUI/OnlineRewardUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
this.curIndex = 0;
this.content = this.scrollView.content;
p.NetworkModel.reqGetOnlineList();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(u.EvName.GET_GMGIVE_ITEM_LIST, this.sendOnlineList, this);
a.MessageCenter.on(u.EvName.GM_GET_REWARD, this.successReward, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(u.EvName.GET_GMGIVE_ITEM_LIST, this.sendOnlineList, this);
a.MessageCenter.off(u.EvName.GM_GET_REWARD, this.successReward, this);
};
e.prototype.sendOnlineList = function(t, e) {
if (1 == e.eRet && e.hasOwnProperty("AwardList")) {
var o = e.AwardList;
this.chargeDataList = [];
for (var i in o) {
var n = {};
n.rewardId = i;
n.rewardMap = o[i];
1 == o[i].state ? this.chargeDataList.splice(this.chargeDataList.length, 0, n) : this.chargeDataList.splice(0, 0, n);
}
this.chargeDataList.sort(function(t, e) {
var o = t.rewardMap.time, i = e.rewardMap.time;
return o > i ? -1 : o < i ? 1 : 0;
});
this.content.removeAllChildren();
this.schedule(this.onLoadItems, .01);
}
this.checkEmailState();
};
e.prototype.onLoadItems = function() {
var t = this;
if (this.curIndex < this.chargeDataList.length) {
var e = cc.instantiate(this.itemTemplate);
this.content.addChild(e);
e.getComponent("OnlineCellRender").setData(this.chargeDataList[this.curIndex]);
this.curIndex++;
} else {
this.curIndex = 0;
this.unschedule(this.onLoadItems);
this.toBottom = !1;
if (this.chargeDataList.length > 7) {
this.dropMark.active = !0;
this.scrollView.node.on("scroll-to-bottom", function() {
t.dropMark.active = !1;
t.toBottom = !0;
}, this);
this.scrollView.node.on("scrolling", function() {
t.toBottom || t.dropMark.active || (t.dropMark.active = !0);
}, this);
this.scrollView.node.on("scroll-began", function() {
t.toBottom = !1;
}, this);
}
}
};
e.prototype.successReward = function(t, e) {
if (1 == e.eRet) {
for (var o = 0; o < this.chargeDataList.length; o++) if (this.chargeDataList[o].rewardId == this.curItemID) {
this.chargeDataList[o].rewardMap.state = 1;
var i = this.chargeDataList[o];
this.chargeDataList.splice(o, 1);
this.chargeDataList.splice(this.chargeDataList.length, 0, i);
this.content.removeChild(this.curObj, !1);
this.content.addChild(this.curObj);
this.curObj.getComponent("OnlineCellRender").setCurrentState();
}
this.checkEmailState();
}
};
e.prototype.checkEmailState = function() {
this.chargeDataList.length > 0 ? 1 == this.chargeDataList[0].rewardMap.state ? h.RoleOtherInfo.emailState = 0 : h.RoleOtherInfo.emailState = 1 : h.RoleOtherInfo.emailState = 0;
a.MessageCenter.dispatch(u.EvName.EMAIL_STATE_EVENT, {});
a.MessageCenter.dispatch(u.EvName.REFRESH_EMAIL_STATE_EVENT, {});
};
e.prototype.onSelectItem = function(t) {
var e = t.target, o = e.getComponent("OnlineCellRender").objReward, i = o.rewardMap.state;
this.curItemID = o.rewardId;
l.default.prefabs.load("network/settingUI/RewardShowUI", cc.Prefab, function(t, e) {
var n = cc.instantiate(e);
s.PopUpMgr.addPopUp(n, c.LayerMgr.popUpLayer, 2, !0);
n.getComponent("RewardShowUI").setData(o, i);
});
this.curObj = e;
};
r([ m(cc.Node) ], e.prototype, "itemTemplate", void 0);
r([ m(cc.Node) ], e.prototype, "dropMark", void 0);
r([ m(cc.ScrollView) ], e.prototype, "scrollView", void 0);
return r([ g ], e);
}(f.UIComponent);
o.OnlineRewardUI = y;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../../mgrs/BundleMgr": "BundleMgr",
"../../../../mgrs/LayerMgr": "LayerMgr",
"../../../../models/NetworkModel": "NetworkModel",
"../../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../../utils/EvName": "EvName",
"../../../uicomponents/UIComponent": "UIComponent"
} ],