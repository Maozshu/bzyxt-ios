Baoyulihua: [ function(t, e) {
"use strict";
cc._RF.push(e, "6c987mDuL1MoIlqaJt9f8xi", "Baoyulihua");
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
var n = t("../battleinfo/RecordTypes"), r = t("../Flags"), a = function(t) {
o(e, t);
function e() {
return t.call(this, 13) || this;
}
e.prototype.showResult = function(t, e, o) {
if (r.recordEnabled) {
t > 0 && o && this.battleSys.dispatchRecord({
t: n.RETALIATE,
d: [ this._performer.battleID, this._rival.battleID ]
});
if (t > 0) this.battleSys.dispatchRecord({
t: n.BYLH,
d: [ this._rival.battleID, t ]
}); else {
var i = this._rival.getSkill(this._rival.qingongSkillID).selectFeat();
this.battleSys.dispatchRecord({
t: n.DODGE,
d: [ this._rival.battleID, i.id, i.sn ]
});
}
}
};
return e;
}(t("./ComboSkill"));
e.exports = a;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./ComboSkill": "ComboSkill"
} ],