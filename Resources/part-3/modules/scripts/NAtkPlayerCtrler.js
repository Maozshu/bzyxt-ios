NAtkPlayerCtrler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b73buSsxJJM5W6JuRg5+O9", "NAtkPlayerCtrler");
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
o.NAtkPlayerCtrler = void 0;
var r = t("../../../core/events/MessageCenter"), a = t("../../../utils/EvName"), s = t("./actionplayers/AttackPlayer"), l = t("./actionplayers/DodgePlayer"), c = t("./actionplayers/NParryPlayer"), p = t("./PlayerCtrlerBase"), h = t("./actionplayers/SpecialCAPlayer"), u = t("./actionplayers/SpecialParryPlayer"), f = t("../../../gameconfigs/CFMgr"), d = t("./actionplayers/ResolvePlayer"), g = t("./actionplayers/TransferPlayer"), m = t("./actionplayers/DodgeAtkPlayer"), y = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hit = null;
e.parryIndex = 0;
e.skillID = 0;
e.featID = 0;
return e;
}
e.prototype.playContent = function() {
var t = this;
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, this.action.btInfo.startStatus);
var e = this.action.skid;
this.skillID = e;
this.featID = this.action.btInfo.featID;
for (var o = f.getItem(e, "skill"), i = this.action.btInfo.hits, n = Promise.resolve(), p = function(r) {
n = n.then(function() {
t.hit = i[r];
var n = t;
if (t.hit.dodged) return new l.DodgePlayer(t.attacker, t.defender, e, t.featID).play().then(function() {
return t.hit.dodgedSkillId ? new m.DodgeAtkPlayer(t.defender, t.attacker, t.hit.dodgedSkillId, 100 * t.hit.dodgedSkillId + 1, t.hit, !0).play() : Promise.resolve();
});
var a = Promise.resolve();
t.sc2.frozen;
return t.hit.contestFailed || t.hit.parry && !t.hit.ca ? a.then(function() {
return o.Iscloseatk ? n.triggerSpecialParry() : new c.NParryPlayer(t.attacker, t.defender, t.skillID, t.featID).play();
}) : t.hit.parry && t.hit.ca ? a.then(function() {
t.sc2.showCASign();
var e = Math.random() > .5, o = n.sc1.getSpecialParryOrCAIndex(n.skillID, n.sc2.getAvailableSkill(), !1, e);
return new h.SpecialCAPlayer(n.attacker, n.defender, n.skillID, o, t.hit.ca, e).play();
}) : t.hit.specialparry && t.hit.ca ? a.then(function() {
t.sc2.showCASign();
return new s.AttackPlayer(n.defender, n.attacker, n.hit.ca.skillID, n.hit.ca.featID, n.hit.ca).play();
}) : !t.hit.parry && t.hit.ca ? a.then(function() {
return t.hit.resolved ? new d.ResolvePlayer(n.attacker, n.defender, n.skillID, n.featID).play() : t.hit.transfer ? new g.TransferPlayer(n.attacker, n.defender, n.skillID, n.featID).play() : new s.AttackPlayer(n.attacker, n.defender, n.skillID, n.featID, n.hit).play();
}).then(function() {
t.sc2.showCASign();
return new s.AttackPlayer(n.defender, n.attacker, n.hit.ca.skillID, n.hit.ca.featID, n.hit.ca).play();
}) : a.then(function() {
return t.hit.resolved ? new d.ResolvePlayer(n.attacker, n.defender, n.skillID, n.featID).play() : t.hit.transfer ? new g.TransferPlayer(n.attacker, n.defender, n.skillID, n.featID).play() : new s.AttackPlayer(n.attacker, n.defender, n.skillID, n.featID, n.hit).play();
});
});
}, u = 0; u < i.length; ++u) p(u);
return n;
};
e.prototype.createParryPromise = function() {
return f.getItem(this.skillID, "skill").Iscloseatk ? this.parryIndex++ % 2 == 0 ? new c.NParryPlayer(this.attacker, this.defender, this.skillID, this.featID).play() : this.triggerSpecialParry() : new c.NParryPlayer(this.attacker, this.defender, this.skillID, this.featID).play();
};
e.prototype.triggerSpecialParry = function() {
var t = Math.random() > .5, e = this.sc1.getSpecialParryOrCAIndex(this.skillID, this.sc2.getAvailableSkill(), !0, t);
return new u.SpecialParryPlayer(this.attacker, this.defender, this.skillID, e, t).play();
};
e.prototype.dispose = function() {};
return e;
}(p.PlayerCtrlerBase);
o.NAtkPlayerCtrler = y;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/EvName": "EvName",
"./PlayerCtrlerBase": "PlayerCtrlerBase",
"./actionplayers/AttackPlayer": "AttackPlayer",
"./actionplayers/DodgeAtkPlayer": "DodgeAtkPlayer",
"./actionplayers/DodgePlayer": "DodgePlayer",
"./actionplayers/NParryPlayer": "NParryPlayer",
"./actionplayers/ResolvePlayer": "ResolvePlayer",
"./actionplayers/SpecialCAPlayer": "SpecialCAPlayer",
"./actionplayers/SpecialParryPlayer": "SpecialParryPlayer",
"./actionplayers/TransferPlayer": "TransferPlayer"
} ],