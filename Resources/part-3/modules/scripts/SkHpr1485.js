SkHpr1485: [ function(t, e) {
"use strict";
cc._RF.push(e, "31d69KL6ZlC+KxKO5YjWcBM", "SkHpr1485");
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
return t.prototype.isAvailable.call(this) && this.entity.hasEffectID(1374);
};
return e;
}(t("./SkillHelper"));
e.exports = n;
cc._RF.pop();
}, {
"./SkillHelper": "SkillHelper"
} ],