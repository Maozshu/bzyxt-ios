Ef242: [ function(t, e) {
"use strict";
cc._RF.push(e, "dfb986J88JDl7WinNvW7k9x", "Ef242");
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
var n = t("../BattleUtils"), r = t("../utils/ArrayUtils"), a = t("./SEBase"), s = t("./StatusEffectFactory"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeOperateEfs.push(this);
};
i.trigger = function() {
for (var t = this.dataN, e = this.dataM, o = !1, i = this.target.statusEffects.begin(); i.data; ) {
for (var n = i.data, r = 0; r < n.TypeTag.length; r++) if (t.indexOf(n.TypeTag[r]) >= 0 && n.TypeTag[r] > 0) {
this.target.removeStatusEffect(n);
o = !0;
break;
}
i.next();
}
if (o && e.length > 1) for (var a = 0; a < e.length; a += 2) {
var l = s.createStatusEffect(e[a], this.target, this.target, 0);
l.numOverlap = e[a + 1];
this.target.addStatusAtOnce(l);
}
};
i.checkSeBase = function(t) {
if (this.caster == this.target) for (var e = [ 2535 ], o = 0; o < e.length; o++) {
var i = this.target.hasEffectID(e[o]);
if (i) {
var r = i.dataN, a = i.dataM;
if (r.indexOf(t) >= 0) for (var s = 0; s < a.length; s++) {
var l = n.triggerStateAtOnce(a[s], this.caster, this.target, this.pSkillID, !0);
this.target.eventBus.dispatch("statusEffectAdded", l);
}
}
}
};
i.dispose = function() {
var t = this.target.beforeOperateEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeOperateEfs);
};
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],