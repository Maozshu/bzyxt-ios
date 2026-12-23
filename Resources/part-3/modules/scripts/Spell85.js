Spell85: [ function(t, e) {
"use strict";
cc._RF.push(e, "ee74dyOOnNEx7umj0WnCbJN", "Spell85");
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
var e;
(e = t.call(this) || this).ones = 1;
return e;
}
var i = e.prototype;
i.applyToOwner = function() {
if (this.ones) {
this.cfg.Trick_skill_id && this.owner.attachPassiveSkill(this.cfg.Trick_skill_id, this.parentSkill.id);
this.applyEffectToOwner();
this.ones = 0;
}
};
i.disposeForOwner = function() {};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],