CaWOParryBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "07979UJXFBLQ5yla0S0ZkIs", "CaWOParryBonus");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = function(t) {
n(e, t);
function e(e, o) {
var i;
(i = t.call(this, e, o) || this).m = 0;
return i;
}
i(e, [ {
key: "baseValue",
get: function() {
return this._target.opponent && (this._target.opponent.hasEffectID(1023) || this._target.opponent.hasEffectID(1069) || this._target.opponent.hasEffectID(1358)) ? this._baseValue + this.extraBonus : this._baseValue;
},
set: function(t) {
this._baseValue = t;
}
}, {
key: "extraBonus",
get: function() {
return this.m;
},
set: function(t) {
this.m = t;
}
}, {
key: "target",
get: function() {
return this._target;
},
set: function(t) {
this._target = t;
}
} ]);
return e;
}(t("./FinalBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./FinalBonus": "FinalBonus"
} ],