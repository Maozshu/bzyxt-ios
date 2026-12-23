BangDaYYDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "730ffWPe/RADJIknkGLPu0Y", "BangDaYYDataSkill");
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
e.prototype.getFDmgMult = function(e) {
var o = t.prototype.getFDmgMult.call(this, e);
e.getTotalLook() >= 2 && (o += .5);
return o;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],