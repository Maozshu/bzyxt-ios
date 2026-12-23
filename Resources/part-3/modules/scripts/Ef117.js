Ef117: [ function(t, e) {
"use strict";
cc._RF.push(e, "08130GF5XNH95iPnKrOvSb0", "Ef117");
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
this.interval = this.dataM[0] + 1;
this.triggeredRound = -this.interval;
this.dataNoffset = 0;
this.target.onTransferTriggers.push(this);
};
i.dispose = function() {
var t = this.target.onTransferTriggers.indexOf(this);
n.fastRemoveAt(t, this.target.onTransferTriggers);
this.target.transferActionState = !1;
};
i.updateRounds = function() {
++this.round;
};
i.trigger = function() {
if (100 * this.target.battleSystem.getRand() <= this.dataN[0] + this.dataNoffset && this.round - this.triggeredRound >= this.interval) {
this.target.transferActionState = !0;
this.triggeredRound = this.round;
}
};
return e;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./TrigState": "TrigState"
} ],