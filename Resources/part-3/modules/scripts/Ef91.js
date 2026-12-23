Ef91: [ function(t, e) {
"use strict";
cc._RF.push(e, "0180ct6TJ1Gyba0oh10nsUr", "Ef91");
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
var n = t("../ConfigMgr"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
for (var t = this.dataN[0], e = this.dataM, o = 0; o < e.length; ++o) {
var i = e[o];
this._target.immuneChByType[i] || (this._target.immuneChByType[i] = 0);
this._target.immuneChByType[i] += t;
}
var r = this.target.battleSystem;
if (r && 100 * r.getRand() < t) for (var a = this.target.statusEffects.begin(); a.data; ) {
if (a.data) {
var s = n.getItem(a.data.id, "buff");
e.indexOf(s.Effect) >= 0 && a.data.setMarkForDeletion();
}
a.next();
}
};
i.dispose = function() {
for (var t = this.dataM, e = this.dataN[0], o = 0; o < t.length; ++o) {
var i = t[o];
this._target.immuneChByType[i] -= e;
this._target.immuneChByType[i] <= 0 && delete this._target.immuneChByType[i];
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],