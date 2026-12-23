AgeBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "14b03BJYbtHE6kabT7uElhv", "AgeBonus");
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
var a = t("./RawBonus"), s = t("../ConfigMgr"), l = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this)._gameTime = 0;
e.threshold16 = 3 * s.getConst(35);
return e;
}
i(e, [ {
key: "baseValue",
get: function() {
if (this._gameTime <= this.threshold16) return Math.floor(this._gameTime / s.getConst(35));
var t = (this._gameTime - this.threshold16) / s.getConst(55);
return Math.floor(3 + t);
}
}, {
key: "gameTime",
get: function() {
return this._gameTime;
},
set: function(t) {
isNaN(t) || null == t || (this._gameTime = t);
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./RawBonus": "RawBonus"
} ],