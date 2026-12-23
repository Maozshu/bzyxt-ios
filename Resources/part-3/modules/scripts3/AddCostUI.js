AddCostUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3171dO/+tpBAJd4ad2nEJ/d", "AddCostUI");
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
o.AddCostUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gui/uicomponents/UISuperLayout"), p = t("../../../../scripts/mgrs/TimeMgr"), l = t("../../../../scripts/models/ActiveModel"), h = t("../../../../scripts/models/RumorModel"), u = t("../../../../scripts/net/HttpConst"), d = t("./AddCostRender"), g = t("../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/gui/uicomponents/UISuperScrollView"), y = t("../../../../scripts/mgrs/StoryDialogMgr"), v = cc._decorator, _ = v.ccclass, M = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tLabel = null;
e.cLabel = null;
e.itemCell = null;
e.content = null;
e.layout = null;
e.endT = 0;
e.awardT = 0;
e.totalCost = 0;
e.tipStrId = 0;
e.dataArr = [];
e.tag = 0;
e.finish = !0;
e.prefabName = "activeUI/AddCostUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tLabel = this.getPathByNode("frame/timeCounter").getComponent(cc.Label);
this.cLabel = this.getPathByNode("frame/costCounter").getComponent(cc.Label);
var e = this.getPathByNode("frame/TipBtn");
this.addButtonListen(e, this, this.onTipBtn);
this.itemCell = this.getPathByNode("frame/Item");
var o = this.getPathByNode("frame/ItemFrame");
o.addComponent(d.AddCostRender);
this.content = this.getPathByNode("frame/scrollview").getComponent(f.default).content;
this.layout = this.content.getComponent(c.default);
var i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "AddCostUI";
i.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(i);
this.layout.prefab = o;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.HttpConst.GET_GOLD_CONSUME_REWARD_DATA, this.onGetAddCostActve, this);
r.MessageCenter.on(u.HttpConst.RECEIVE_GOLD_CONSUME_REWARD, this.onReceiveReward, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.HttpConst.GET_GOLD_CONSUME_REWARD_DATA, this.onGetAddCostActve, this);
r.MessageCenter.off(u.HttpConst.RECEIVE_GOLD_CONSUME_REWARD, this.onReceiveReward, this);
};
e.prototype.start = function() {
l.ActiveModel.reqAddCostData();
};
e.prototype.update = function() {
var t = "";
t = g.getText(6000296);
var e = p.TimeMgr.getSTimestamp(), o = this.endT - e;
if (o < 0) {
o = this.awardT - e;
t = g.getText(6000390);
}
t = t.replace(/\[1\]/, h.RumorModel.showSecond2DayTime(Math.max(o, 0) / 1e3));
this.tLabel.string != t && (this.tLabel.string = t);
};
e.prototype.onGetAddCostActve = function(t, e) {
var o = this;
if (1 == e.eRet) {
this.data = e;
this.dataArr = [];
for (var i in e.rewardCfg) {
e.rewardCfg[i].push(parseInt(i));
this.dataArr.push(e.rewardCfg[i]);
}
this.totalCost = e.r;
this.endT = e.endtime;
this.awardT = e.awardendtime;
this.finish = !1;
this.layout.total(this.dataArr.length).then(function() {
o.finish = !0;
});
this.cLabel.string = g.getText(6000382).replace(/\[1\]/, this.totalCost);
}
};
e.prototype.onReceiveReward = function(t, e) {
if (1 == e.eRet) {
this.tag > 0 && (this.dataArr[this.tag - 1][0] = 2);
y.default.addShowRewardUI1(e.rewardArray, 0, {});
this.layout.changetotal(this.dataArr.length);
} else 2 == e.eRet && m.default.show(g.getText(1014));
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.dataArr[e];
o && t && cc.isValid(t, !0) && t.show && t.show(o, e, this.itemCell, this.onReceive.bind(this));
};
e.prototype.setData = function(t) {
this.tipStrId = t.tips;
};
e.prototype.onTipBtn = function() {
this.tipStrId > 0 && m.default.show(g.getText(this.tipStrId));
};
e.prototype.onReceive = function(t) {
this.tag = t + 1;
l.ActiveModel.reqAddCostReward(this.dataArr[t][7]);
};
return n([ _ ], e);
}(a.UIComponent));
o.AddCostUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/gui/uicomponents/UISuperScrollView": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/net/HttpConst": void 0,
"./AddCostRender": "AddCostRender"
} ],