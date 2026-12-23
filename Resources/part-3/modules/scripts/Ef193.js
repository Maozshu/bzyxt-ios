Ef193: [ function(t, e) {
"use strict";
cc._RF.push(e, "88bf70ATO1BQZAk/oCCPHqr", "Ef193");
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
i.apply = function() {
var t = this.target.getSkill(this.dataN[0]);
if (t) {
this.specialCast = t.get("SpecialCast");
t.specialCast = this.dataM;
}
};
i.dispose = function() {
var t = this.target.getSkill(this.dataN[0]);
t && (t.specialCast = null);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],