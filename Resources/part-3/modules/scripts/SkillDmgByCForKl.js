SkillDmgByCForKl: [ function(t, e) {
"use strict";
cc._RF.push(e, "9b461GZQxNE9oQpUPqmQ6u0", "SkillDmgByCForKl");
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
function e() {
return t.apply(this, arguments) || this;
}
i(e, [ {
key: "numRounds",
get: function() {
return this._numRounds;
},
set: function(t) {
this.permanent = t <= 0;
var e = t - this.target.battleSystem.turn;
if (e <= 0) {
this.setMarkForDeletion();
e = 0;
}
this._numRounds = e;
}
} ]);
return e;
}(t("./SkillDmgByC"));
e.exports = a;
cc._RF.pop();
}, {
"./SkillDmgByC": "SkillDmgByC"
} ],