Ef284: [ function(t, e) {
"use strict";
cc._RF.push(e, "597b1gui3lCWrvX+G2VRIUQ", "Ef284");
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
this.target.calculateAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.calculateAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.calculateAtkEfs);
};
i.trigger = function(t, e) {
if (this.numOverlap == this.dataN[0] && this.dataM.indexOf(Number(e)) >= 0) {
this.numOverlap = 0;
this.target.ef284States[e] = !0;
this.target.continuousAtkSkillId = e;
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],