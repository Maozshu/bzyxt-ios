Ef103: [ function(t, e) {
"use strict";
cc._RF.push(e, "c04cdw4LiNLWY+KJ95DFrvc", "Ef103");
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
var t = this.dataN, e = this.dataM, o = this.target.seDecDic;
if (this.target.hasEffectID(t[0])) {
var i = t[1];
o.hasOwnProperty(i) || (o[i] = []);
this.callback = function(t) {
t.mPlus = e[0];
t.mBonus = e[1];
};
o[i].push(this.callback);
}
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