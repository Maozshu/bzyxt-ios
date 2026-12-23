ReturnUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a0a4aTfbbxPUZhvy3neXfs4", "ReturnUI");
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
o.ReturnUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/ReturnModel"), u = t("../../../../scripts/mgrs/TimeMgr"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/mgrs/StoryDialogMgr"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tipBtn = null;
e.dayPage = null;
e.taskPage = null;
e.chargePage = null;
e.toggles = Array();
e.time = null;
e.date = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.tipBtn, this, this.onTipCallBack);
if (h.ReturnModel.sevenDayData && h.ReturnModel.taskData) {
this.date = new Date();
this.show();
}
};
e.prototype.update = function() {
var t = h.ReturnModel.triggerTime + 864e5 * d.getItem(360, "constant").Date, e = Math.floor((t - u.TimeMgr.getSTimestamp()) / 1e3), o = Math.floor(e / 86400), i = Math.floor(e % 86400 / 3600), s = Math.floor(e % 86400 % 3600 / 60), n = Math.floor(e % 86400 % 3600 % 60), r = (o > 9 ? o : "0" + o) + ":" + (i > 9 ? i : "0" + i) + ":" + (s > 9 ? s : "0" + s) + ":" + (n > 9 ? n : "0" + n);
this.time.string = c.getText(3523) + r;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.GET_RETURN_TASK_DATA_EVENT, this.onGetTaskData, this);
p.MessageCenter.on(l.EvName.GET_RETURN_GIFT_EVENT, this.onGetGiftData, this);
p.MessageCenter.on(l.EvName.RETURN_SEVEN_DAYS_AWARDS, this.onGetDaysAwards, this);
p.MessageCenter.on(l.EvName.RECEIVE_RETURN_DAILY_TASK, this.onGetTaskAwards, this);
p.MessageCenter.on(l.EvName.RECEIVE_LIVENESS_AWARD, this.onGetLivenessAwards, this);
p.MessageCenter.on(l.EvName.RECEIVE_RETURN_GIFT_AWARD, this.onGetGiftsAwards, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.GET_RETURN_TASK_DATA_EVENT, this.onGetTaskData, this);
p.MessageCenter.off(l.EvName.GET_RETURN_GIFT_EVENT, this.onGetGiftData, this);
p.MessageCenter.off(l.EvName.RETURN_SEVEN_DAYS_AWARDS, this.onGetDaysAwards, this);
p.MessageCenter.off(l.EvName.RECEIVE_RETURN_DAILY_TASK, this.onGetTaskAwards, this);
p.MessageCenter.off(l.EvName.RECEIVE_LIVENESS_AWARD, this.onGetLivenessAwards, this);
p.MessageCenter.off(l.EvName.RECEIVE_RETURN_GIFT_AWARD, this.onGetGiftsAwards, this);
};
e.prototype.onGetTaskData = function() {
if (this.toggles[1].isChecked) {
var t = this.taskPage.getComponent("ReturnTaskPage");
t.loadTasks();
t.refresh();
this.show();
}
};
e.prototype.onGetGiftData = function() {
if (this.toggles[2].isChecked) {
this.chargePage.getComponent("ReturnChargePage").refreshByData();
this.show();
}
};
e.prototype.onGetGiftsAwards = function(t, e) {
this.chargePage.getComponent("ReturnChargePage").refreshAfterReceivingAward(e[1]);
g.default.addShowRewardUI1(e[0]);
};
e.prototype.onGetDaysAwards = function(t, e) {
this.dayPage.getComponent("ReturnDayPage").refresh();
g.default.addShowRewardUI1(e);
};
e.prototype.onGetTaskAwards = function(t, e) {
this.taskPage.getComponent("ReturnTaskPage").refresh();
g.default.addShowRewardUI1(e);
};
e.prototype.onGetLivenessAwards = function(t, e) {
this.taskPage.getComponent("ReturnTaskPage").refreshGifts();
g.default.addShowRewardUI1(e);
};
e.prototype.show = function() {
this.dayPage.active = this.toggles[0].isChecked;
this.taskPage.active = this.toggles[1].isChecked;
this.chargePage.active = this.toggles[2].isChecked;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.onTipCallBack = function() {
r.default.show(c.getText(8794));
};
e.prototype.onCheckCallBack = function() {
!this.toggles[1].isChecked || h.ReturnModel.taskData ? !this.toggles[2].isChecked || h.ReturnModel.chargeData ? this.show() : h.ReturnModel.reqGetReturnGift() : h.ReturnModel.reqGetReturnTaskData();
};
n([ y(cc.Node) ], e.prototype, "tipBtn", void 0);
n([ y(cc.Node) ], e.prototype, "dayPage", void 0);
n([ y(cc.Node) ], e.prototype, "taskPage", void 0);
n([ y(cc.Node) ], e.prototype, "chargePage", void 0);
n([ y([ cc.Toggle ]) ], e.prototype, "toggles", void 0);
n([ y(cc.Label) ], e.prototype, "time", void 0);
return n([ f ], e);
}(a.UIComponent);
o.ReturnUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/ReturnModel": "ReturnModel"
} ],