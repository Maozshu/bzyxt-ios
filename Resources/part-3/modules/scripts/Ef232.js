Ef232: [ function(t, e) {
"use strict";
cc._RF.push(e, "fcecbF+ZMtPl71gfcUDWOz+", "Ef232");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.dispose = function() {
if (0 == this.roundLeft) {
for (var e = 0; e < this.dataN.length; e++) {
var o = t("./StatusEffectFactory").createStatusEffect(this.dataN[e], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(o);
}
if (this.parentId) {
var i = this.target.hasEffectID(this.parentId);
i && (i.add = !0);
}
}
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],