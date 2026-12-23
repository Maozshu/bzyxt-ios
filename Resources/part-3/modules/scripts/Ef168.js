Ef168: [ function(t, e) {
"use strict";
cc._RF.push(e, "6c23ex/XiZBmbYCpAlLCdrC", "Ef168");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.listener = function() {
if (this.isNeedAdd()) for (var t = 0; t < this.dataM.length; t++) this.target.getStateByEffectID(this.dataM[t]) || r.triggerStateAtOnce(this.dataM[t], this.target, this.target, this.pSkillID, !0);
}.bind(this);
this.target.eventBus.addListener("emotionChanged", this.listener);
};
i.isNeedAdd = function() {
return this.target.emotion.remaining > this.dataN[0] && this.target.emotion.remaining <= this.dataN[1];
};
i.dispose = function() {
this.target.eventBus.removeListener(this.listener);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],