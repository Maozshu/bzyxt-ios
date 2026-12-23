Spell78: [ function(t, e) {
"use strict";
cc._RF.push(e, "9d5e8jvNyJAfp0IT+0Z9TPW", "Spell78");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this, o = this.get("parameterN"), i = this.get("parameterM"), n = !1;
this.callback = function(t) {
if (!n) for (var r = 0; r < o.length; r++) if (t.hasEffectID(o[r])) {
for (var a = 0; a < i.length; a++) e.func && e.func(i[a]);
n = !0;
break;
}
};
t.beforeCastOnTarget.push(this.callback);
this.callback1 = function() {
if (n) for (var t = 0; t < i.length; t++) if (e.group.has(i[t])) {
n = !1;
e.group.removeSpell(i[t]);
}
};
t.afterCastOnTarget.push(this.callback1);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
this.callback = null;
(e = t.afterCastOnTarget.indexOf(this.callback1)) >= 0 && r.fastRemoveAt(e, t.afterCastOnTarget);
this.callback1 = null;
this.func = null;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],