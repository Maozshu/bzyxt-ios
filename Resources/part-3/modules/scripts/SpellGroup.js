SpellGroup: [ function(t, e) {
"use strict";
cc._RF.push(e, "3dc5fw3XKtP4rNyAo8/uNFj", "SpellGroup");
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
var n = t("../../ConfigMgr"), r = t("./SpellFactory"), a = function() {
function t() {
this.spells = new Map();
this.id = 0;
this.parentSkill = null;
this.owner = null;
this._enabled = !1;
}
var e = t.prototype;
e.has = function(t) {
return this.spells.has(t);
};
e.get = function(t) {
return this.spells.get(t);
};
e.startSpell = function() {
this.spells.forEach(function(t) {
t.startToOwner();
});
};
e.apply = function() {
this.addSpell(this.id);
};
e.addSpell = function(t) {
var e = this, o = r.createSpell(t, function(t) {
e.addSpell(t);
});
o.group = this;
o.parentSkill = this.parentSkill;
o.owner = this.owner;
this.spells.set(o.id, o);
o.apply();
var i = n.getItem(t, "skill_Trick").add;
if (i.length > 0) for (var a = 0; a < i.length; ++a) {
(o = r.createSpell(i[a], function(t) {
e.addSpell(t);
})).group = this;
o.parentSkill = this.parentSkill;
o.owner = this.owner;
this.spells.set(o.id, o);
o.apply();
}
};
e.removeSpell = function(t) {
var e = this.spells.get(t);
e && e.dispose();
this.spells.delete(t);
};
e.dispose = function() {
this.spells.forEach(function(t) {
t.dispose();
});
};
i(t, [ {
key: "enabled",
get: function() {
return this._enabled;
},
set: function(t) {
if (t !== this._enabled) {
this._enabled = t;
!0 === t ? this.spells.forEach(function(t) {
t.applyToOwner();
}) : this.spells.forEach(function(t) {
t.disposeForOwner();
});
}
}
} ]);
return t;
}();
e.exports = a;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"./SpellFactory": "SpellFactory"
} ],