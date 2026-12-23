BombBeastUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2220bUaiUZBjItMjjhc50kY", "BombBeastUI");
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
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/NewYearBombModel"), h = t("../../../../scripts/models/HalloweenShopModel"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../utils3/EvName3"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/models/RumorModel"), y = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../../scripts/models/StoreModel"), _ = t("../../../../scripts/utils/EvName"), M = t("../../../../scripts/models/vos/RoleBaseInfo"), C = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/yearBeastUI/BombBeastUI";
e.tasks = [];
e.finNum = 0;
e.buyNum = 0;
e.levelNums = {};
e.rNum = 0;
e.exEndTime = 0;
e.taskEndTime = 0;
e.maxNum = 0;
e.mainPage = null;
e.endPage = null;
e.pTemplate = null;
e.itemTemplate = null;
e.spPoints = [];
e.goldNum = null;
e.normalContent = null;
e.numLabels = [];
e.numTip = null;
e.remainTime = null;
e.exRemainTime = null;
e.itemList = [];
e.curSelectIdx = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("btnTip"), o = this.getPathByNode("notEndNode/btnShop1"), i = this.getPathByNode("endNode/btnShop2"), s = this.getPathByNode("notEndNode/btnGet");
this.addButtonListen(e, this, this.onClickTip);
this.addButtonListen(o, this, this.onClickShop);
this.addButtonListen(i, this, this.onClickShop);
this.addButtonListen(s, this, this.onClickPack);
this.mainPage = this.getPathByNode("notEndNode");
this.endPage = this.getPathByNode("endNode");
this.remainTime = this.getPathByNode("notEndNode/remainTime").getComponent(cc.Label);
this.exRemainTime = this.getPathByNode("endNode/exRemainTime").getComponent(cc.Label);
this.itemTemplate = this.getPathByNode("box/item");
this.pTemplate = this.getPathByNode("box/p");
for (var n = 0; n < 3; n++) this.spPoints.push(this.getPathByNode("notEndNode/view/content/c_s/p_" + n));
this.normalContent = this.getPathByNode("notEndNode/view/content/c_n");
this.numTip = this.getPathByNode("notEndNode/view/content/line/numTip").getComponent(cc.Label);
for (n = 0; n < 4; n++) this.numLabels.push(this.getPathByNode("notEndNode/view/content/line/layout/layout" + (n + 1) + "/num").getComponent(cc.Label));
this.goldNum = this.getPathByNode("notEndNode/goldNum").getComponent(cc.Label);
this.goldNum.string = "" + M.RoleBaseInfo.gold;
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName3.GET_NIAN_DATA_EVT, this.onGetNianData, this);
u.MessageCenter.on(d.EvName3.REFRESH_NIAN_TASK_EVT, this.onRefreshTask, this);
u.MessageCenter.on(d.EvName3.FINISH_NIAN_TASK_EVT, this.onFinishTask, this);
u.MessageCenter.on(d.EvName3.SUBMIT_NIAN_ITEM_EVT, this.onSubmitItem, this);
u.MessageCenter.on(_.EvName.SHOP_BUY_ITEM, this.onGoldCh, this);
u.MessageCenter.on(_.EvName.CLOSE_STORE, this.onStoreBack, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName3.GET_NIAN_DATA_EVT, this.onGetNianData, this);
u.MessageCenter.off(d.EvName3.REFRESH_NIAN_TASK_EVT, this.onRefreshTask, this);
u.MessageCenter.off(d.EvName3.FINISH_NIAN_TASK_EVT, this.onFinishTask, this);
u.MessageCenter.off(d.EvName3.SUBMIT_NIAN_ITEM_EVT, this.onSubmitItem, this);
u.MessageCenter.off(_.EvName.SHOP_BUY_ITEM, this.onGoldCh, this);
u.MessageCenter.off(_.EvName.CLOSE_STORE, this.onStoreBack, this);
};
e.prototype.start = function() {
l.NewYearBombModel.reqGetTaskData();
};
e.prototype.update = function() {
this.updateView();
};
e.prototype.updateView = function() {
var t = m.TimeMgr.getSTimestamp(), e = t < this.taskEndTime;
this.mainPage.active = e;
this.endPage.active = !e;
if (this.mainPage.active) {
var o = Math.floor(Math.max(this.taskEndTime - t, 0) / 1e3);
this.remainTime.string = c.getText(6000296).replace(/\[1\]/g, f.RumorModel.showSecond2DayTime(o));
} else if (this.endPage.active) {
o = Math.floor(Math.max(this.exEndTime - t, 0) / 1e3);
this.exRemainTime.string = c.getText(6001248).replace(/\[1\]/g, f.RumorModel.showSecond2DayTime(o));
}
};
e.prototype.onGetNianData = function(t, e) {
this.tasks = e.taskMap;
this.finNum = e.taskCompleteCount;
this.buyNum = e.buyCount;
this.levelNums = e.taskLevelNum;
this.rNum = e.refreshCount;
this.exEndTime = e.endTime1;
this.taskEndTime = e.endTime2;
this.maxNum = e.completeTaskNum;
this.updateView();
if (m.TimeMgr.getSTimestamp() < this.taskEndTime) {
this.showList();
this.updateNumbers();
}
};
e.prototype.onRefreshTask = function(t, e) {
this.rNum = e.refreshCount;
this.refreshTask(e.taskMap);
this.goldNum.string = "" + M.RoleBaseInfo.gold;
};
e.prototype.onFinishTask = function(t, e) {
this.finNum = e.taskCompleteCount;
this.levelNums = e.taskLevelNum;
this.refreshTask(e.taskMap);
this.updateNumbers();
this.goldNum.string = "" + M.RoleBaseInfo.gold;
};
e.prototype.onSubmitItem = function(t, e) {
this.finNum = e.taskCompleteCount;
this.levelNums = e.taskLevelNum;
this.refreshTask(e.taskMap);
this.updateNumbers();
};
e.prototype.onGoldCh = function() {
this.goldNum.string = "" + M.RoleBaseInfo.gold;
};
e.prototype.onStoreBack = function() {
l.NewYearBombModel.reqGetTaskData();
};
e.prototype.refreshTask = function(t) {
for (var e, o = [], i = 0; i < this.tasks.length; i++) o.push(this.tasks[i].id);
for (i = 0; i < t.length; i++) if (o.indexOf(t[i].id) < 0) {
e = t[i];
break;
}
var s = this.itemList[this.curSelectIdx];
if (e) {
var n = s.parent;
cc.tween(s).delay(.1).to(.2, {
x: -720
}).start();
this.scheduleOnce(function() {
s.removeFromParent();
s.destroy();
}, .3);
e.idx = this.curSelectIdx;
this.tasks.splice(this.curSelectIdx, 1, e);
var r = cc.instantiate(this.itemTemplate), a = r.addComponent("BombBeastItem");
n.addChild(r);
this.itemList.splice(this.curSelectIdx, 1, r);
a.refreshView(e, this);
r.setSiblingIndex(0);
r.setPosition(0, 0);
r.opacity = 0;
cc.tween(r).to(.3, {
opacity: 255
}).start();
} else {
var c = this.tasks[this.curSelectIdx].id;
for (i = 0; i < t.length; i++) c == t[i].id && (e = t[i]);
this.tasks.splice(this.curSelectIdx, 1, e);
s.getComponent("BombBeastItem").refreshView(e);
}
};
e.prototype.select2Refresh = function(t) {
var e = this;
this.selectItem(t);
var o = this.tasks[t].id;
this.canRefresh(o) ? g.default.prefabs.load("activeUI/warmUp/WarmUpRefreshUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.removeComponent("WarmUpRefreshUI");
var n = s.addComponent("BombRefreshUI");
y.PopUpMgr.addPopUp(s);
n.setData(e.rNum, function() {
l.NewYearBombModel.reqRefreshTask(o);
});
}) : r.default.show(c.getText(6013615));
};
e.prototype.canRefresh = function(t) {
var e = p.getItem(t, "nianshou_task");
return this.levelNums[e.task_level] > 0 && this.finNum < this.maxNum;
};
e.prototype.selectItem = function(t) {
this.curSelectIdx = t;
};
e.prototype.updateNumbers = function() {
this.numTip.string = c.getText(6013587).replace(/\[1\]/, "" + this.finNum).replace(/\[2\]/, "" + this.finNum);
for (var t in this.levelNums) {
var e = parseInt(t) - 1;
e < this.numLabels.length && (this.numLabels[e].string = "" + this.levelNums[t]);
}
};
e.prototype.showList = function() {
var t = 0;
this.spPoints.forEach(function(t) {
t.active = !1;
t.destroyAllChildren();
});
this.normalContent.destroyAllChildren();
this.itemList.length = 0;
for (var e = 0; e < this.tasks.length; e++) {
var o = this.tasks[e];
o.idx = e;
var i = l.NewYearBombModel.checkSpTask(o.id), s = cc.instantiate(this.itemTemplate), n = s.addComponent("BombBeastItem"), r = void 0;
if (i) {
(r = this.spPoints[t]).active = !0;
t++;
} else {
var a = this.normalContent;
r = cc.instantiate(this.pTemplate);
a.addChild(r);
}
r.addChild(s);
this.itemList.push(s);
n.refreshView(o, this);
}
};
e.prototype.getCanFinishTimes = function() {
return p.getConstByID(484) + this.buyNum - this.finNum;
};
e.prototype.onClickTip = function() {
r.default.show(c.getText(6013590));
};
e.prototype.onClickShop = function() {
h.HalloweenShopModel.reqExchangeItemDatas(78);
};
e.prototype.onClickPack = function() {
v.StoreModel.openDayGiftShop();
};
return n([ C ], e);
}(a.UIComponent);
o.default = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/NewYearBombModel": "NewYearBombModel",
"../../../utils3/EvName3": "EvName3"
} ],