LookCompRetaSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6c89eHBsTlERp1uhDoKLUlP", "LookCompRetaSkill");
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
e.prototype.reckoningFailed = function() {
this.dSkill.doDamageAndSE(this._performer, this.feat, 1, !1, null, !0);
};
return e;
}(t("./LookCompareSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./LookCompareSkill": "LookCompareSkill"
} ],