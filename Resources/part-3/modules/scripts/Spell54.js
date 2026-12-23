Spell54: [ function(t, e) {
"use strict";
cc._RF.push(e, "f1f5aU7Kz1DJ6+kkA/GGniv", "Spell54");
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
i.applyToSkill = function() {
var t = this.get("parameterN"), e = this.get("parameterM");
this.owner.probabilitys[t[0]] = [ 0, 0 ];
this.owner.pithyNotations[this.id] && (this.owner.probabilitys[t[0]] = [ 0, e[0] ]);
};
i.disposeForSkill = function() {
var t = this.get("parameterN");
this.owner.probabilitys.hasOwnProperty(t[0]) && delete this.owner.probabilitys[t[0]];
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],