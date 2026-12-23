DharmaAttr: [ function(t, e) {
"use strict";
cc._RF.push(e, "9ba1dzoU1lEcLnRi4ap9PMe", "DharmaAttr");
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
var a = t("../ConfigMgr"), s = function(t) {
n(e, t);
function e() {
return t.apply(this, arguments) || this;
}
i(e, [ {
key: "target",
set: function(t) {
this._target = t;
}
}, {
key: "baseValue",
get: function() {
var t = this._target.neigongSkillID, e = a.getItem(t, "skill");
return 1 === e.classification ? this._target.getSkillLv(t) * e.Coefficient * a.getConst(381) : 0;
}
} ]);
return e;
}(t("./Attribute"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Attribute": "Attribute"
} ],