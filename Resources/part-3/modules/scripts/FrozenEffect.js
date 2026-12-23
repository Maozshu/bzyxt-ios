FrozenEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "39b1cpi09hJWoi6tAIupP4/", "FrozenEffect");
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
var a = t("./SEBase"), s = t("../ConfigMgr"), l = function(t) {
n(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var o = e.prototype;
o.apply = function() {
this.target.isFrozen++;
};
o.dispose = function() {
this.target.isFrozen--;
};
i(e, [ {
key: "numRounds",
get: function() {
var t = this._numRounds;
this._numRounds > 1 && 1 == this.caster.type && 1 == this.target.type && (t = this._numRounds - 1);
var e = this.getLv(), o = s.getConst("1") + s.getConst("47") * Math.pow(e, s.getConst("48")), i = (this.caster.exp - this.target.exp) / o;
i > 50 && (i = 50);
i < -50 && (i = -50);
i <= -50 ? t -= 2 : i > -50 && i <= -30 && (t -= 1);
t <= 0 && (t = 1);
return t;
},
set: function(t) {
this._numRounds = t;
this.permanent = t <= 0;
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],