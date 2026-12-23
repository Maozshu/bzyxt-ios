MpRecoverOverTimeEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "7f57eXShnBAH7XbIDwe+DCC", "MpRecoverOverTimeEf");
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
this.target.hasEffectType(238) || this.target.recoverMp(Math.floor(this.target.mp.finalValue * (this.dataN.length > 0 ? this.dataN[0] : 0) * .01 + (this.dataM.length > 0 ? this.dataM[0] : 0)));
};
return e;
}(t("./OverTimeEffect"));
e.exports = n;
cc._RF.pop();
}, {
"./OverTimeEffect": "OverTimeEffect"
} ],