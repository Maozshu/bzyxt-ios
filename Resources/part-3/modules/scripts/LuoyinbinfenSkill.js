LuoyinbinfenSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "16b86c4UbZAM4MOznRIqskS", "LuoyinbinfenSkill");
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
var n = t("./ReckoningSkill"), r = t("../battleinfo/RecordTypes"), a = t("../Flags"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.sendRecord = function(t) {
a.recordEnabled && (this._rival.isBareFist() ? this.battleSys.dispatchRecord({
t: r.LUOYINGBF,
d: [ this._performer.battleID, this._rival.battleID, t ]
}) : this.battleSys.dispatchRecord({
t: r.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, t ]
}));
};
i.reckoningSuccess = function(e) {
this.sendRecord(!0);
if (this._rival.isBareFist()) {
var o = this.dSkill.doDamage(this._rival, this.feat, 3, !1, this.dmgPostProcess.bind(this), !0);
this.curHit.dmg = o.dmg;
} else t.prototype.reckoningSuccess.call(this, e);
};
i.reckoningFailed = function() {
this.sendRecord(!1);
this.dSkill.triggerBuff(this.feat, this._performer, !0);
};
i.testParry = function() {
return !1;
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./ReckoningSkill": "ReckoningSkill"
} ],