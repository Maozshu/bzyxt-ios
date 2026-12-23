AncientAtkPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "df9fdYov+VFL7XvZ3EjBh5y", "AncientAtkPlayer");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AncientAtkPlayer = void 0;
var r = t("../../../../core/events/MessageCenter"), a = t("../../../../utils/EvName"), s = t("./AncientPlayerBase"), l = t("../../../../gameconfigs/CFMgr"), c = t("./actions/ParryAction"), p = t("./actions/DodgeAction"), h = t("./actions/SpecialAtkAction"), u = t("./actions/NormalAtkAction"), f = t("./actions/SHTYAction"), d = t("../AncientActor"), g = t("./actions/DugujiujianAction"), m = t("./actions/ResolveAction"), y = t("./actions/TransferAction"), v = t("./actions/DodgeAtkAction"), _ = t("./actions/PartnerPlayerAction"), S = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.playContent = function() {
var t = this;
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, this.action.btInfo.startStatus);
var e = this.action.btInfo.hits[0], o = this.action.skid, i = this.action.btInfo.featID;
Promise.resolve();
return (this._atker.entityPartner && this._atker.entityPartner.partnerSkillId == o ? new _.PartnerPlayerAction(this._atker.entityPartner.node, this._attacker, o, i, this._battlePanel).play() : e ? this.createSkillPromise(e, o, i) : new u.NormalAtkAction(this._attacker, this._defender, o, i, e).play()).then(function() {
t.resetPlayers();
});
};
e.prototype.playNext = function(t, e, o, i, n) {
var r = this;
if (e > o - 1) return Promise.resolve();
var a = null, s = t[e];
e++;
var f = l.getSkActInfo(i);
if (s.parry || s.contestFailed) a = new c.ParryAction(this._attacker, this._defender, i, n).play(); else if (s.dodged) a = new p.DodgeAction(this._attacker, this._defender, i, n).play().then(function() {
return s.dodgedSkillId ? new v.DodgeAtkAction(r._defender, r._attacker, s.dodgedSkillId, 100 * s.dodgedSkillId + 1, s, !0).play() : Promise.resolve();
}); else {
if (s.specialparry && s.ca) return new u.NormalAtkAction(this._defender, this._attacker, s.ca.skillID, s.ca.featID, s.ca).play().then(function() {
return r.playNext(t, e, o, i, n);
});
if (s.resolved) return new m.ResolveAction(this._attacker, this._defender, i, n).play().then(function() {
return r.playNext(t, e, o, i, n);
});
if (s.transfer) return new y.TransferAction(this._attacker, this._defender, i, n).play().then(function() {
return r.playNext(t, e, o, i, n);
});
a = f && f.s && f.h ? new h.SpecialAtkAction(this._attacker, this._defender, i, n, s).play() : new u.NormalAtkAction(this._attacker, this._defender, i, n, s).play();
}
return s.ca ? a.then(function() {
var a = l.getSkActInfo(s.ca.skillID);
(a.s && a.h || a.m) && r.resetPlayers();
return new u.NormalAtkAction(r._defender, r._attacker, s.ca.skillID, s.ca.featID, s.ca).play().then(function() {
return r.playNext(t, e, o, i, n);
});
}) : a.then(function() {
return r.playNext(t, e, o, i, n);
});
};
e.prototype.createSkillPromise = function(t, e, o) {
var i = this, n = Promise.resolve();
switch (e) {
case 1146:
case 1147:
case 1148:
case 1748:
if (t.specialparry && t.ca) n = new u.NormalAtkAction(this._defender, this._attacker, t.ca.skillID, t.ca.featID, t.ca).play(); else {
var r = new g.DugujiujianAction(this._attacker, this._defender, e, o, t);
this.action.lastSkillID && (r.lastSkillID = this.action.lastSkillID);
this.action.lastFeatID && (r.lastFeatID = this.action.lastFeatID);
n = r.play().then(function() {
return t.dodgedSkillId ? new v.DodgeAtkAction(i._defender, i._attacker, t.dodgedSkillId, 100 * t.dodgedSkillId + 1, t).play() : Promise.resolve();
});
}
break;

case 1041:
case 1272:
case 1410:
n = t.specialparry && t.ca ? new u.NormalAtkAction(this._defender, this._attacker, t.ca.skillID, t.ca.featID, t.ca).play() : new f.SHTYAction(this._attacker, this._defender, e, o, this.action.btInfo.hits).play().then(function() {
return t.dodgedSkillId ? new v.DodgeAtkAction(i._defender, i._attacker, t.dodgedSkillId, 100 * t.dodgedSkillId + 1, t).play() : Promise.resolve();
});
break;

default:
n = n.then(function() {
var t = i.action.btInfo.hits, n = t.length;
return i.playNext(t, 0, n, e, o);
});
}
return n;
};
e.prototype.resetPlayers = function() {
this._attacker.getComponent(d.AncientActor).idle();
this._defender.getComponent(d.AncientActor).idle();
if (this._attacker.x < this._defender.x) {
this._attacker.x = -149;
this._defender.x = 149;
} else {
this._attacker.x = 149;
this._defender.x = -149;
}
};
return e;
}(s.AncientPlayerBase);
o.AncientAtkPlayer = S;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../utils/EvName": "EvName",
"../AncientActor": "AncientActor",
"./AncientPlayerBase": "AncientPlayerBase",
"./actions/DodgeAction": "DodgeAction",
"./actions/DodgeAtkAction": "DodgeAtkAction",
"./actions/DugujiujianAction": "DugujiujianAction",
"./actions/NormalAtkAction": "NormalAtkAction",
"./actions/ParryAction": "ParryAction",
"./actions/PartnerPlayerAction": "PartnerPlayerAction",
"./actions/ResolveAction": "ResolveAction",
"./actions/SHTYAction": "SHTYAction",
"./actions/SpecialAtkAction": "SpecialAtkAction",
"./actions/TransferAction": "TransferAction"
} ],