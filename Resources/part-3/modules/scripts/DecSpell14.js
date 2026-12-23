DecSpell14: [ function(t, e) {
"use strict";
cc._RF.push(e, "67404N5Z/VNjL3I5P3tQ1ZP", "DecSpell14");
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
e.prototype.decorator = function(t) {
var e = this.get("parameterM");
t.pSkillID === e[0] && (t.numOverlap = e[1]);
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],