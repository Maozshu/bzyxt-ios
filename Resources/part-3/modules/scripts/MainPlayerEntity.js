MainPlayerEntity: [ function(t, e) {
"use strict";
cc._RF.push(e, "49ce3X719FFkZ/m//QNWIMU", "MainPlayerEntity");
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
var n = t("./ConfigMgr"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.ultAttack = function(e) {
var o = !0;
if (!this.isCopiedSkill(e)) {
var i = n.getItem(e, "skill_condition");
if (i && i.usecondition.length > 0) {
i.usecondition[0];
this.getSkillLv(i.usecondition[1]) < i.usecondition[2] && (o = !1);
}
}
o ? t.prototype.ultAttack.call(this, e) : n.getItem(i.usecondition[1], "skill");
};
return e;
}(t("./PlayerBattleEntity"));
e.exports = r;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./PlayerBattleEntity": "PlayerBattleEntity"
} ],