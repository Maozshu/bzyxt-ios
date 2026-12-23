Ef167: [ function(t, e) {
"use strict";
cc._RF.push(e, "0c331lQOTtKNKc8hZ9EiCvV", "Ef167");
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
this.target.afterAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.afterAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.afterAtkEfs);
};
i.trigger = function(t, e) {
if (this.dataN.indexOf(e) >= 0 && !this.target.emotionLocked && this.dataM.length > 0 && this.isType() && !this.target._unarmedWeapon) {
this.target.emotion.remaining += this.dataM[0];
this.target.eventBus.dispatch("emotionChanged");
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