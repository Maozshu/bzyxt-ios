Spell76: [ function(t, e) {
"use strict";
cc._RF.push(e, "d6acc/LgJZOgrMXOOY+HsBj", "Spell76");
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
switch (e[0]) {
case 1:
t.maxNumOverlap = e[1];
t.maxNumOverlapTemp = e[1];
t.isOverlap = !0;
}
}
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],