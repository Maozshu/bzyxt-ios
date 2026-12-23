LevelVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "6d336s1zPdK0KVt4LSES7nF", "LevelVO");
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
var n = t("../../utils/MadNumber"), r = function() {
function t() {
this._SkillMoney = new n("cfskmon");
this._SkillPotential = new n("cfskPtt");
}
i(t, [ {
key: "SkillMoney",
get: function() {
return this._SkillMoney.value;
},
set: function(t) {
this._SkillMoney.value = t;
}
}, {
key: "SkillPotential",
get: function() {
return this._SkillPotential.value;
},
set: function(t) {
this._SkillPotential.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],