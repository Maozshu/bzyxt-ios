Kanglongyouhui: [ function(t, e) {
"use strict";
cc._RF.push(e, "d1d74dOG/5CDby611GrKiEg", "Kanglongyouhui");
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
return t.call(this, 18) || this;
}
e.prototype.showResult = function(t, e, o) {
if (r.recordEnabled) if (t <= 0) {
var i = this._rival.getSkill(this._rival.qingongSkillID).availableFeatIDs[0];
this.battleSys.dispatchRecord({
t: n.DODGE,
d: [ this._rival.battleID, i, 1 ]
});
} else {
o && this.battleSys.dispatchRecord({
t: n.RETALIATE,
d: [ this._performer.battleID, this._rival.battleID ]
});
this.battleSys.dispatchRecord({
t: n.KLYH,
d: [ this._performer.battleID, this._rival.battleID, t ]
});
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