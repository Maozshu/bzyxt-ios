Ef281: [ function(t, e) {
"use strict";
cc._RF.push(e, "a412eCeiudAvrQ0xXZFjbND", "Ef281");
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
this.target.ef281Data = [ this.dataN[0], this.dataM[0] ];
};
i.dispose = function() {
this.target.ef281Data = [];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],