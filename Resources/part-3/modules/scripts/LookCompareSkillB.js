LookCompareSkillB: [ function(t, e) {
"use strict";
cc._RF.push(e, "c9133jnKu1G0rphwpVc6JUK", "LookCompareSkillB");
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
e.prototype.reckoningSuccess = function(e) {
var o = this._performer.sex != this._rival.sex;
this.feat = o ? this.dSkill.getFeat(this.dSkill.get("ID1")) : this.dSkill.getFeat(this.dSkill.get("ID2"));
t.prototype.reckoningSuccess.call(this, e);
};
return e;
}(t("./ReckoningSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./ReckoningSkill": "ReckoningSkill"
} ],