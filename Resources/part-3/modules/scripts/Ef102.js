Ef102: [ function(t, e) {
"use strict";
cc._RF.push(e, "6b87d99hF1H1bFiC6zI8Sb1", "Ef102");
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
var t = this, e = this.dataN, o = this.dataM, i = this.target.seDecDic, n = e[1];
i.hasOwnProperty(n) || (i[n] = []);
this.callback = function(i) {
if (t.target.hasEffectID(e[0])) {
i.nPlus = o[0];
i.nBonus = o[1];
}
};
i[n].push(this.callback);
};
i.dispose = function() {
var t = this.dataN, e = this.target.seDecDic, o = e[t[1]];
if (o) {
var i = o.indexOf(this.callback);
n.fastRemoveAt(i, o);
0 === o.length && delete e[t[1]];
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