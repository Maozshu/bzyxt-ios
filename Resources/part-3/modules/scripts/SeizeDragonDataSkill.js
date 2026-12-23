SeizeDragonDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "8814dtAv9lOx6BQ0ZyNXqTT", "SeizeDragonDataSkill");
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
i.selectFeatAlgorithm = function(t) {
return t.isBareFist() ? this.getFeat(this.get("ID2")) : this.getFeat(this.get("ID1"));
};
i.selectFeatAlgorithmTest = function(t) {
return this.selectFeatAlgorithm(t);
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],