Spell88: [ function(t, e) {
"use strict";
cc._RF.push(e, "ab30dUg6lNC4LCGjbL9rx0v", "Spell88");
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
var n = t("../../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this.get("parameterM"), o = this.get("parameterN"), i = this.get("skill");
this.callback = function(t, n, r) {
if (this.owner.defaultTarget) {
var a = r.feat.getTargetTotal(), s = this.owner.battleSystem;
if (i.indexOf(n) >= 0 && 1 == a) {
for (var l = s.defendingGroup.getAllPlayers(), c = [], p = 0; p < l.length; ++p) l[p].battleID != t.battleID && c.push(l[p]);
c.sort(function() {
return Math.random() - .5;
});
c.length >= o[0] && (c = c.slice(0, o[0]));
for (var h = 0; h < c.length; ++h) {
var u = c[h], f = this.owner.tempDmg * e[0] * .01;
console.log("=====Spell88===额外伤害======", f);
this.owner.dealDamage(f, u);
var d = {};
d[u.battleID] = [ [ u.hp.remaining, u.hp.limit, u.mp.remaining, u.sd.remaining ], 0 ];
r.skillInfo[5].push(d);
}
}
}
}.bind(this);
t.afterCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.afterCastOnTarget.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.afterCastOnTarget);
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],