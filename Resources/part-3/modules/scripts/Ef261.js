Ef261: [ function(t, e) {
"use strict";
cc._RF.push(e, "83844P0xj9AbbMI890MD4LP", "Ef261");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("./StatusEffectFactory"), s = t("../ConfigMgr"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.hitTrigEffects.push(this);
};
i.dispose = function() {
var t = this.target.hitTrigEffects.indexOf(this);
n.fastRemoveAt(t, this.target.hitTrigEffects);
};
i.trigger = function(t, e) {
var o = s.getItem(e, "skill"), i = !1;
switch (this.dataM[0]) {
case 1:
o.Type > 3 && (i = !0);
break;

case 2:
o.Type1 < 3 && (i = !0);
break;

case 3:
o.Type >= 3 && (i = !0);
}
if (!this.target.defaultTarget && i) for (var n = 0; n < this.dataN.length; n++) {
var r = a.createStatusEffect(this.dataN[n], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(r);
}
};
return e;
}(r);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],