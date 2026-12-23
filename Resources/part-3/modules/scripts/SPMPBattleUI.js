SPMPBattleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b80d1sxQrZB4L1k02/vSdPZ", "SPMPBattleUI");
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
o.SPMPBattleUI = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../core/events/CustomEvent"), c = t("../../models/UserModel"), p = t("../../utils/EvName"), h = t("./MPBattleUIBase"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mediator.btnArr[8].node.active = !1;
this.mediator.addDisabledBtn(8);
this.mediator.addDisabledBtn(5);
};
e.prototype.start = function() {
this.node.emit(p.EvName.START_BATTLE);
};
e.prototype.allItemPlayComplete = function() {
this.isBubblePlot ? this.state.gameOver && !this.isPause && this.processOver() : this.state.gameOver && this.processOver();
};
e.prototype.processOver = function() {
var t = c.UserModel.entity, e = this.myActor;
t.hp.limit = e.hpLmt;
t.hp.remaining = e.hp;
t.mp.remaining = e.mp;
var o = a.getItem(this.state.mainNpc, "npc"), i = 0, n = 0, r = 2 == this.state.winID ? 2 : 1;
for (var h in this.data[r]) {
var u = this.data[r][h];
for (var f in u) {
i += u[f][0];
(e = this.actorDic[f]) && (n += e.dmgReceived);
}
}
var d = n / i, g = [ 2 == this.state.winID, (100 * d).toFixed(2), this.turn, s.getText(o.NpcName) ], m = {
esc: 0 == this.state.winID,
data: g,
npcID: this.state.mainNpc
}, y = new l.CustomEvent(p.EvName.GAME_COMPLETE, !0);
y.data = m;
this.node.dispatchEvent(y);
};
return r([ u ], e);
}(h.MPBattleUIBase);
o.SPMPBattleUI = f;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/UserModel": "UserModel",
"../../utils/EvName": "EvName",
"./MPBattleUIBase": "MPBattleUIBase"
} ],