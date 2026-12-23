SpecialParryPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42549aoYoxFHp8i+AY9nUt9", "SpecialParryPlayer");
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
o.SpecialParryPlayer = void 0;
var r = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.action = function() {
return Promise.all([ this.sc1.specialParryA(this.skillID, this.sc2.getAvailableSkill(), this.index, this.isCommon), this.sc2.specialParryB(this.skillID, this.index, this.isCommon) ]);
};
return e;
}(t("./ParryCaBase").ParryCaBase);
o.SpecialParryPlayer = r;
cc._RF.pop();
}, {
"./ParryCaBase": "ParryCaBase"
} ],