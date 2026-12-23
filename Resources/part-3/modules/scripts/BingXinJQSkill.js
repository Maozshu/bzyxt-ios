BingXinJQSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "2a93bvEf85Jj62Au2p62JeO", "BingXinJQSkill");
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
var n = t("./Skill"), r = t("../ConfigMgr"), a = t("../statuseffects/StatusEffectFactory"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.beforeCalculateAtk = function() {
t.prototype.beforeCalculateAtk.call(this);
var e = r.getItem(1374, "buff"), o = this._performer.getStateByEffectID(1374);
o && this._performer.removeStatusEffect(o);
var i = a.createStatusEffect(1374, this._performer, this._performer, o.pSkillID), n = this._performer.getStateByEffectType(276);
n ? i.numOverlap += n.dataN[0] : i.numOverlap = o.numOverlap * Math.floor(4 * this.battleSys.getRand() + 1) + 2;
i.numOverlap > e.diejia && (i.numOverlap = e.diejia);
this._performer.addStatusEffect(i);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./Skill": "Skill"
} ],