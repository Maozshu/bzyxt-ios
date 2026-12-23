SkHpr1182: [ function(t, e) {
"use strict";
cc._RF.push(e, "c405a0DG35Pd5WhKavv7uER", "SkHpr1182");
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
e.prototype.isAvailable = function() {
var e = t.prototype.isAvailable.call(this);
return this.entity.baMenSorted ? e && this.entity.hasEffectID(1015) && this.entity.getSkillCDLeft(1181) > 0 : e && this.entity.hasEffectID(1015);
};
return e;
}(t("./SkillHelper"));
e.exports = n;
cc._RF.pop();
}, {
"./SkillHelper": "SkillHelper"
} ],