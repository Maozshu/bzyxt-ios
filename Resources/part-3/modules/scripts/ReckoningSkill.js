ReckoningSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6c111fJ2RZDbbsQBsu0PGvf", "ReckoningSkill");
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
var n = t("../battleinfo/RecordTypes"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.reckoningSuccess = function(e) {
t.prototype.reckoningSuccess.call(this, e);
this.battleSys.dispatchRecord({
t: n.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, !0 ]
});
};
i.reckoningFailed = function() {
this.battleSys.dispatchRecord({
t: n.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, !1 ]
});
};
return e;
}(t("./Skill"));
e.exports = r;
cc._RF.pop();
}, {
"../battleinfo/RecordTypes": "RecordTypes",
"./Skill": "Skill"
} ],