PerishSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "fd55dT4drhE24wrSJ3E2zrP", "PerishSkill");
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
var n = t("./Skill"), r = t("../ConfigMgr"), a = t("../battleinfo/RecordTypes"), s = t("../Flags"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.reckoningSuccess = function() {
for (var t = 0, e = r.getItem(1066, "buff").DataN, o = 0; o < e.length; ++o) {
var i = this._rival.getStateByEffectID(e[o]);
if (i) {
t += i.drain();
this._rival.removeStatusEffect(i);
}
}
this.curHit.dmg = t;
s.recordEnabled && (t > 0 ? this.battleSys.dispatchRecord({
t: a.PERISH,
d: [ this._rival.battleID ]
}) : this.battleSys.dispatchRecord({
t: a.NPOISONED,
d: [ this._performer.battleID, this._rival.battleID ]
}));
};
i.testParry = function() {
return !1;
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./Skill": "Skill"
} ],