Spell94: [ function(t, e) {
"use strict";
cc._RF.push(e, "938848lvKRD/qbnHrE0y+i1", "Spell94");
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
this.callback = function(t) {
var e = this.get("parameterN");
this.owner.spll94state = !1;
for (var o = 0; o < e.length; o++) {
var i = t.getStateByEffectID(e[o]);
if (i) {
i.round = 0;
this.owner.spll94state = !0;
}
}
}.bind(this);
t.onSkillHits.push(this.callback);
};
i.disposeForSkill = function(t) {
this.owner.spll94state = !1;
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.onSkillHits);
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],