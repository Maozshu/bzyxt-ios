Spell87: [ function(t, e) {
"use strict";
cc._RF.push(e, "814977pE71M45R5NO5u9uU4", "Spell87");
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
i.applyToSkill = function(t) {
var e = this.get("parameterM"), o = this.get("parameterN");
this.owner.spell87Data.hasOwnProperty(t.id) || (this.owner.spell87Data[t.id] = [ o[0], e[0] ]);
this.owner.spell87Data[t.id] = [ o[0], e[0] ];
};
i.disposeForSkill = function(t) {
this.owner.spell87Data.hasOwnProperty(t.id) && delete this.owner.spell87Data[t.id];
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],