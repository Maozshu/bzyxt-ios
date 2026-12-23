Ef194: [ function(t, e) {
"use strict";
cc._RF.push(e, "db47dVHlXhF5Jgt7h3mv/Cq", "Ef194");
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
var t = this, e = this.target.getSkill(this.dataN[0]);
e && e.featMap && e.featMap.forEach(function(e) {
e.special = t.dataM[0];
});
};
i.dispose = function() {
var t = this.target.getSkill(this.dataN[0]);
t && t.featMap && t.featMap.forEach(function(t) {
t.special = null;
});
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],