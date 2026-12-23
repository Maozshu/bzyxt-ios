Ef173: [ function(t, e) {
"use strict";
cc._RF.push(e, "85b47YILhpFf6Bb3k0180sy", "Ef173");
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
for (var t = 0; t < this.dataN.length; t++) if (this.target.hasEffectType(this.dataN[t])) {
if (!this.target.emotionLocked && !this.target._unarmedWeapon) {
this.target.emotion.remaining += this.dataM[0];
this.target.eventBus.dispatch("emotionChanged");
}
break;
}
};
return e;
}(t("./OverTimeEffect"));
e.exports = n;
cc._RF.pop();
}, {
"./OverTimeEffect": "OverTimeEffect"
} ],