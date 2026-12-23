CFSkillVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "93f54YbfdlHzpsDb5yaOBO9", "CFSkillVO");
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
this._cost = new n("skcost");
this._cd = new n("skcd");
}
i(t, [ {
key: "Cost",
get: function() {
return this._cost.value;
},
set: function(t) {
this._cost.value = t;
}
}, {
key: "CD",
get: function() {
return this._cd.value;
},
set: function(t) {
this._cd.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],