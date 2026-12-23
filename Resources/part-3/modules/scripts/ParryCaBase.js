ParryCaBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4ad40SVcqpC7Lq16g7PPCoE", "ParryCaBase");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ParryCaBase = void 0;
var r = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, 0) || this;
a.index = 0;
a.isCommon = !0;
a.attacker = e;
a.defender = o;
a.index = n;
a.isCommon = r;
return a;
}
return e;
}(t("./SkillPlayerBase").SkillPlayerBase);
o.ParryCaBase = r;
cc._RF.pop();
}, {
"./SkillPlayerBase": "SkillPlayerBase"
} ],