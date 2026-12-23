YiXin2YongSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "321fetx0GBD3rqoGZkf5Vma", "YiXin2YongSkill");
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
e.prototype.performSkill = function() {
for (var e in this._performer.usID2CD) this._performer.usID2CD[e] -= 2;
t.prototype.performSkill.call(this);
};
return e;
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],