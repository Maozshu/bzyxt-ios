BrewingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "10354fLzlRCdbnI+g1apzPX", "BrewingUI");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/net/NetMgr"), p = t("../../../net3/HttpConst3"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/models/RumorModel"), y = t("../../../../scripts/models/StoreModel"), v = t("../../../../scripts/mgrs/StoryDialogMgr"), _ = t("../../../../scripts/models/RoleOtherInfo"), M = t("../../../../scripts/utils/EvName"), C = t("../../../../scripts/models/vos/RoleBaseInfo"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.exTimer = null;
e.timer = null;
e.endTimer = null;
e.moreTip = null;
e.taskContent = null;
e.content_1 = null;
e.content_2 = null;
e.taskTemplate = null;
e.box_0 = null;
e.box_1 = null;
e.jarBtnMap = {};
e.taskNodeMap = {};
e.exUI = null;
e.taskEndT = 0;
e.endT = 0;
e.taskData = {};
e.prefabName = "activeUI/BrewingUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.box_0 = this.getPathByNode("inTimeBox");
this.box_1 = this.getPathByNode("endBox");
this.exTimer = this.getPathByNode("inTimeBox/exBtn/timer").getComponent(cc.Label);
this.timer = this.getPathByNode("inTimeBox/tTimer").getComponent(cc.Label);
this.moreTip = this.getPathByNode("inTimeBox/moreTip");
this.endTimer = this.getPathByNode("endBox/timer_1").getComponent(cc.Label);
this.taskContent = this.getPathByNode("inTimeBox/sv/view/content");
this.content_1 = this.getPathByNode("inTimeBox/sv/view/content/c_0");
this.content_2 = this.getPathByNode("inTimeBox/sv/view/content/c_1");
this.taskTemplate = this.getPathByNode("box/taskItem");
var e = this.getPathByNode("inTimeBox/exBtn");
this.addButtonListen(e, this, this.onClickExShopBtn);
e = this.getPathByNode("inTimeBox/shopBtn");
this.addButtonListen(e, this, this.onClickShopBtn);
e = this.getPathByNode("TipBtn");
this.addButtonListen(e, this, this.onClickTip);
e = this.getPathByNode("endBox/btn");
this.addButtonListen(e, this, this.onClickExShopBtn);
this.initBase();
};
e.prototype.start = function() {
this.reqGetBrewData();
};
e.prototype.update = function() {
if (this.taskEndT > 0 && this.endTimer && this.timer && this.exTimer) {
var t = m.TimeMgr.getSTimestamp(), e = t < this.taskEndT;
this.box_0.active = e;
this.box_1.active = !e;
if (e) {
var o = Math.max(this.taskEndT - t, 0);
this.timer.string = h.getText(6000553) + f.RumorModel.showSecond2DayTime(o / 1e3);
o = Math.max(this.endT - t, 0);
this.exTimer.string = f.RumorModel.showSecond2DayTime(o / 1e3);
} else if (this.endTimer.node.activeInHierarchy) {
o = Math.max(this.endT - t, 0);
this.endTimer.string = h.getText(6000553) + f.RumorModel.showSecond2DayTime(o / 1e3);
}
}
this.moreTip && this.taskContent && (this.taskContent.height > this.taskContent.parent.height + 50 ? this.moreTip.active = this.taskContent.height - this.taskContent.y - this.taskContent.parent.height > 50 : this.moreTip.active = !1);
};
e.prototype.initBase = function() {
this.box_0.active = !0;
this.box_1.active = !1;
var t = l.getTable("brew_task");
for (var e in t) switch (t[e].type) {
case 1:
var o = cc.instantiate(this.taskTemplate), i = o.addComponent("BrewingTaskCell");
this.content_1.addChild(o);
i.init(e, this);
i.updateShow();
this.taskNodeMap[e] = o;
break;

case 2:
var s = this.getPathByNode("inTimeBox/btn_" + e);
if (s) {
var n = s.getChildByName("title").getComponent(cc.Label);
s.getChildByName("tip").active = this.checkReward(t[e]);
n.string = h.getText(t[e].name);
this.jarBtnMap[e] = s;
this.addButtonListen(s, this, this.onClickJarBtn, e);
}
break;

case 3:
i = (o = cc.instantiate(this.taskTemplate)).addComponent("BrewingTaskCell");
this.content_2.addChild(o);
i.init(e, this);
i.updateShow();
this.taskNodeMap[e] = o;
}
};
e.prototype.updateScroll = function() {
for (var t in this.taskData) this.taskNodeMap[t] && this.taskNodeMap[t].getComponent("BrewingTaskCell").updateShow();
};
e.prototype.getTaskReward = function(t) {
var e = this, o = l.getItem(t, "brew_task");
if (o) {
var i = o.condition.split("|");
switch (parseInt(i[0])) {
case 1:
var s = parseInt(i[1]), n = i[2].split(",");
u.default.prefabs.load("activeUI/warmUp/WarmUpSubmitUI", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
r.removeComponent("WarmUpSubmitUI");
var a = r.addComponent("SubmitItemUI");
d.PopUpMgr.addPopUp(r, void 0, void 0, !0);
a.setSubmitData(s, n, function(o) {
e.reqCompleteTask(t, void 0, o);
});
});
break;

case 2:
for (var r = {}, a = 1; a < i.length; a++) {
var c = i[a].split(",");
r[c[0]] = c[1];
}
var p = o.reward.split("|"), g = 0;
for (a = 0; a < p.length; a++) g = Number(p[a].split(",")[0]);
u.default.prefabs.load("comUI/tanchuang/BatchConsumeUI", cc.Prefab, function(o, i) {
if (o) cc.error(o); else {
var s = cc.instantiate(i), n = s.addComponent("BatchConsumeUI");
d.PopUpMgr.addPopUp(s, void 0, void 0, !0);
n.changeConfirmBtnTitle(h.getText(6016955));
n.setData(g, r, function(o) {
o > 0 && e.reqCompleteTask(t, o);
});
}
});
break;

case 3:
this.reqCompleteTask(t);
}
} else cc.error("获取任务" + t + "的配置失败");
};
e.prototype.checkReward = function(t) {
if (!t || !t.condition) return !1;
var e = !0, o = t.condition.split("|"), i = parseInt(o[0]);
if (2 == i) for (var s = 1; s < o.length; s++) {
var n = o[s].split(",").map(function(t) {
return parseInt(t);
});
if (C.RoleBaseInfo.getItemNum(n[0]) < n[1]) {
e = !1;
break;
}
} else if (1 == i) {
var r = parseInt(o[1]), a = o[2].split(",").map(function(t) {
return parseInt(t);
});
for (s = 0; s < a.length && !((r -= C.RoleBaseInfo.getItemNum(a[s])) <= 0); s++) ;
e = r <= 0;
}
return e;
};
e.prototype.getTaskFinCounts = function(t) {
return this.taskData.hasOwnProperty(t) ? this.taskData[t][1] : 0;
};
e.prototype.getTaskProgress = function(t) {
return this.taskData.hasOwnProperty(t) ? this.taskData[t][0] : 0;
};
e.prototype.checkType2Better = function(t) {
var e = !1;
if (!l.getItem(t, "brew_task")) return e;
var o = l.getTable("brew_task");
for (var i in o) if (2 == o[i].type && parseInt(i) > parseInt(t) && this.checkReward(o[i])) {
e = !0;
break;
}
return e;
};
e.prototype.onClickJarBtn = function(t) {
var e = this, o = t.node.tag1;
this.checkType2Better(o) ? g.default.show(h.getText(6016964), [ {
name: h.getText(332),
flag: 1
}, {
name: h.getText(333),
flag: 0
} ], function(t) {
1 == t && e.getTaskReward(o);
}) : this.getTaskReward(o);
};
e.prototype.onClickTip = function() {
g.default.show(h.getText(this.data.tips));
};
e.prototype.onClickExShopBtn = function() {
this.reqGetBrewExchangeShop();
};
e.prototype.onClickShopBtn = function() {
y.StoreModel.openDayGiftShop();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.HttpConst3.GET_BREW_DATA, this.onGetBrewData, this);
r.MessageCenter.on(p.HttpConst3.BREW_TASK_COMPLETE, this.onCompleteTask, this);
r.MessageCenter.on(p.HttpConst3.GET_BREW_EXCHANGE_SHOP, this.onGetExchangeShopData, this);
r.MessageCenter.on(p.HttpConst3.EXCHANGE_BREW_SHOP, this.onExchangeBuy, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.HttpConst3.GET_BREW_DATA, this.onGetBrewData, this);
r.MessageCenter.off(p.HttpConst3.BREW_TASK_COMPLETE, this.onCompleteTask, this);
r.MessageCenter.off(p.HttpConst3.GET_BREW_EXCHANGE_SHOP, this.onGetExchangeShopData, this);
r.MessageCenter.off(p.HttpConst3.EXCHANGE_BREW_SHOP, this.onExchangeBuy, this);
};
e.prototype.onGetBrewData = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.brewTaskData;
this.taskEndT = e.endTime;
this.endT = e.endTimeTwo;
this.updateScroll();
this.box_0.active = !0;
this.box_1.active = !1;
_.RoleOtherInfo.setActivityData(83, this.taskData, this.taskEndT);
r.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
} else this.taskEndT = 1;
};
e.prototype.onCompleteTask = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.brewTaskData;
this.updateScroll();
for (var o in this.jarBtnMap) this.jarBtnMap[o].getChildByName("tip").active = this.checkReward(l.getItem(o, "brew_task"));
e.rewardArray && !cc.js.isEmptyObject(e.rewardArray) && v.default.addShowRewardUI1(e.rewardArray);
_.RoleOtherInfo.setActivityData(83, this.taskData);
r.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.onGetExchangeShopData = function(t, e) {
if (1 == e.eRet) {
for (var o = e.shopDatas, i = [], s = 0; s < o.length; s++) {
var n = o[s], r = n[1].split(","), a = {
id: n[0],
itemId: parseInt(r[0]),
itemNum: parseInt(r[1]),
costStr: n[2],
limitType: n[3],
limit: n[4],
buyNum: n[7],
unlock: n[5],
lockTxt: n[6] > 0 ? h.getText(n[6]) : ""
};
i.push(a);
}
var c = this;
u.default.prefabs.load("homeSim/InnManage/InnExchangeShop", cc.Prefab, function(t, e) {
if (t) cc.error(t); else {
var o = cc.instantiate(e), s = o.addComponent("ComExchangeUI");
c.exUI = s;
d.PopUpMgr.addPopUp(o);
s.setDatas(i, c.reqExchangeBrewShop, c);
s.addCloseEvent(function() {
c.exUI = null;
});
}
});
} else 0 == e.eRet && g.default.show(h.getText(1093));
};
e.prototype.onExchangeBuy = function(t, e) {
if (1 == e.eRet) {
if (this.exUI) {
var o = [];
for (var i in e.exchangeData) {
var s = this.exUI.getItem(parseInt(i));
s.buyNum = e.exchangeData[i];
o.push(s);
}
this.exUI.updateItem(o);
}
e.rewardArray && !cc.js.isEmptyObject(e.rewardArray) && v.default.addShowRewardUI1(e.rewardArray);
}
};
e.prototype.reqGetBrewData = function() {
c.NetMgr.http.sendRequest(p.HttpConst3.GET_BREW_DATA, {});
};
e.prototype.reqCompleteTask = function(t, e, o) {
void 0 === e && (e = 1);
void 0 === o && (o = {});
c.NetMgr.http.sendRequest(p.HttpConst3.BREW_TASK_COMPLETE, {
tId: t,
num: e,
itemMap: o
});
};
e.prototype.reqGetBrewExchangeShop = function() {
c.NetMgr.http.sendRequest(p.HttpConst3.GET_BREW_EXCHANGE_SHOP, {});
};
e.prototype.reqExchangeBrewShop = function(t, e) {
c.NetMgr.http.sendRequest(p.HttpConst3.EXCHANGE_BREW_SHOP, {
id: t,
num: e
});
};
return n([ I ], e);
}(a.UIComponent);
o.default = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],