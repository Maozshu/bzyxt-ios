Ef186: [ function(t, e) {
"use strict";
cc._RF.push(e, "cd7a6TfciVKQIjjlAtofGnF", "Ef186");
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
var n = t("../ConfigMgr"), r = t("../battleinfo/RecordTypes"), a = t("../Flags"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
var t = this.dataN, e = this.dataM, o = t.length > 0 ? t[0] : 0, i = e.length > 0 ? e[0] : 0, n = Math.floor(this.target.hp.finalValue * o * .01 + i);
this.target.heal(n);
this.showDes();
};
i.showDes = function() {
if (a.recordEnabled && 0 != n.getItem(this._id, "buff").EffectDes) {
var t = this.target.battleSystem;
t.dispatchRecord && t.dispatchRecord({
t: r.TIMEEF_TRIG,
d: [ this.target.battleID, this._id ]
});
}
};
return e;
}(t("./SEBase"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./SEBase": "SEBase"
} ],