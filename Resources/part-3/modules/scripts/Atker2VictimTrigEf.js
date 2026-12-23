Atker2VictimTrigEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "ee600mn2QNPh52eaRPa+2JO", "Atker2VictimTrigEf");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.atkerHitEfOnVictim.push(this);
};
i.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
n.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
return e;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./TrigState": "TrigState"
} ],