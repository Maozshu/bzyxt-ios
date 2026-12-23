SEBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "c1627jKcANE/rZAyetvAaOV", "SEBase");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = t("../ConfigMgr"), s = function(e) {
n(o, e);
function o() {
var t;
(t = e.call(this) || this).pending = !1;
t.round = 0;
t._markfordeletion = !1;
t.pSkillID = 0;
t._id = 0;
t.permanent = !1;
t._numRounds = 0;
t.caster = null;
t.target = null;
t._dn = null;
t._dm = null;
t.sideEffects = [];
t._numOverlap = 1;
t.maxNumOverlap = Infinity;
t.maxNumOverlapTemp = 0;
t.countMode = 0;
t.nBonus = 0;
t.nPlus = 0;
t.mBonus = 0;
t.mPlus = 0;
t._cantBeDispersed = !1;
t._cantBeResist = !1;
t.overlapJudge = null;
t._unDebreak = !1;
t._lv = -1;
t.Type = 0;
t.fun = null;
t.TypeTag = 0;
t.Effect = 0;
t.parentId = 0;
t.isOverlap = !1;
t.TargetType = 0;
return t;
}
var r = o.prototype;
r.startEffect = function() {};
r.updateTurnStart = function() {
this.markfordeletion() || this.takeRoundsEffect();
};
r.takeRoundsEffect = function() {};
r.updateTurn = function() {
this.markfordeletion() || this.updateRounds();
};
r.oppTurnUpdate = function() {};
r.afterUpdateTurn = function() {};
r.afterPassiveUpdateTurn = function() {};
r.changAtkBonu = function() {};
r.updateRounds = function() {
if (!this.permanent) if (this.pending) this.pending = !1; else if (0 === this.countMode) {
++this.round;
(this.round < 0 || this.round >= this.numRounds) && this.setMarkForDeletion();
} else {
--this.numOverlap;
this.numOverlap <= 0 && this.setMarkForDeletion();
}
};
r.setMarkForDeletion = function(t) {
void 0 === t && (t = !0);
this._markfordeletion = t;
};
r.markfordeletion = function() {
return this._markfordeletion;
};
r.applyAllEffects = function() {
this.apply();
for (var e = a.getItem(this.id, "buff"), o = 0; o < e.withbuff.length; ++o) {
var i = e.withbuff[o], n = t("../statuseffects/StatusEffectFactory").createStatusEffect(i, this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(n) && this.sideEffects.push(n);
}
};
r.apply = function() {};
r.dispose = function() {};
r.disposeAllEffects = function() {
for (var t = 0; t < this.sideEffects.length; ++t) for (var e = this.sideEffects[t], o = this.target.statusEffects.begin(); o.data; ) {
var i = o.data;
if (i == e) {
this.target.removeStatusEffect(i);
break;
}
o.next();
}
this.dispose();
};
r.disposeSideEffects = function() {
for (var t = 0; t < this.sideEffects.length; ++t) {
var e = this.sideEffects[t], o = this.target.pendingStatusEffects.indexOf(e);
o >= 0 && this.target.pendingStatusEffects.splice(o, 1);
}
};
r.clearEffect = function() {};
r.getLv = function() {
if (-1 === this._lv) {
this._lv = 1;
if (0 != this.pSkillID) {
var t = this.caster.getSkill(this.pSkillID);
if (t) {
var e = t.mainSkillID, o = this.caster.getSkillLv(e);
o > 0 && (this._lv = o);
}
}
}
return this._lv;
};
i(o, [ {
key: "numOverlap",
get: function() {
return this.overlapJudge ? this.overlapJudge.numOverlap : this._numOverlap > this.maxNumOverlap ? this.maxNumOverlap : this._numOverlap;
},
set: function(t) {
t > this.maxNumOverlap && (t = this.maxNumOverlap);
this._numOverlap = t;
}
}, {
key: "isResist",
get: function() {
return !this._cantBeResist && a.getItem(this._id, "buff").IsResist;
}
}, {
key: "cantBeResist",
set: function(t) {
this._cantBeResist = t;
}
}, {
key: "dispersable",
get: function() {
return !this._cantBeDispersed && 1 !== a.getItem(this._id, "buff").IsDebreak;
}
}, {
key: "cantBeDispersed",
set: function(t) {
this._cantBeDispersed = t;
}
}, {
key: "unDebreak",
get: function() {
return !this._unDebreak && 1 !== a.getItem(this._id, "buff").IsDebreak;
},
set: function(t) {
this._unDebreak = t;
}
}, {
key: "numRounds",
get: function() {
var t = this.caster.getSkill(this.pSkillID);
return t ? t.seRoundBonus.finalValue + this._numRounds : this._numRounds;
},
set: function(t) {
this._numRounds = t;
this.permanent = t <= 0;
}
}, {
key: "isTemporary",
get: function() {
return !this.permanent;
}
}, {
key: "roundLeft",
get: function() {
return this.numRounds - this.round;
}
}, {
key: "id",
get: function() {
return this._id;
},
set: function(t) {
this._id = t;
var e = a.getItem(this._id, "buff");
this.numRounds = e.round;
0 === e.diejia ? this.maxNumOverlap = 1 : this.maxNumOverlap = e.diejia;
}
}, {
key: "dataN",
get: function() {
if (!this._dn) {
var t = a.getItem(this._id, "buff"), e = a.getLvDataAdj(this.getLv());
this._dn = 1 == t.SkillLevel ? [ Number(e[this._id]) ] : t.DataN;
}
if (0 !== this.nBonus || 0 !== this.nPlus) {
if (!this._modifiedDn) {
this._modifiedDn = [];
for (var o = 0; o < this._dn.length; ++o) this._modifiedDn.push(this._dn[o] * (1 + .01 * this.nBonus) + this.nPlus);
}
return this._modifiedDn;
}
this._modifiedDn && (this._modifiedDn = null);
return this._dn;
}
}, {
key: "dataM",
get: function() {
if (!this._dm) {
var t = a.getItem(this._id, "buff"), e = a.getLvDataAdj(this.getLv());
this._dm = 2 == t.SkillLevel ? [ Number(e[this._id]) ] : t.DataM;
}
if (0 !== this.mBonus || 0 !== this.mPlus) {
if (!this._modifiedDm) {
this._modifiedDm = [];
for (var o = 0; o < this._dm.length; ++o) this._modifiedDm.push(this._dm[o] * (1 + .01 * this.mBonus) + this.mPlus);
}
return this._modifiedDm;
}
this._modifiedDm && (this._modifiedDm = null);
return this._dm;
}
}, {
key: "target",
get: function() {
return this._target;
},
set: function(t) {
this._target = t;
}
} ]);
return o;
}(t("../datastructs/LLNode"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../datastructs/LLNode": "LLNode",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory"
} ],