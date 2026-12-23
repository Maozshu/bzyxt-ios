PoZhangShiDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "c4c1dBAJVdL8rqpCY34PI7R", "PoZhangShiDataSkill");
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
e.prototype.doDamageAndSE = function(e, o, i, n, r, a) {
void 0 === i && (i = 1);
void 0 === n && (n = !1);
void 0 === r && (r = null);
void 0 === a && (a = !1);
i = e.isBareFist() ? 3 : 1;
return t.prototype.doDamageAndSE.call(this, e, o, i, n, r, a);
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],