Spell20: [ function(t, e) {
"use strict";
cc._RF.push(e, "2d3adgcrUNCpou9iLm+L3jl", "Spell20");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../dataskills/MainSkill"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
if (t instanceof a) {
var e = this;
t.featMap.forEach(function(t) {
t.getCustomFormationType = function() {
return 2;
};
});
this.callback = function(t) {
100 * e.owner.battleSystem.getRand() < e.get("parameterN")[0] && (t.multiplier += .01 * e.get("parameterM")[0]);
};
t.dmgEnhancements.push(this.callback);
}
};
i.disposeForSkill = function(t) {
if (t instanceof a) {
t.featMap.forEach(function(t) {
t.getCustomFormationType = null;
});
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"../dataskills/MainSkill": "MainSkill",
"./Spell": "Spell"
} ],