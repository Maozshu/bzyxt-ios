Ef263: [ function(t, e) {
"use strict";
cc._RF.push(e, "6d3ffzzCwpKdoXKz7ceBUQF", "Ef263");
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
this.target.uniqueAtkFnDmgBonus += (this.dataN.length > 0 ? this.dataN[0] : 0) * this.numOverlap;
};
i.dispose = function() {
this.target.uniqueAtkFnDmgBonus -= (this.dataN.length > 0 ? this.dataN[0] : 0) * this.numOverlap;
this.target.uniqueAtkFnDmgBonus < 0 && (this.target.uniqueAtkFnDmgBonus = 0);
};
i.changAtkBonu = function() {
this.target.uniqueAtkFnDmgBonus -= this.dataN.length > 0 ? this.dataN[0] : 0;
this.target.uniqueAtkFnDmgBonus < 0 && (this.target.uniqueAtkFnDmgBonus = 0);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],