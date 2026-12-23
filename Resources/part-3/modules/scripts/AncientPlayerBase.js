AncientPlayerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "15e50MIhMdH6brdHHVInPxi", "AncientPlayerBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AncientPlayerBase = void 0;
var i = t("../../../../core/events/MessageCenter"), n = t("../../../../models/vos/RoleBaseInfo"), r = t("../../../../utils/EvName"), a = t("../AncientActor"), s = t("../../../../gameconfigs/CFMgr"), l = function() {
function t(t, e, o, i) {
void 0 === i && (i = null);
this._attacker = null;
this._defender = null;
this._atker = null;
this._dfder = null;
this.action = null;
this._battlePanel = null;
this._attacker = t;
this._defender = e;
this._atker = this._attacker.getComponent(a.AncientActor);
this._dfder = this._defender.getComponent(a.AncientActor);
this.action = o;
this._battlePanel = i;
}
t.prototype.play = function() {
var t = this;
return this.playContent().then(function() {
return null != t._battlePanel && t._battlePanel.isBubblePlot ? t.playDOT().then(function() {
return 0 == t._dfder.hp ? t._battlePanel.doHitPromise() : t._atker.id != n.RoleBaseInfo.roleID.toString() ? t._battlePanel.doHitPromise() : void 0;
}) : t.playDOT();
});
};
t.prototype.playContent = function() {
return Promise.resolve();
};
t.prototype.playDOT = function() {
var t = Promise.resolve(), e = this._attacker.getComponent(a.AncientActor), o = this._defender.getComponent(a.AncientActor), n = this.action.dotInfos;
if (n) for (var l = 0; l < n.length; l++) {
var c = n[l];
c.bID == this._atker.id ? this._atker.floatDmg(c.dmg) : this._dfder.floatDmg(c.dmg);
}
var p = this.action.fStartStatus, h = this.action.fStatus;
if (p && h) {
var u = p.playerInfos, f = h.playerInfos;
if (u && f) {
var d = e.id === h.aID.toString() ? f[0] : f[3], g = e.id === h.aID.toString() ? f[6] : f[7], m = e.id === p.aID.toString() ? u[8] : u[9], y = o.id === h.aID.toString() ? h.aSpell67Dmg : h.bspell67Dmg, v = e.entity.zhuixingState, _ = e.sd - m;
y > 0 && o.floatDmg(-y);
(this._battlePanel.is238Buff1 || this._battlePanel.is238Buff2) && e.mp > g && e.floatDmg(g - e.mp);
if (e.hp > d && !v) {
var S = "";
this.action.dotInfo && (S = s.getItem(this.action.dotInfo.stID).settleAct);
t = e.dotHit(S);
if (e.sd > 0) if (_ >= 0) {
e.floatSdDmg();
e.hp - d > 0 && e.floatDmg(d - e.hp);
} else {
e.floatSdDmg();
e.floatDmg(d - e.hp);
} else e.floatDmg(d - e.hp);
} else if (v) {
t = e.zhuixingHit();
if (e.sd > 0) if (_ >= 0) {
e.floatSdDmg();
e.hp - d > 0 && e.floatDmg(d - e.hp);
} else {
e.floatSdDmg();
e.floatDmg(d - e.hp);
} else e.floatDmg(d - e.hp);
}
}
i.MessageCenter.dispatch(r.EvName.BATTLE_UPDATE_STATUS, h);
}
return t.then(function() {
if (e.aniCallBack) {
e.aniCallBack();
e.aniCallBack = null;
return e.atk(2421, 242101);
}
if (o.aniCallBack) {
o.aniCallBack();
o.aniCallBack = null;
return o.atk(2421, 242101);
}
});
};
return t;
}();
o.AncientPlayerBase = l;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../../utils/EvName": "EvName",
"../AncientActor": "AncientActor"
} ],