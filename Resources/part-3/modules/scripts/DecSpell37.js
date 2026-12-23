DecSpell37: [ function(t, e) {
"use strict";
cc._RF.push(e, "13fafJFFk9D/aP3lpAQ4vBL", "DecSpell37");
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
var e = this;
t.healFun = function(t) {
this.caster.hasEffectID(1024) && this.caster.heal(Math.floor(t * e.get("parameterM")[0] * .01));
}.bind(t);
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],