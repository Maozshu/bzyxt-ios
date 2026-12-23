JYSHDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "8370bv+yZhIRapdxRKoYvJL", "JYSHDataSkill");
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
var n = t("./DataSkill"), r = t("./MpDataSkill"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.selectFeatAlgorithm = function(t) {
return r.mpContest(this.owner, t) ? this.getFeat(this.get("ID2")) : this.getFeat(this.get("ID1"));
};
i.doDamageAndSE = function(e, o, i, n, a, s, l) {
void 0 === i && (i = 1);
void 0 === n && (n = !1);
void 0 === a && (a = null);
void 0 === s && (s = !1);
void 0 === l && (l = null);
if (e && r.mpContest(this.owner, e)) {
var c = e.getStateByEffectID(1075);
if (c) {
c.drainCoe = 1.5;
c.drain();
e.removeStatusEffect(c);
}
}
return t.prototype.doDamageAndSE.call(this, e, o, i, n, a, s, l);
};
i.selectFeatAlgorithmTest = function(t) {
return this.selectFeatAlgorithm(t);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill",
"./MpDataSkill": "MpDataSkill"
} ],