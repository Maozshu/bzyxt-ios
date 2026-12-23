Ef212: [ function(t, e) {
"use strict";
cc._RF.push(e, "0c14eUaYdxOp6xxVDEeCqP0", "Ef212");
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
this.target.effIds[this.id] || (this.target.effIds[this.id] = 0);
this.target.effIds[this.id]++;
};
i.dispose = function() {
this.target.effIds[this.id]--;
0 == this.target.effIds[this.id] && delete this.target.effIds[this.id];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],