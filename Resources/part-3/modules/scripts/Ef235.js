Ef235: [ function(t, e) {
"use strict";
cc._RF.push(e, "3dfe5Wfl1tL1pxaTK1HPWxy", "Ef235");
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
e.prototype.apply = function() {
this.target.dmgHp234x[0] *= .01 * this.dataN[0];
this.target.dmgHp234x[1] = !0;
console.log("状态234 x累计伤害* 235 N  " + this.target.dmgHp234x[0]);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],