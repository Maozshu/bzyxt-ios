NerfImmunityEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "e944abszVtD2avr+WEmF1i2", "NerfImmunityEf");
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
++this.target.nerfImmune;
for (var t = this.target.statusEffects.begin(); t.data; ) {
var e = t.data;
if (e.isTemporary && e.caster != e.target) {
var o = r.getItem(e.id, "buff");
0 != o.Name && "" != o.Name && 1 == o.Type && this.target.removeStatusEffect(e);
}
t.next();
}
};
i.dispose = function() {
--this.target.nerfImmune;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],