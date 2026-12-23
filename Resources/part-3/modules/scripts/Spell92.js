Spell92: [ function(t, e) {
"use strict";
cc._RF.push(e, "e96d1pw0vtOE7Yky3/e0E4c", "Spell92");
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
i.applyEffectToOwner = function() {
this.owner.contestOffset += this.get("parameterN")[0];
};
i.disposeEffectForOwner = function() {
this.owner.contestOffset -= this.get("parameterN")[0];
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],