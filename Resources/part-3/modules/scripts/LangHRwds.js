LangHRwds: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "653c6MzeztDQZblgdpXXJNz", "LangHRwds");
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
o.LangHRwds = void 0;
var a = t("../../../../core/events/MessageCenter"), s = t("../../../../models/TowerModel"), l = t("../../../../net/HttpConst"), c = t("../../../../utils/EvName"), p = t("../BattleResultMediator"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var t = this;
a.MessageCenter.on(l.HttpConst.SERVER_NPC_BATTLE_END, function(e, o) {
var i = {
rewards: {}
};
if (1 == o.eRet) {
if (1 == o.win) {
a.MessageCenter.dispatch(c.EvName.SHOW_ADVENTURE_NPC_EVENT, 0);
o.hasOwnProperty("awardObj") && (i.rewards = o.awardObj);
o.hasOwnProperty("awardObj") && o.awardObj.hasOwnProperty("5") && (s.TowerModel.towerItemData.hasOwnProperty("5") ? s.TowerModel.towerItemData[5] += o.awardObj[5] : s.TowerModel.towerItemData[5] = o.awardObj[5]);
if (o.hasOwnProperty("rewardArray")) {
for (var n in o.rewardArray) i.rewards[n] = o.rewardArray[n];
s.TowerModel.updateTowerItem(o.rewardArray);
}
o.hasOwnProperty("gemId") && (i.materias = o.gemId);
s.TowerModel.setKillMonsterState();
}
o.hasOwnProperty("muscle") && (s.TowerModel.curStrengthNum = o.muscle);
if (o.hasOwnProperty("batch_sweep_data")) {
s.TowerModel.setNewSweepData(o.batch_sweep_data);
a.MessageCenter.dispatch(c.EvName.CHEAK_SWEEP_EVENT_EVENT, s.TowerModel.getSweepRewardDatas());
}
}
t.getComponent(p.BattleResultMediator).setRewards(i);
a.MessageCenter.dispatch(c.EvName.UPDATE_TOWER_ITEM_EVENT);
}, this);
};
e.prototype.onDestroy = function() {
a.MessageCenter.removeAll(this);
};
return r([ h ], e);
}(cc.Component);
o.LangHRwds = u;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../models/TowerModel": "TowerModel",
"../../../../net/HttpConst": "HttpConst",
"../../../../utils/EvName": "EvName",
"../BattleResultMediator": "BattleResultMediator"
} ],