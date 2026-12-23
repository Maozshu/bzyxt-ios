Ef156: [ function(t, e) {
"use strict";
cc._RF.push(e, "da2b6/c9L1ANLgDWPyd/TBd", "Ef156");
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
var n = t("../BattleUtils"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.shieldCh = this.dataN[0];
this.target.beforeAtkEfs.push(this);
};
i.trigger = function(t, e) {
this._dn = null;
this._dm = null;
var o = this.target.getSkillLv(n.getUltSkillBaseID(e)), i = this.target.getSkillLv(this.target.neigongSkillID);
this._lv = o > i ? o : i;
this.target.shieldCh = this.dataN[0];
};
i.dispose = function() {
this.target.shieldCh = 0;
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
};
return e;
}(t("./SEBase"));
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],