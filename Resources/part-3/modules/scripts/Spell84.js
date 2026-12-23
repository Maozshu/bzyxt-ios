Spell84: [ function(t, e) {
"use strict";
cc._RF.push(e, "dd0aaLqZa1IZJGr5OM88f9w", "Spell84");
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
var n = t("../../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.applyToSkill = function(e) {
this.add = !1;
var o = this.get("parameterN"), i = this.get("parameterM"), n = this;
this.callback = function(r) {
if (!n.add && (0 == o[0] || n.owner.hasEffectID(o[0]))) {
n.add = !0;
for (var a = 0; a < i.length; a++) {
var s = t("../../statuseffects/StatusEffectFactory").createStatusEffect(i[a], r, n.owner, e.id);
n.owner.addStatusAtOnce(s);
n.owner.eventBus.dispatch("statusEffectAdded", s);
}
}
};
e.beforeCastOnTarget.push(this.callback);
this.callback1 = function() {
n.add = !1;
};
e.endCastOnTarget.push(this.callback1);
};
r.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.beforeCastOnTarget);
(e = t.endCastOnTarget.indexOf(this.callback1)) >= 0 && n.fastRemoveAt(e, t.endCastOnTarget);
};
return i;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],