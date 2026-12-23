Ef135: [ function(t, e) {
"use strict";
cc._RF.push(e, "0448btHQMhH0J4SQYGI1fDs", "Ef135");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.atkerHitEfOnVictim.push(this);
};
i.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
r.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
i.trigger = function(t) {
for (var e = this.dataN, o = 0; o < e.length; o++) t.dispersableBuffs[e[o]] = !0;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],