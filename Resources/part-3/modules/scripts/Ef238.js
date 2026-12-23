Ef238: [ function(t, e) {
"use strict";
cc._RF.push(e, "4180117Hd9BypIQ0uSXhRvv", "Ef238");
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
var t = this.target.getStateByEffectType(239);
this.n = 0;
t && (this.n = t.dataN[0] * t.numOverlap);
this.target.mp.remaining = this.target.mp.limit * (this.dataN[0] - this.n) * .01;
this.target.state238Data = this.dataM;
};
i.dispose = function() {
this.target.state238Data = [];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],