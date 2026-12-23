UltComplication: [ function(t, e) {
"use strict";
cc._RF.push(e, "e8c4cywgmhAcpQjjxlhqJBL", "UltComplication");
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
var t = {
target: this.target,
caster: this.caster,
pSkillID: this.pSkillID,
statuses: this.dataN
};
this.target.ultAttComplications[this.id] = t;
};
i.dispose = function() {
delete this.target.ultAttComplications[this.id];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],