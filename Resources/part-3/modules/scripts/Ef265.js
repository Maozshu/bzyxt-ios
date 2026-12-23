Ef265: [ function(t, e) {
"use strict";
cc._RF.push(e, "6fcedGtgUxC6rd5L+hS/AkI", "Ef265");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("../ConfigMgr"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeHitEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeHitEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeHitEfs);
};
i.trigger = function(t, e) {
if (a.getItem(e, "skill").Type1 >= 3) for (var o = this.target.statusEffects.begin(); o.data; ) {
var i = o.data;
if (i.id == this.dataN[0]) {
i.numOverlap--;
i.changAtkBonu();
i.numOverlap <= 0 && this.target.removeStatusEffect(i);
}
o.next();
}
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],