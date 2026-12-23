LimitGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d035cf6VLdMr4A0QECSs7AI", "LimitGiftUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/GrowthModel"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/RumorModel"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/UISuperLayout"), g = t("./GiftItemRender"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeSystem/LimitGiftUI";
e.list = null;
e.itemFrameRender = null;
e.giftData = null;
e.timeLabel = null;
e.listItem = [];
e.listItemDatas = [];
e.layout = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.list = this.getPathByNode("frame/scrollview/view/content");
this.layout = this.list.getComponent(u.default);
this.itemFrameRender = this.getPathByNode("frame/ItemFrame");
this.itemFrameRender.addComponent(g.GiftItemRender);
this.itemFrameRender.removeFromParent(!1);
this.timeLabel = this.getPathByNode("frame/time");
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "LimitGiftUI";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
this.listItemDatas = [];
var o = {
1: 0,
0: 1,
3: 2,
2: 3
}, i = this.giftData.gifts;
for (var s in i) {
i[s].id = s;
i[s].sortId = o[i[s].s];
this.listItemDatas.push(i[s]);
}
this.listItemDatas.sort(function(t, e) {
return t.sortId - e.sortId;
});
this.layout.total(this.listItemDatas.length);
};
e.prototype.start = function() {
h.MessageCenter.on(d.EvName.REFRESH_EVERY_GIFT_STATE, this.refreshEveryGiftState, this);
a.GrowthModel.curIndex = 3;
this.timeLabel.getComponent(cc.Label).string = r.getText(7377) + ":" + this.getActiveTimeStr(this.giftData.activityTime);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.MessageCenter.off(d.EvName.REFRESH_EVERY_GIFT_STATE, this.refreshEveryGiftState, this);
a.GrowthModel.curIndex = -1;
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.listItemDatas[e];
o && t.show(o, e, this.onRemove.bind(this));
};
e.prototype.onRemove = function(t) {
this.listItemDatas.splice(t, 1);
this.layout.total(this.listItemDatas.length);
};
e.prototype.setData = function(t) {
this.giftData = t;
};
e.prototype.refreshEveryGiftState = function(t, e) {
for (var o = 0; o < this.list.children.length; ++o) {
var i = this.list.children[o].getComponent(g.GiftItemRender);
if (i && i.checkBuyId(e)) {
this.listItemDatas[i.index].s = 1;
return;
}
}
};
e.prototype.getActiveTimeStr = function(t) {
var e = p.TimeMgr.getSTimestamp();
if (t >= e) {
var o = t - e, i = Math.floor(o / 864e5);
return 0 == i ? l.RumorModel.showSecondTime((o - 864e5 * i) / 1e3) : i.toString() + r.getText(3784) + l.RumorModel.showSecondTime((o - 864e5 * i) / 1e3);
}
return "";
};
e.prototype.update = function() {
this.giftData.activityTime < p.TimeMgr.getSTimestamp() ? this.timeLabel.getComponent(cc.Label).string = "" : this.timeLabel.getComponent(cc.Label).string = r.getText(7377) + ":" + this.getActiveTimeStr(this.giftData.activityTime);
};
return n([ m ], e);
}(c.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"./GiftItemRender": "GiftItemRender"
} ],