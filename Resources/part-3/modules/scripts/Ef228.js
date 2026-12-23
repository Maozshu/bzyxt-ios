Ef228: [ function(t, e) {
"use strict";
cc._RF.push(e, "25ed3tyUsZGVJnL3Yw41lP6", "Ef228");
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
i.updateTurn = function() {
t.prototype.updateTurn.call(this);
0 == this.target.mp.remaining && this.setMarkForDeletion();
};
i.apply = function() {
this.target.consumeMpSate++;
this.target.consumeMpSateRatio = .01 * this.dataN[0];
};
i.dispose = function() {
this.target.consumeMpSate--;
this.target.consumeMpSateRatio = 0;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],