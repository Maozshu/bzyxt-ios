FinalBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "2be571RfmFDGIo6Nv/ytnNH", "FinalBonus");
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
function e(e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = 0);
return t.call(this, e, o) || this;
}
return e;
}(t("./BaseAttribute"));
e.exports = n;
cc._RF.pop();
}, {
"./BaseAttribute": "BaseAttribute"
} ],