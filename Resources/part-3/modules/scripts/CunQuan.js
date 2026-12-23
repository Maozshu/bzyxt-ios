CunQuan: [ function(t, e) {
"use strict";
cc._RF.push(e, "a00ff/qmSFLw6Z/pYeIbLsi", "CunQuan");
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
return t.apply(this, arguments) || this;
}
e.prototype.reckoningSuccess = function(e) {
r.recordEnabled && this.battleSys.dispatchRecord({
t: n.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, !0 ]
});
t.prototype.reckoningSuccess.call(this, e);
};
return e;
}(t("./Skill"));
e.exports = a;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./Skill": "Skill"
} ],