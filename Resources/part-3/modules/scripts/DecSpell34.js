DecSpell34: [ function(t, e) {
"use strict";
cc._RF.push(e, "a846eJRVcRJzqDcVk3Ubx0q", "DecSpell34");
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
this.get("parameterN").indexOf(t.id) >= 0 && (t.dmgMultiplier = .01 * this.get("parameterM")[0]);
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],