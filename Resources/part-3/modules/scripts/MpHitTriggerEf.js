MpHitTriggerEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "3e2ddWPuAxFmbOd96hGPmNy", "MpHitTriggerEf");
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
this.target.mpHitTrigEffects.push(this);
};
i.dispose = function() {
var t = this.target.mpHitTrigEffects.indexOf(this);
n.fastRemoveAt(t, this.target.mpHitTrigEffects);
};
return e;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./TrigState": "TrigState"
} ],