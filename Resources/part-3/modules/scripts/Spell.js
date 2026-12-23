Spell: [ function(t, e) {
"use strict";
cc._RF.push(e, "f3062+NwIVEx7TKsA1AIh4C", "Spell");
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
var n = t("../../ConfigMgr"), r = function() {
function t() {
this.parentSkill = null;
this.owner = null;
this.affectedSkills = [];
this.func = null;
this.group = null;
this.type = 0;
}
var e = t.prototype;
e.apply = function() {
var t = this.affectedSkills;
if (this.cfg.skill.length > 1 || this.parentSkill.id !== this.cfg.skill[0]) for (var e = 0; e < this.cfg.skill.length; ++e) {
var o = this.cfg.skill[e];
o === this.parentSkill.id ? t.push(this.parentSkill) : this.parentSkill.hasUltimateSkill(o) && t.push(this.parentSkill.getUltimateSkill(o));
} else {
t.push(this.parentSkill);
this.parentSkill.ultimateSkills.forEach(function(e) {
t.push(e);
});
}
for (var i = 0; i < t.length; ++i) this.applyToSkill(t[i]);
};
e.applyToOwner = function() {
this.cfg.Trick_skill_id && this.owner.attachPassiveSkill(this.cfg.Trick_skill_id);
this.applyEffectToOwner();
};
e.applyEffectToOwner = function() {};
e.applyToSkill = function() {};
e.dispose = function() {
this.disposeForOwner();
for (var t = 0; t < this.affectedSkills.length; ++t) this.disposeForSkill(this.affectedSkills[t]);
};
e.disposeForOwner = function() {
this.cfg.Trick_skill_id && this.owner.detachPassiveSkill(this.cfg.Trick_skill_id);
this.disposeEffectForOwner();
};
e.disposeEffectForOwner = function() {};
e.disposeForSkill = function() {};
e.startToOwner = function() {
var t = this.affectedSkills;
if (this.cfg.skill.length > 1 || this.parentSkill.id !== this.cfg.skill[0]) for (var e = 0; e < this.cfg.skill.length; ++e) {
var o = this.cfg.skill[e];
o === this.parentSkill.id ? t.push(this.parentSkill) : this.parentSkill.hasUltimateSkill(o) && t.push(this.parentSkill.getUltimateSkill(o));
} else {
t.push(this.parentSkill);
this.parentSkill.ultimateSkills.forEach(function(e) {
t.push(e);
});
}
for (var i = 0; i < t.length; ++i) this.startToSkill(t[i]);
};
e.startToSkill = function() {};
e.get = function(t) {
if (this.cfg.hasOwnProperty(t)) {
var e = this.cfg[t];
"parameterN" !== t && "parameterM" !== t || 0 != e.length || e.push(0);
return this.cfg[t];
}
return null;
};
i(t, [ {
key: "id",
get: function() {
return this._id;
},
set: function(t) {
this._id = t;
this.cfg = n.getItem(t, "skill_Trick");
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr"
} ],