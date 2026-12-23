BonusPassiveSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "a7227opKzpF+Ii4nkz1Fk1L", "BonusPassiveSkill");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = t("../ConfigMgr"), r = t("../statuseffects/StatusEffectFactory"), a = function(t) {
o(e, t);
function e(e) {
var o;
(o = t.call(this, e) || this).statusEffects = [];
return o;
}
var i = e.prototype;
i.attach = function(e) {
t.prototype.attach.call(this, e);
for (var o = n.getItem(this.id, "skill").ID1, i = n.getItem(o, "feat"), a = 1; a <= 5; ++a) {
var s = "Buff" + a + "ID";
if (i && i.hasOwnProperty(s) && i[s].length > 0) for (var l = 0; l < i[s].length; ++l) {
var c = i[s][l];
if ((p = this.owner.hasEffectID(1335)) && p.id == c) return;
}
}
for (a = 1; a <= 5; ++a) {
s = "Buff" + a + "ID";
if (i && i.hasOwnProperty(s) && i[s].length > 0) for (l = 0; l < i[s].length; ++l) {
c = i[s][l];
var p = r.createStatusEffect(c, e, e, this.id);
e.addStatusAtOnce(p);
this.statusEffects.push(p.id);
}
}
};
i.detach = function() {
for (var e = 0; e < this.statusEffects.length; ++e) {
var o = this.owner.hasEffectID(this.statusEffects[e]);
o && 1335 != o.id && this.owner.removeStatusEffect(o);
}
this.statusEffects = [];
t.prototype.detach.call(this);
};
return e;
}(t("../skillsystem/dataskills/DataSkill"));
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../skillsystem/dataskills/DataSkill": "DataSkill",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory"
} ],