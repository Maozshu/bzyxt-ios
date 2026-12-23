YYJDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "63d1amvWBlG9aXTAcFT52qH", "YYJDataSkill");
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
var n = t("./DataSkill"), r = t("./MpDataSkill"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.selectFeatAlgorithm = function(t) {
return r.mpContest(this.owner, t) ? this.getFeat(this.get("ID1")) : this.getFeat(this.get("ID2"));
};
i.selectFeatAlgorithmTest = function(t) {
return this.selectFeatAlgorithm(t);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill",
"./MpDataSkill": "MpDataSkill"
} ],