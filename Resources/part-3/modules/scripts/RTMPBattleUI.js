RTMPBattleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "80f34F+eb1PYrssKx0h0MkN", "RTMPBattleUI");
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
o.RTMPBattleUI = void 0;
var a = t("../../models/CopyTeamModel"), s = t("./MPBattleUIBase"), l = t("../../gameconfigs/CFMgr"), c = t("../../core/events/CustomEvent"), p = t("../../utils/EvName"), h = t("./MovGrid"), u = t("../../models/CopyFightModel"), f = t("../../gameconfigs/LangMgr"), d = t("../../core/events/MessageCenter"), g = cc._decorator.ccclass, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._cd = 15;
e._maxCd = 15;
e._over = !1;
return e;
}
e.prototype.postPlayerProcess = function(t) {
t.actorName = a.CopyTeamModel.getMemberName(t.id);
t.showName();
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.mediator.statBtn.node.active = !0;
var o = l.getItem(this.state.mainNpc, "elite_npc"), i = l.getItem(this.state.mainNpc, "npc");
o.alone || this.mediator.addDisabledBtn(5);
this.node.on(p.EvName.GRID_SELECTED, function(t) {
e.touchLayer.active = !0;
e.gridLayer.active = !1;
var o = t.data;
o.valid && e.reqAction(10, 0, o.pos.x + "|" + o.pos.y);
}, this);
this.node.on(p.EvName.ON_STAT_BTN_CLICK, function() {
u.CopyFightModel.openBossHurtUI(f.getText(i.NpcName));
}, this);
d.MessageCenter.on(p.EvName.MP_ON_PLAYER_ACT, function(t, o) {
var i = o.RoleId, n = e.actorDic[i];
if (n) {
n.showReady(!0);
n === e.myActor && e.mediator.enableBtns(!1);
}
}, this);
};
e.prototype.update = function(e) {
if (this._cd > 0) {
this._cd -= e;
this._cd < 0 && (this._cd = 0);
this.mediator.countDownTxt.string = Math.floor(this._cd).toString();
}
t.prototype.update.call(this, e);
};
e.prototype.startPlay = function() {
this.mediator.countDownTxt.node.active = !1;
for (var e in this.actorDic) this.actorDic[e].showReady(!1);
t.prototype.startPlay.call(this);
};
e.prototype.setup = function(e, o, i) {
var n = 15, r = l.getItem(o, "fightarray");
r.time > 0 && (n = r.time);
this._cd = n;
this._maxCd = n;
return t.prototype.setup.call(this, e, o, i);
};
e.prototype.moveBtnClick = function() {
this.touchLayer.active = !1;
this.gridLayer.active = !0;
var t = this.gridLayer.getComponent(h.MovGrid);
null == t || t.setMyPosition(this.myActor.node.position.x, this.myActor.node.position.y);
};
e.prototype.allItemPlayComplete = function() {
if (!this._over) if (this.state.gameOver) {
var t = {};
for (var e in this.actorDic) {
var o = this.actorDic[e];
if (o.id.indexOf("npc") < 0) {
var i = {};
i.sex = o.sex;
i.dead = o.dead();
t[e] = i;
}
}
var n = 0, r = 0, a = 2 == this.state.winID ? 2 : 1;
for (var e in this.data[a]) {
var s = this.data[a][e];
for (var h in s) n += s[h][2];
}
var u = 2 == a ? 1 : 2;
for (var e in this.data[u]) {
s = this.data[u][e];
for (var h in s) this.state.stats && this.state.stats[h] && (r += this.state.stats[h].hero);
}
var f = r / n, d = {};
d.players = t;
d.win = 2 == this.state.winID;
d.npcID = this.state.mainNpc;
d.rounds = this.turn;
d.dmgPct = (100 * f).toFixed(2);
d.formationId = this.fightArrayID;
d.restrictedItems = {};
this.state.endInfo && this.state.endInfo.restrictedItems && (d.restrictedItems = this.state.endInfo.restrictedItems);
var g = l.getItem(d.npcID, "elite_npc");
d.isSingle = g.alone;
d.roll = g.roll;
var m = new c.CustomEvent(p.EvName.GAME_COMPLETE, !0);
m.data = d;
this.node.dispatchEvent(m);
this._over = !0;
} else {
this.reqAction(8, this.turn);
this._cd = this._maxCd;
this.mediator.countDownTxt.node.active = !0;
this.state.qte && this.node.emit(p.EvName.QTE_START);
}
};
return r([ g ], e);
}(s.MPBattleUIBase);
o.RTMPBattleUI = m;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/CopyTeamModel": "CopyTeamModel",
"../../utils/EvName": "EvName",
"./MPBattleUIBase": "MPBattleUIBase",
"./MovGrid": "MovGrid"
} ],