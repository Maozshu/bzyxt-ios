Ef252: [ function(t, e) {
"use strict";
cc._RF.push(e, "f61feK11BhLeYSANGvSGHZL", "Ef252");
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
this.efIds = {};
};
i.takeRoundsEffect = function() {
if (this.target.defaultTarget) for (var t = this.caster.statusEffects.begin(); t.data; ) {
var e = t.data;
if (e.Effect == this.dataN[0] && !this.efIds.hasOwnProperty(e.id)) {
e.numRounds > 1 && e.numRounds--;
this.efIds[e.id] = 1;
}
t.next();
}
};
i.afterUpdateTurn = function() {
for (var t in this.efIds) this.target.hasEffectID(t) || delete this.efIds[t];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],