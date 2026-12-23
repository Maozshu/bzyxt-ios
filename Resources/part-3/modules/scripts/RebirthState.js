RebirthState: [ function(t, e) {
"use strict";
cc._RF.push(e, "1497f65UPFJsroVK25tWUaz", "RebirthState");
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
var e;
(e = t.call(this) || this)._revived = !1;
return e;
}
var i = e.prototype;
i.apply = function() {
this.target.revivors.push(this);
};
i.dispose = function() {
var t = this.target.revivors.indexOf(this);
n.fastRemoveAt(t, this.target.revivors);
};
i.revive = function() {
if (!this._revived) {
this._revived = !0;
var t = this.target.getStateByEffectType(238);
t && this.target.removeStatusEffect(t);
(t = this.target.getStateByEffectType(237)) && this.target.removeStatusEffect(t);
this.target.rebirth();
var e = Math.floor(this.target.mp.limit * this.dataN[0] * .01 + .5);
this.target.mp.remaining = e;
var o = Math.floor(this.target.hp.finalValue * this.dataN[0] * .01 + .5);
this.target.hp.limit < o && (this.target.hp.limit = o);
this.target.hp.remaining = o;
}
};
i.isRevived = function() {
return this._revived;
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],