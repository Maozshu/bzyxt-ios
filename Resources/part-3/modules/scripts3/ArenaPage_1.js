ArenaPage_1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "39ef00N4ctEHaMMGcP2Z4nM", "ArenaPage_1");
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
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../model3/WuLinAssemblyModel"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/mgrs/BundleMgr"), d = t("../../mgrs3/WuLinAssemblyMgr"), g = t("../../../scripts/models/RumorModel"), m = t("../../../scripts/models/InventoryModel"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.signBtn = null;
e.awardTip = null;
e.timeTip = null;
e.qTip = null;
e.endLabel = null;
e.openTip = null;
e.sent = !1;
e.showRankConfig = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.showRankConfig = d.WuLinAssemblyMgr.getCurStateData(8);
this.signBtn = this.getPathByNode("sign/signBtn");
this.addButtonListen(this.signBtn, this, this.onSignBtn);
this.awardTip = this.getPathByNode("sign/signBtn/layout/awardTip");
this.awardTip.getComponent(cc.Label).string = h.getText(8968);
var e = this.getPathByNode("sign/signBtn/layout/box");
this.addButtonListen(e, this, this.onCheckSignUpReward);
this.timeTip = this.getPathByNode("sign/layout/timeTip");
this.qTip = this.getPathByNode("sign/layout/qTip");
this.endLabel = this.getPathByNode("sign/endLabel").getComponent(cc.Label);
this.openTip = this.getPathByNode("sign/openTip").getComponent(cc.Label);
this.refreshPage();
};
e.prototype.start = function() {
this.sent = c.WuLinAssemblyModel.reqAssemblyInfo();
};
e.prototype.update = function() {
var t = "";
if (this.openTip && this.showRankConfig) {
var e = 1e3 * parseInt(this.showRankConfig.OpMatchttime) - d.WuLinAssemblyMgr.getSTimestamp();
if (e > 0) {
var o = g.RumorModel.showSecond2DayTime(Math.floor(e / 1e3));
t = h.getText(6013300).replace(/\[1\]/, o);
}
}
this.openTip.string = t;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
p.MessageCenter.on(l.EvName.WULIN_HTTP_CONNECTED, this.onHttpConnected, this);
p.MessageCenter.on(l.EvName.WULIN_APPLY_SUCCESS, this.onWulinApplySuccess, this);
p.MessageCenter.on(l.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
p.MessageCenter.on(l.EvName.RECEIVED_DROP_AWARD, this.onReceiveDropAward, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
p.MessageCenter.off(l.EvName.WULIN_HTTP_CONNECTED, this.onHttpConnected, this);
p.MessageCenter.off(l.EvName.WULIN_APPLY_SUCCESS, this.onWulinApplySuccess, this);
p.MessageCenter.off(l.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
p.MessageCenter.off(l.EvName.RECEIVED_DROP_AWARD, this.onReceiveDropAward, this);
};
e.prototype.onReceiveDropAward = function(t, e) {
var o = e.dropMap, i = {};
for (var s in o) {
var n = o[s];
for (var a in n) i[a] ? i[a] += n[a] : i[a] = n[a];
}
r.default.showRewardWithIcon({
items: i,
title: h.getText(6011563),
des: h.getText(6011564)
});
};
e.prototype.onWulinApplySuccess = function() {
this.signBtn.active = !1;
this.awardTip.parent.active = !1;
r.default.show(h.getText(9129));
this.openTip.node.active = !0;
};
e.prototype.onGetAssemblyInfo = function() {
this.sent = !0;
this.refreshPage();
};
e.prototype.refreshPage = function() {
var t = d.WuLinAssemblyMgr.getCurStateData(1), e = d.WuLinAssemblyMgr.getSTimestamp(), o = !c.WuLinAssemblyModel.applied && d.WuLinAssemblyMgr.checkCurState(1), i = h.getText(8966) + "\n" + g.RumorModel.showMinute2YearTime(1e3 * parseInt(t.OpMatchttime)) + "~" + g.RumorModel.showMinute2YearTime(1e3 * parseInt(t.EdMatchtime));
this.timeTip.getComponent(cc.Label).string = i;
var s = "";
t.text_qualified && t.text_qualified.length > 0 && (s += t.text_qualified);
this.qTip.getComponent(cc.Label).string = s;
this.awardTip.parent.active = o && t.report_reward > 0;
this.signBtn.active = o;
this.signBtn.getComponent(cc.Button).interactable = e > 1e3 * t.OpMatchttime && e < 1e3 * t.EdMatchtime;
this.endLabel.string = o ? "" : h.getText(c.WuLinAssemblyModel.applied ? 6011559 : 6011560);
this.openTip.node.active = !o;
};
e.prototype.onGetJoinData = function() {
this.sent || (this.sent = c.WuLinAssemblyModel.reqAssemblyInfo());
};
e.prototype.onHttpConnected = function() {
this.sent || (this.sent = c.WuLinAssemblyModel.reqAssemblyInfo());
};
e.prototype.onSignBtn = function() {
d.WuLinAssemblyMgr.checkCurState(1) && c.WuLinAssemblyModel.reqSignAssembly();
};
e.prototype.onCheckSignUpReward = function() {
var t = d.WuLinAssemblyMgr.getCurStateData(1);
t.report_reward > 0 && m.InventoryModel.reqGetDropAward([ t.report_reward ]);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
u.default.wulinBundle.release("arenaMatchUI/ArenaPage_1", cc.Prefab);
};
return n([ y ], e);
}(a.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],