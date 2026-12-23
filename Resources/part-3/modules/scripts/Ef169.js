Ef169: [ function(t, e) {
"use strict";
cc._RF.push(e, "57c3bwN6rFMnbMBIiISr63c", "Ef169");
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
this.listener = function() {
if (!this.isNeedAdd()) {
var t = this.target.getStateByEffectID(this._id);
t && this.target.removeStatusEffect(t);
}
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
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],