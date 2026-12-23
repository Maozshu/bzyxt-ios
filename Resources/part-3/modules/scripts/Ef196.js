Ef196: [ function(t, e) {
"use strict";
cc._RF.push(e, "b1ac23GLsBC64DDTxoATd9b", "Ef196");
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
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = this.target.hasEffectID(t[e]);
if (o) {
this.target.removeStatusEffect(o);
this.checkSeBase(t[e]);
}
}
};
i.checkSeBase = function(t) {
if (this.target.rival && this.caster == this.target) for (var e in this.target.rival.spell87Data) {
var o = this.target.rival.spell87Data[e];
o[0] == t && this.target.rival.updateCD(e, o[1]);
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],