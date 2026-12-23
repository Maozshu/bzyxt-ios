Ef277: [ function(t, e) {
"use strict";
cc._RF.push(e, "f74ceuTJNBDpL4Pk7peOEJk", "Ef277");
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
if (!this.target.hasEffectType(238)) {
this.target.recoverMp(Math.floor(this.target.mp.finalValue * (this.dataN.length > 0 ? this.dataN[0] : 0) * .01 + (this.dataM.length > 0 ? this.dataM[0] : 0)));
this.showDes();
}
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