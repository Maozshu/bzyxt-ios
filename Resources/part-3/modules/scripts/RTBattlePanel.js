RTBattlePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f86d2BJR1Eu5ADUSpbWcKZ", "RTBattlePanel");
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
o.RTBattlePanel = void 0;
var a = t("./BtScPanelBase"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../gameconfigs/LangMgr"), c = t("../BattlePanelMediator"), p = t("../../../utils/EvName"), h = t("../../../utils/BtActionType"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cd = 15;
e.timeallowed = 0;
e.cdTxt = null;
e.mediator = null;
e.myTurn = !1;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = this.getComponent(c.BattlePanelMediator);
this.mediator = o;
this.mediator.escBtnLabel && (this.mediator.escBtnLabel.string = l.getText(4760));
this.mediator.hideBtn(6);
this.cdTxt = o.cdTxt;
this.timeallowed = s.getConstByID("243");
this.node.on(p.EvName.END_PLAY_BATTLE, function() {
e.myTurn = e.bs.entityA.inTurn;
e.countDown();
}, this);
if (this.bs.entityB.auto) {
o.addDisableBtn(3);
o.addDisableBtn(4);
}
};
e.prototype.update = function(t) {
if (this.cd > 0) {
this.cd -= t;
if (this.cd <= 0) {
this.cd = 0;
this.myTurn && this.onActionBtnClick("1");
}
this.cdTxt.string = Math.floor(this.cd).toString();
}
};
e.prototype.dispatchAction = function(e) {
t.prototype.dispatchAction.call(this, e);
this.mediator.enableBtns(!1);
this.cd < 5 && this.timeallowed > 0 && (this.timeallowed -= 5 - this.cd);
this.cd = 0;
};
e.prototype.timeOutCall = function() {
if (this.bs.entityA.inTurn) {
this.cd < 5 && this.timeallowed > 0 && (this.timeallowed -= 5 - this.cd);
this.cd = 0;
}
};
e.prototype.countDown = function() {
this.cd = !this.bs.entityA.inTurn || this.timeallowed > 0 ? 15 : 5;
};
e.prototype.performEscOrConcede = function(t) {
this.dispatchAction({
t: h.BtActionType.CONCEDE,
id: t
});
};
return r([ u ], e);
}(a.BtScPanelBase);
o.RTBattlePanel = f;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/BtActionType": "BtActionType",
"../../../utils/EvName": "EvName",
"../BattlePanelMediator": "BattlePanelMediator",
"./BtScPanelBase": "BtScPanelBase"
} ],