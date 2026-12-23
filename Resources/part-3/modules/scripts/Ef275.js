Ef275: [ function(t, e) {
"use strict";
cc._RF.push(e, "84fb2iZ/EZDgptQl4Kgo/n2", "Ef275");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeAtkEfs);
};
i.trigger = function(t, e) {
var o = this.dataN, i = this.dataM;
if (o.indexOf(e) >= 0) {
var n = this.target.hasEffectID(i[0]);
if (n) {
var r = t.getStateByEffectType(117);
r && (r.dataNoffset -= n.numOverlap * i[1]);
}
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],