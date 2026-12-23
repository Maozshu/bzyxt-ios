XuehualiuchuSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "c2fe1EH42BIbb6zTXBlgFs0", "XuehualiuchuSkill");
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
return t.call(this, 5) || this;
}
e.prototype.showResult = function(t, e, o) {
if (r.recordEnabled) {
t > 0 && o && this.battleSys.dispatchRecord({
t: n.RETALIATE,
d: [ this._performer.battleID, this._rival.battleID ]
});
this.battleSys.dispatchRecord({
t: n.XHLC,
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