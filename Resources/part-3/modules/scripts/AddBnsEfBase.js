AddBnsEfBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "c8e4f0jNE9PipAQOTH3BSua", "AddBnsEfBase");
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
var n = t("./OverlapEffect"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.addBonus2Attr = function(t, e) {
t && (0 == r.getItem(this.id, "buff").round ? t.addRawBonus(e) : t.addFinalBonus(e));
};
i.removeBonusFromAttr = function(t, e) {
t && (0 == r.getItem(this.id, "buff").round ? t.removeRawBonus(e) : t.removeFinalBonus(e));
};
i.chaosAttrSplit = function(t) {
var e = {};
if ([ 2425, 2627, 2829 ].indexOf(parseInt(t)) >= 0) {
var o = (t += "").slice(0, 2), i = t.slice(2);
e[o] = 1;
e[i] = 1;
} else 3001 == parseInt(t) && (e[9] = 1);
return e;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./OverlapEffect": "OverlapEffect"
} ],