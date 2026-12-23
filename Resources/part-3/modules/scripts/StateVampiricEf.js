StateVampiricEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "814dfDj5+BCL5VwU/Jc4E84", "StateVampiricEf");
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
var e;
(e = t.call(this) || this).vampiricDOT = null;
return e;
}
var i = e.prototype;
i.apply = function() {
this.vampiricDOT = this.dataN;
};
i.dispose = function() {};
i.absorb = function(t, e) {
this.vampiricDOT.indexOf(t) >= 0 && this.target.heal(e * this.dataM[0] * .01);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],