Ef179: [ function(t, e) {
"use strict";
cc._RF.push(e, "ef1a2HhHJJPuJUu0oPuycoD", "Ef179");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.defaultTarget || this.target.atkerHitEfOnVictim.push(this);
};
i.dispose = function() {
if (!this.target.defaultTarget) {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
n.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
}
};
i.trigger = function(t, e) {
if (this.dataN.indexOf(e) >= 0 && !t.emotionLocked && this.isType() && !t._unarmedWeapon) {
t.attackSkillEquipped == e ? t.emotion.remaining += this.dataM[0] * this.dataM[1] / 100 : t.emotion.remaining += this.dataM[0];
t.eventBus.dispatch("emotionChanged");
}
};
i.isType = function() {
return 1 == this.dataN.length || 1 == this.dataN[1] && 0 == this.target.useEmotion || 2 == this.dataN[1] && 1 == this.target.useEmotion;
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],