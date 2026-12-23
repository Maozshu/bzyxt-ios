Ef110: [ function(t, e) {
"use strict";
cc._RF.push(e, "cad1dCsfclOra4KE5JB1AjT", "Ef110");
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
this.effectids = this.dataN;
this.effects = [];
for (var t = 0; t < this.effectids.length; ++t) {
var e = this.target.getStateByEffectID(this.effectids[t]);
if (e) {
e.isTemporary || this.effects.push(e);
this.target.removeStatusEffect(e);
2378 == e.id && e.fun && e.fun();
}
}
};
i.dispose = function() {
for (var t = 0; t < this.effects.length; ++t) {
var e = this.effects[t];
if (e) {
e.prev = null;
e.next = null;
e.setMarkForDeletion(!1);
this.target.addStatusAtOnce(e);
}
}
this.effects = [];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],