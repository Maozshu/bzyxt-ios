HealOverTimeEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "420c9KCEKBGtZ6gxztPi8fS", "HealOverTimeEf");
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
e.prototype.takeEffect = function() {
var t = this.dataN, e = this.dataM, o = t.length > 0 ? t[0] : 0, i = e.length > 0 ? e[0] : 0, n = Math.floor(this.target.hp.finalValue * o * .01 + i);
this.target.hasEffectType(238) || this.target.heal(n);
};
return e;
}(t("./OverTimeEffect"));
e.exports = n;
cc._RF.pop();
}, {
"./OverTimeEffect": "OverTimeEffect"
} ],