AlwaysHitEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "139a8M4XUdH7Zen7oTJ/pd2", "AlwaysHitEf");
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
return t.call(this) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.alwaysHit++;
};
i.dispose = function() {
this.target.alwaysHit--;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],