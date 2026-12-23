SEDecoratorSpellBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "6e2a3hcwI9OHJqmPydn9Kll", "SEDecoratorSpellBase");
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
i.applyEffectToOwner = function() {
for (var t = this.get("parameterN"), e = this.owner.seDecDic, o = 0; o < t.length; ++o) {
var i = t[o];
e.hasOwnProperty(i) || (e[i] = []);
e[i].push(this.decorator.bind(this));
}
};
i.disposeEffectForOwner = function() {
for (var t = this.get("parameterN"), e = this.owner.seDecDic, o = 0; o < t.length; ++o) {
var i = t[o], n = e[i];
if (n) {
var a = n.indexOf(this.decorator);
a >= 0 && r.fastRemoveAt(a, n);
n.length <= 0 && delete e[i];
}
}
};
i.decorator = function() {};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],