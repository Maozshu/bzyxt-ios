PlayerCtrlerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "57f63+mu7pA3LEBOO7MjZbt", "PlayerCtrlerBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlayerCtrlerBase = void 0;
var i = t("../../../core/events/MessageCenter"), n = t("../../../utils/EvName"), r = t("../../../utils/SFightUtils"), a = t("../btcomps/BattleActor"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../models/vos/RoleBaseInfo"), c = function() {
function t(t, e, o, i) {
void 0 === i && (i = null);
this.attacker = null;
this.defender = null;
this.action = null;
this.sc1 = null;
this.sc2 = null;
this._battlePanel = null;
this.specialFlags = [ "aUnarmed", "bUnarmed", "aFrozen", "bFrozen" ];
this.attacker = t;
this.defender = e;
this.action = o;
this.sc1 = this.attacker.getComponent(a.BattleActor);
this.sc2 = this.defender.getComponent(a.BattleActor);
this._battlePanel = i;
}
t.prototype.play = function() {
var t = this;
r.SFightUtils.updateDir(this.attacker, this.defender);
var e = this;
return this.playContent().then(function() {
var o = {}, r = t.action.fStatus;
if (r) {
for (var a = 0; a < t.specialFlags.length; ++a) {
var s = t.specialFlags[a];
if (r.hasOwnProperty(s)) {
o[s] = r[s];
delete r[s];
}
}
i.MessageCenter.dispatch(n.EvName.BATTLE_UPDATE_STATUS, o);
}
return null != t._battlePanel && t._battlePanel.isBubblePlot ? t.playDOT().then(function() {
return 0 == e.sc2.hp ? t._battlePanel.doHitPromise() : t.sc1.id != l.RoleBaseInfo.roleID.toString() ? t._battlePanel.doHitPromise() : void 0;
}) : t.playDOT();
});
};
t.prototype.playContent = function() {
return Promise.resolve();
};
t.prototype.playDOT = function() {
var t = this, e = Promise.resolve(), o = this.action.fStartStatus, r = this.action.fStatus, a = this.action.dotInfos;
if (a) for (var l = 0; l < a.length; l++) {
var c = a[l];
c.bID == this.sc1.id ? this.sc1.floatDmg(c.dmg) : this.sc2.floatDmg(c.dmg);
}
if (o && r) {
var p = o.playerInfos, h = r.playerInfos;
if (p && h) {
var u = this.sc1.id === r.aID.toString() ? h[0] : h[3], f = this.sc1.id === r.aID.toString() ? h[6] : h[7], d = this.sc1.id === o.aID.toString() ? p[8] : p[9], g = this.sc2.id === r.aID.toString() ? r.aSpell67Dmg : r.bspell67Dmg, m = this.sc1.entity.zhuixingState, y = this.sc1.sd - d;
g > 0 && this.sc2.floatDmg(-g);
(this._battlePanel.is238Buff1 || this._battlePanel.is238Buff2) && this.sc1.mp > f && this.sc1.floatDmg(f - this.sc1.mp);
if (this.sc1.hp > u && !m) {
var v = "";
this.action.dotInfo && (v = s.getItem(this.action.dotInfo.stID, "buff").settleAct);
e = this.sc1.dotHit(v);
if (this.sc1.sd > 0) if (y >= 0) {
this.sc1.floatSdDmg();
this.sc1.hp - u > 0 && this.sc1.floatDmg(u - this.sc1.hp);
} else {
this.sc1.floatSdDmg();
this.sc1.floatDmg(u - this.sc1.hp);
} else this.sc1.floatDmg(u - this.sc1.hp);
} else if (m) {
e = this.sc1.zhuixingHit();
if (this.sc1.sd > 0) if (y >= 0) {
this.sc1.floatSdDmg();
this.sc1.hp - u > 0 && this.sc1.floatDmg(u - this.sc1.hp);
} else {
this.sc1.floatSdDmg();
this.sc1.floatDmg(u - this.sc1.hp);
} else this.sc1.floatDmg(u - this.sc1.hp);
}
}
i.MessageCenter.dispatch(n.EvName.BATTLE_UPDATE_STATUS, r);
}
return e.then(function() {
if (t.sc1.aniCallBack) {
t.sc1.aniCallBack();
t.sc1.aniCallBack = null;
return t.sc1.atk(2421, 242101);
}
if (t.sc2.aniCallBack) {
t.sc2.aniCallBack();
t.sc2.aniCallBack = null;
return t.sc2.atk(2421, 242101);
}
});
};
return t;
}();
o.PlayerCtrlerBase = c;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/EvName": "EvName",
"../../../utils/SFightUtils": "SFightUtils",
"../btcomps/BattleActor": "BattleActor"
} ],