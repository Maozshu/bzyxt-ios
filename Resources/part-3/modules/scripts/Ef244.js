Ef244: [ function(t, e) {
"use strict";
cc._RF.push(e, "1bafbOr04dGwZSuo5CWhMXs", "Ef244");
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
var t = this.dataN;
this.target.notmagicatkFinalDmgRdEf += t.length > 0 ? t[0] : 0;
};
i.dispose = function() {
var t = this.dataN;
this.target.notmagicatkFinalDmgRdEf -= t.length > 0 ? t[0] : 0;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],