Ef294: [ function(t, e) {
"use strict";
cc._RF.push(e, "5a34e7H9NhOFKtBjJX6yTF3", "Ef294");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.apply = function() {
for (var t = this.target.statusEffects.begin(); t.data; ) {
var e = t.data;
if (e.isTemporary) {
var o = r.getItem(e.id, "buff");
if (2 == o.Type && "0" != o.Name && e.dispersable) if (this.target.debreakChByID[e.id]) {
var i = this.target.debreakChByID[e.id];
100 * this.target.battleSystem.getRand() < 100 - i && this.target.removeStatusEffect(e);
} else this.target.removeStatusEffect(e);
}
t.next();
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],