LangjiTYDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "d6cdb2h5TRAfKXriH1d0sEe", "LangjiTYDataSkill");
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
function e(e, o, i) {
var n;
void 0 === o && (o = 1);
void 0 === i && (i = 0);
(n = t.call(this, e, o, i) || this).extra = 0;
return n;
}
e.prototype.defaultContest = function(t) {
return this.owner.shenfa.finalValue + this.extra >= t.shenfa.finalValue;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],