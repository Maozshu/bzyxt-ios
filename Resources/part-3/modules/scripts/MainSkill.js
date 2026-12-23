MainSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6ef97agt/JF3YKOyCg5T87z", "MainSkill");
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
var a = t("./DataSkill"), s = t("../../utils/ArrayUtils"), l = function(t) {
n(e, t);
function e(e, o, i) {
var n;
void 0 === o && (o = 1);
void 0 === i && (i = 0);
(n = t.call(this, e, o, i) || this).spellGroups = [];
n.ultimateSkills = new Map();
return n;
}
var o = e.prototype;
o.startSpell = function() {
for (var t = 0; t < this.spellGroups.length; ++t) this.spellGroups[t].startSpell();
};
o.addSpellGroup = function(t) {
t.parentSkill = this;
t.owner = this.owner;
this.spellGroups.push(t);
t.apply();
};
o.removeSpellGroup = function(t) {
var e = this.spellGroups.indexOf(t);
if (e >= 0) {
s.fastRemoveAt(e, this.spellGroups);
t.dispose();
}
};
o.removeAllSpellGroups = function() {
for (var t = 0; t < this.spellGroups.length; ++t) this.spellGroups[t].dispose();
this.spellGroups = [];
};
o.getNNullSpell = function() {
for (var t = 0; t < arguments.length; ++t) {
var e = t < 0 || arguments.length <= t ? void 0 : arguments[t], o = this.getSpell(e);
if (o) return o;
}
return null;
};
o.hasSpell = function(t) {
for (var e = 0; e < this.spellGroups.length; ++e) if (this.spellGroups[e].has(t)) return !0;
return !1;
};
o.getSpell = function(t) {
for (var e = 0; e < this.spellGroups.length; ++e) {
var o = this.spellGroups[e];
if (o.has(t)) return o.get(t);
}
return null;
};
o.addUltimateSkill = function(t) {
t.mainSkillID = this.id;
t.quality = this.quality;
t.updateAvailableFeats();
this.ultimateSkills.set(t.id, t);
};
o.hasUltimateSkill = function(t) {
return this.ultimateSkills.has(t);
};
o.getUltimateSkill = function(t) {
return this.ultimateSkills.get(t);
};
i(e, [ {
key: "enabled",
set: function(t) {
for (var e = 0; e < this.spellGroups.length; ++e) this.spellGroups[e].enabled = t;
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./DataSkill": "DataSkill"
} ],