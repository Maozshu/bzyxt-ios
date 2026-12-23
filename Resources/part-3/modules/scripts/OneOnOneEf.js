OneOnOneEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "6932aIw7IFOf4hdPTO2xXTH", "OneOnOneEf");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.mode = 1;
var t = this.target.defaultTarget;
this.target.oneOnOneTarget = t;
var e = t.attackSkillEquipped, o = r.getItem(e, "skill");
this.lastAtkSkill = this.target.attackSkillEquipped;
this.target.attackSkillEquipped = this.target.getSkillBySkType(o.Type);
this.target.updateUltimateSkills();
};
i.dispose = function() {
this.target.mode = 0;
this.target.oneOnOneTarget = null;
this.target.attackSkillEquipped = this.lastAtkSkill;
this.target.updateUltimateSkills();
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],