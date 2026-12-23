XuehualiuchuSSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6d23douTmxFBJ6qeW7TrckI", "XuehualiuchuSSkill");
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
return t.call(this, 6) || this;
}
var i = e.prototype;
i.performSkill = function() {
1483 == this._skillID && (this._numCombos = this.feat.get("AttNum"));
t.prototype.performSkill.call(this);
};
i.showResult = function(t, e, o) {
if (r.recordEnabled) {
t > 0 && o && this.battleSys.dispatchRecord({
t: n.RETALIATE,
d: [ this._performer.battleID, this._rival.battleID ]
});
this.battleSys.dispatchRecord({
t: n.XHLCS,
d: [ this._performer.battleID, this._rival.battleID, t ]
});
}
};
return e;
}(t("./XuehualiuchuBase"));
e.exports = a;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./XuehualiuchuBase": "XuehualiuchuBase"
} ],