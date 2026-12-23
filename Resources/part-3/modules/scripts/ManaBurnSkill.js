ManaBurnSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "ddc6bxeoWlP7IZ9G5aHQgml", "ManaBurnSkill");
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
var n = t("./Skill"), r = t("../battleinfo/RecordTypes"), a = t("../BattleInfoRecorder"), s = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).success = !1;
e.worse = !1;
return e;
}
var i = e.prototype;
i.reckoningSuccess = function(e) {
t.prototype.reckoningSuccess.call(this, e);
this.curHit.contestFailed = !this.success;
this.battleSys.dispatchRecord({
t: r.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, this.success, this.worse ]
});
};
i.reckoningFailed = function() {
var t = this._rival.sd.remaining, e = this.dSkill.doDamageAndSE(this._rival, this.feat, 1, this.useMp, this.dmgPostProcess.bind(this), !0);
this.curHit.dmg = e.dmg;
var o = this._rival.sd.remaining;
if (t > 0) {
this.curHit.dmg = e.dmg - (t - o);
this.curHit.sdState = !0;
}
this.curHit.contestFailed = !this.success;
this.curHit.endStatus = a.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
this.battleSys.dispatchRecord({
t: r.RECKONING_RESULT,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, this.success, this.worse ]
});
};
i.dmgPostProcess = function(t, e) {
this.success = this.dSkill.contest(e, this.feat);
if (!this.success) {
if (this._performer.degreeLv < e.degreeLv && this.battleSys.getRand() < .5) {
this.worse = !0;
return 0;
}
t *= .5;
}
this.worse = !1;
var o = t;
this._performer.degreeLv <= e.degreeLv && (o /= 1 + e.getCurAutoValue());
o = o < 500 ? 500 : o;
o = Math.min(e.mp.remaining, o);
2393 == this._skillID ? o = e.mp.remaining : 2367 == this._skillID && (o = .3 * e.mp.remaining);
e.consumeMp(o);
this._performer.recoverMp(o);
return t;
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleInfoRecorder": "BattleInfoRecorder",
"../battleinfo/RecordTypes": "RecordTypes",
"./Skill": "Skill"
} ],