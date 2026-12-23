Ef286: [ function(t, e) {
"use strict";
cc._RF.push(e, "faf43EaTsVDbYXW1sG8xOEo", "Ef286");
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
for (var t = 0; t < this.dataN.length; t++) {
this.target.ef286Data[this.dataN[t]] = this.dataM[t];
var e = this.target.getSkill(this.dataN[t]);
this.target.setSkill(this.dataM[t], 1);
this.target.getSkill(this.dataM[t]).mainSkillID = e.mainSkillID;
this.target.gemSkill.push(this.dataM[t]);
}
};
i.dispose = function() {
for (var t = 0; t < this.dataN.length; t++) {
delete this.target.ef286Data[this.dataN[t]];
var e = this.target.gemSkill.indexOf(this.dataM[t]);
e >= 0 && n.fastRemoveAt(e, this.target.gemSkill);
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