Ef176: [ function(t, e) {
"use strict";
cc._RF.push(e, "91d60Czfl5JVK/scAWiI0Um", "Ef176");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeHitEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeHitEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeHitEfs);
this.target.specialTestParrySkillID = {};
};
i.trigger = function(t) {
var e = this.target.battleSystem, o = this.dataN[0];
if (t) {
delete this.target.specialTestParrySkillID[t.battleID];
if (!t.specialParry) {
this.target.shenfa.finalValue > t.shenfa.finalValue && (o += this.dataN[1]);
this.target.strength.finalValue > t.strength.finalValue && (o += this.dataN[2]);
console.log("176的最终概率:" + o);
100 * e.getRand() < o && (t.mblind || this.target.blind || (this.target.specialTestParrySkillID[t.battleID] = this.dataM[0]));
}
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],