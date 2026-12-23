TowerMPBattleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f0993wxzqpGwJ7F1sYxRkVJ", "TowerMPBattleUI");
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
o.TowerMPBattleUI = void 0;
var a = t("./SPMPBattleUI"), s = t("../../gameconfigs/CFMgr"), l = t("../../utils/EvName"), c = t("../../models/TowerModel"), p = t("../../mgrs/BattleMgr"), h = t("../../models/ItemQuickUseModel"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.mediator.addDisabledBtn(5);
this.node.on(l.EvName.BUY_REVIVE_RESULT, function(t) {
if (1 === t) {
e.myActor.updateStatus(e.myActor.hpMax, e.myActor.hpMax, e.myActor.mpMax, e.myActor.hpMax);
e.myActor.updateLiveStatus();
}
});
};
e.prototype.allItemPlayComplete = function() {
t.prototype.allItemPlayComplete.call(this);
this.isBubblePlot ? this.state.gameOver || this.isPause || this.myActor.dead() && this.node.emit(l.EvName.BUY_REVIVE) : this.state.gameOver || this.myActor.dead() && this.node.emit(l.EvName.BUY_REVIVE);
};
e.prototype.createItemList = function() {
var e = t.prototype.createItemList.call(this), o = c.TowerModel.getTowerUseItems();
for (var i in o) {
var n = Number(i), r = s.getItem(i, "item");
2 != r.Effect && 3 != r.Effect && 6 != r.Effect && 25 != r.Effect && 23 != r.Effect && 24 != r.Effect && 33 != r.Effect || (0 == r.combat_type || r.combat_type == p.BattleMgr.mode + 1) && o[i].numbers > 0 && e.push(this.createListItem(n, o[i].numbers));
}
return e;
};
e.prototype.getQuickItemList = function() {
var e = t.prototype.getQuickItemList.call(this), o = c.TowerModel.getTowerUseItems(), i = h.ItemQuickUseModel.getCurQuickUseItems(), n = [];
for (var r in o) {
var a = Number(r);
if (this.isItemAvailable(a)) {
var l = s.getItem(r, "item");
2 != l.Effect && 3 != l.Effect && 6 != l.Effect && 25 != l.Effect && 23 != l.Effect && 24 != l.Effect && 33 != l.Effect || (0 == l.combat_type || l.combat_type == p.BattleMgr.mode + 1) && o[r].numbers > 0 && i.indexOf(parseInt(r)) >= 0 && n.push(this.createListItem(a, o[r].numbers));
}
}
return e.concat(n);
};
return r([ u ], e);
}(a.SPMPBattleUI);
o.TowerMPBattleUI = f;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BattleMgr": "BattleMgr",
"../../models/ItemQuickUseModel": "ItemQuickUseModel",
"../../models/TowerModel": "TowerModel",
"../../utils/EvName": "EvName",
"./SPMPBattleUI": "SPMPBattleUI"
} ],