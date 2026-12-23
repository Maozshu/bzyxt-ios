Spell89: [ function(t, e) {
"use strict";
cc._RF.push(e, "b1981XWJ/ZLVZFYV6H3MEiM", "Spell89");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../dataskills/MpDataSkill"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.isTrigger = !1;
var e = this;
this.callback = function(o) {
e.trigger(o, t);
};
t.beforeCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
this.callback = null;
};
i.trigger = function(t, e) {
var o = this.get("parameterN"), i = this.get("parameterM");
if (this.owner && 1083 == this.owner.attackSkillEquipped && this.owner._unarmedWeapon) for (var n = 0; n < i.length; n++) {
var r = this.group.get(i[n]);
if (r) {
this.isTrigger = !0;
r.disposeForSkill(e);
r.disposeForOwner();
}
} else {
var s = !1;
if (this.isTrigger) for (var l = 0; l < i.length; l++) {
var c = this.group.get(i[l]);
if (c) {
c.applyToSkill(e);
c.applyToOwner();
this.isTrigger = !1;
}
}
switch (o[0]) {
case 1:
this.owner.strength.finalValue <= t.strength.finalValue && (s = !0);
break;

case 2:
this.owner.shenfa.finalValue <= t.shenfa.finalValue && (s = !0);
break;

case 3:
this.owner.gengu.finalValue <= t.gengu.finalValue && (s = !0);
break;

case 4:
this.owner.perception.finalValue <= t.perception.finalValue && (s = !0);
break;

case 6:
s = a.mpContest(this.owner, t);
break;

case 10:
this.owner.defense.finalValue <= t.defense.finalValue && (s = !0);
break;

case 11:
this.owner.luckValue <= t.luckValue && (s = !0);
break;

case 16:
this.owner.getTotalLook() <= t.getTotalLook() && (s = !0);
break;

case 17:
this.owner.evilness <= t.evilness && (s = !0);
}
if (!s) for (var p = 0; p < i.length; p++) {
var h = this.group.get(i[p]);
if (h) {
this.isTrigger = !0;
h.disposeForSkill(e);
h.disposeForOwner();
}
}
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"../dataskills/MpDataSkill": "MpDataSkill",
"./Spell": "Spell"
} ],