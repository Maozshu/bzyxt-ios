AddDmgExtraSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "578b2brXMRMsZ26af+htIbP", "AddDmgExtraSpell");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM");
this.addons = [];
for (var i = 0; i < e.length; ++i) {
var n = [ e[i], o[i] ];
t.addDamagesExtra.push(n);
this.addons.push(n);
}
};
i.disposeForSkill = function(t) {
for (var e = 0; e < this.addons.length; ++e) {
var o = this.addons[e], i = t.addDamagesExtra.indexOf(o);
i >= 0 && r.fastRemoveAt(i, t.addDamagesExtra);
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],