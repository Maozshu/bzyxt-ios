Ef233: [ function(t, e) {
"use strict";
cc._RF.push(e, "37e20G3nQxPc4RmM+4g11eI", "Ef233");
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
var i = e.prototype;
i.apply = function() {
this.target.isFirst = !0;
this.dataN.length > 0 && (this.target.specialShipoParentSkillId = this.target.attackSkillEquipped);
this.target.specialShipoSkillId = this.dataN.length > 0 ? this.dataN[0] : 0;
var t = this.dataM;
this.target.specialShipoCh = t[0] + this.target.emotion.remaining * t[1] * .01;
console.log("233状态类型特殊识破概率1:" + this.target.specialShipoCh + "   " + this.target.battleID);
};
i.dispose = function() {
this.target.specialShipoParentSkillId = 0;
this.target.specialShipoSkillId = 0;
this.target.specialShipoActionState = !1;
this.target.specialShipoCh = 0;
this.target.isFirst = !1;
};
i.afterUpdateTurn = function() {
if (this.target.specialShipoParentSkillId == this.target.attackSkillEquipped) {
this.target.specialShipoSkillId = this.dataN.length > 0 ? this.dataN[0] : 0;
var t = this.dataM;
this.target.specialShipoCh = t[0] + this.target.emotion.remaining * t[1] * .01;
console.log("233状态类型特殊识破概率2:" + this.target.specialShipoCh + "   " + this.target.battleID);
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],