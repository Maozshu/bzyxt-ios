UltPlayerCtrler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "062ad/R/WFNU7QtKIIa31UL", "UltPlayerCtrler");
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
o.UltPlayerCtrler = void 0;
var r = t("../../../core/events/MessageCenter"), a = t("../../../utils/EvName"), s = t("./actionplayers/AttackPlayer"), l = t("./actionplayers/DodgePlayer"), c = t("./actionplayers/NParryPlayer"), p = t("./PlayerCtrlerBase"), h = t("./actionplayers/SanHTYPlayer"), u = t("./actionplayers/DugujiujianPlayer"), f = t("./actionplayers/ResolvePlayer"), d = t("./actionplayers/TransferPlayer"), g = t("./actionplayers/DodgeAtkPlayer"), m = t("./actionplayers/PartnerPlayer"), y = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.playContent = function() {
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, this.action.btInfo.startStatus);
var t = this.action.btInfo.hits, e = this.action.skid, o = this.action.btInfo.featID;
return this.sc1.entityPartner && this.sc1.entityPartner.partnerSkillId == e ? new m.PartnerPlayer(this.sc1.entityPartner.node, this.attacker, e, o, this._battlePanel).play() : !t || t.length <= 0 ? this.sc1.atk(e, o) : this.createSkillPromise(t, e, o);
};
e.prototype.createSkillPromise = function(t, e, o) {
var i = this;
switch (e) {
case 1146:
case 1147:
case 1148:
case 1748:
if (t[0].specialparry && t[0].ca) {
this.sc2.showCASign();
return new s.AttackPlayer(this.defender, this.attacker, t[0].ca.skillID, t[0].ca.featID, t[0].ca).play();
}
var n = new u.DugujiujianPlayer(this.attacker, this.defender, e, o, t[0]);
this.action.lastSkillID && (n.lastSkillID = this.action.lastSkillID);
this.action.lastFeatID && (n.lastFeatID = this.action.lastFeatID);
return n.play().then(function() {
return t[0].dodgedSkillId ? new g.DodgeAtkPlayer(i.defender, i.attacker, t[0].dodgedSkillId, 100 * t[0].dodgedSkillId + 1, t[0]).play() : Promise.resolve();
});

case 1041:
case 1272:
case 1410:
if (t[0].specialparry && t[0].ca) {
this.sc2.showCASign();
return new s.AttackPlayer(this.defender, this.attacker, t[0].ca.skillID, t[0].ca.featID, t[0].ca).play();
}
return new h.SanHTYPlayer(this.attacker, this.defender, e, o, t).play().then(function() {
return t[0].dodgedSkillId ? new g.DodgeAtkPlayer(i.defender, i.attacker, t[0].dodgedSkillId, 100 * t[0].dodgedSkillId + 1, t[0]).play() : Promise.resolve();
});

default:
return this.createPromise(t[0], e, o);
}
};
e.prototype.createPromise = function(t, e, o) {
var i = this, n = this;
if (t.dodged) return new l.DodgePlayer(this.attacker, this.defender, e, o).play().then(function() {
return t.dodgedSkillId ? new g.DodgeAtkPlayer(i.defender, i.attacker, t.dodgedSkillId, 100 * t.dodgedSkillId + 1, t, !0).play() : Promise.resolve();
});
if (t.contestFailed || t.parry && !t.ca) return new c.NParryPlayer(this.attacker, this.defender, e, o).play();
if (t.parry && t.ca) return new c.NParryPlayer(this.attacker, this.defender, e, o).play().then(function() {
i.sc2.showCASign();
return new s.AttackPlayer(n.defender, n.attacker, t.ca.skillID, t.ca.featID, t.ca).play();
});
if (t.specialparry && t.ca) {
this.sc2.showCASign();
return new s.AttackPlayer(n.defender, n.attacker, t.ca.skillID, t.ca.featID, t.ca).play();
}
return !t.parry && t.ca ? (t.resolved ? new f.ResolvePlayer(n.attacker, n.defender, e, o).play() : t.transfer ? new d.TransferPlayer(n.attacker, n.defender, e, o).play() : new s.AttackPlayer(n.attacker, n.defender, e, o, t).play()).then(function() {
i.sc2.showCASign();
return new s.AttackPlayer(n.defender, n.attacker, t.ca.skillID, t.ca.featID, t.ca).play();
}) : t.resolved ? new f.ResolvePlayer(n.attacker, n.defender, e, o).play() : t.transfer ? new d.TransferPlayer(n.attacker, n.defender, e, o).play() : new s.AttackPlayer(n.attacker, n.defender, e, o, t).play();
};
return e;
}(p.PlayerCtrlerBase);
o.UltPlayerCtrler = y;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../utils/EvName": "EvName",
"./PlayerCtrlerBase": "PlayerCtrlerBase",
"./actionplayers/AttackPlayer": "AttackPlayer",
"./actionplayers/DodgeAtkPlayer": "DodgeAtkPlayer",
"./actionplayers/DodgePlayer": "DodgePlayer",
"./actionplayers/DugujiujianPlayer": "DugujiujianPlayer",
"./actionplayers/NParryPlayer": "NParryPlayer",
"./actionplayers/PartnerPlayer": "PartnerPlayer",
"./actionplayers/ResolvePlayer": "ResolvePlayer",
"./actionplayers/SanHTYPlayer": "SanHTYPlayer",
"./actionplayers/TransferPlayer": "TransferPlayer"
} ],