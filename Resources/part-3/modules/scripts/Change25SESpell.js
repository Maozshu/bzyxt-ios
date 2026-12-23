Change25SESpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "60852Hs5c1I7L+ncdsPIPjt", "Change25SESpell");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../../ConfigMgr"), s = t("../dataskills/MpDataSkill"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function(t) {
if (s.mpContest(this.owner, t)) for (var e = t.statusEffects.begin(); e.data; ) {
var o = e.data;
o && 25 == a.getItem(o.id, "buff").Effect && (o.bonus.offset = -this.get("parameterN")[0]);
e.next();
}
}.bind(this);
t.beforeCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"../../utils/ArrayUtils": "ArrayUtils",
"../dataskills/MpDataSkill": "MpDataSkill",
"./Spell": "Spell"
} ],