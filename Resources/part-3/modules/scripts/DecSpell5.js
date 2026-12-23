DecSpell5: [ function(t, e) {
"use strict";
cc._RF.push(e, "3d7ccjVUsJBhp8P0A1bdh6X", "DecSpell5");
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
if (this.get("parameterN").indexOf(t.id) >= 0) {
var e = this.get("parameterM");
t.mPlus = e[0];
t.mBonus = e[1];
}
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],