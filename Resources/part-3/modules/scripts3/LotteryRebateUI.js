LotteryRebateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b961iQTwpDKYnEp5Xj3WtA", "LotteryRebateUI");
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
o.LotteryRebateUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../model3/LotteryRebateModel"), l = t("../../../../../scripts/models/RumorModel"), h = t("../../../../../scripts/mgrs/TimeMgr"), u = t("../../../../../scripts/core/events/MessageCenter"), d = t("../../../../../scripts/utils/EvName"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.remainTime = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/LotteryRebateUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.remainTime = this.getPathByNode("bg/remainTime").getComponent(cc.Label);
this.loadItems();
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.GET_LOTTERY_REBATE_REWARD, this.refresh, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.GET_LOTTERY_REBATE_REWARD, this.refresh, this);
};
e.prototype.refresh = function() {
this.loadItems();
};
e.prototype.update = function() {
var t = Math.floor(Math.max(a.getItem(65, "active").endtime - h.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = c.getText(6000553) + l.RumorModel.showSecond2DayTime(t);
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
for (var t = p.LotteryRebateModel.tasks, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent("LotteryRebateItem").setData(t[e]);
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ f(cc.Node) ], e.prototype, "content", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
return n([ m ], e);
}(r.UIComponent);
o.LotteryRebateUI = y;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../../scripts/models/RumorModel": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/LotteryRebateModel": "LotteryRebateModel"
} ],