DecSpell40: [ function(t, e) {
"use strict";
cc._RF.push(e, "a20e3SKWk9Dh6yeXXFOG1R8", "DecSpell40");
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
var n = t("../../BattleUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.decorator = function(t) {
if (this.get("parameterN").indexOf(t.id) >= 0) for (var e = this.get("parameterM"), o = 0; o < e.length; ++o) if (0 !== e[o]) {
var i = n.triggerState(e[o], this.owner, t.target, this.parentSkill.id, !1);
i && (i.maxNumOverlap = t.maxNumOverlap);
}
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = r;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],