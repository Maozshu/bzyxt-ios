Spell33: [ function(t, e) {
"use strict";
cc._RF.push(e, "53d37sZkYhOy6g2EFBwTCK+", "Spell33");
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
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
for (var e = this.get("parameterN"), o = this.get("parameterM"), i = 0; i < e.length; ++i) {
var n = e[i];
t.skillSEChanceOffsetDic.hasOwnProperty(n) || (t.skillSEChanceOffsetDic[n] = 0);
t.skillSEChanceOffsetDic[n] += o[i];
}
};
i.disposeForSkill = function(t) {
for (var e = this.get("parameterN"), o = this.get("parameterM"), i = 0; i < e.length; ++i) {
var n = e[i];
t.skillSEChanceOffsetDic[n] -= o[i];
0 === t.skillSEChanceOffsetDic[n] && delete t.skillSEChanceOffsetDic[n];
}
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],