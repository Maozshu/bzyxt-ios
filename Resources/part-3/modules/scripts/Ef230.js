Ef230: [ function(t, e) {
"use strict";
cc._RF.push(e, "11887sVM5hFXJwXto5AGrJ/", "Ef230");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("../attributesystem/FinalBonus"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
this.add = !1;
this.rival = null;
this.bonus = null;
};
i.trigger = function(t, e) {
var o = this.dataN, i = this.dataM.length > 0 ? this.dataM : [ 0, 0 ];
if (!(o.indexOf(e) < 0 || this.add)) {
this.add = !0;
var n = new a();
n.baseValue = -i[1];
n.baseMultiplier = .01 * -i[0];
t.defense.addFinalBonus(n);
this.bonus = n;
this.rival = t;
}
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
if (this.rival && this.bonus) {
this.rival.defense.removeFinalBonus(this.bonus);
this.bonus = null;
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/FinalBonus": "FinalBonus",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],