Ef112: [ function(t, e) {
"use strict";
cc._RF.push(e, "bdefdDD3ZNEOrM64SAH7tf3", "Ef112");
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
this.takeEffect();
};
i.takeRoundsEffect = function() {
this.round + 1 < this.numRounds && this.takeEffect();
};
i.takeEffect = function() {
this.target.recoverMp(Math.floor(this.target.mp.finalValue * (this.dataN.length > 0 ? this.dataN[0] : 0) * .01 + (this.dataM.length > 0 ? this.dataM[0] : 0)));
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],