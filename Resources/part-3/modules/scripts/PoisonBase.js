PoisonBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "57e19nSTD1JhJJYXfaZVEVY", "PoisonBase");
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
var n = t("./DotEfBase"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.drain = function() {
for (var e = t.prototype.drain.call(this), o = this.caster.statusEffects.begin(); o.data; ) {
var i = o.data;
22 == r.getItem(i.id, "buff").Effect && i.absorb(this._id, e);
o.next();
}
return e;
};
i.calculateDmg = function() {
return 0;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./DotEfBase": "DotEfBase"
} ],