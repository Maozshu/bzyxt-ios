FeatVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "7b2bcDQdRZBhrVwZILG1LfQ", "FeatVO");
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
this._dmgpct = new n("dmgpct");
this._dmg = new n("ftdmg");
this._lln = new n("ftlln");
this._atkMod = new n("atkmod");
}
i(t, [ {
key: "AtkCor",
get: function() {
return this._atkMod.value;
},
set: function(t) {
this._atkMod.value = t;
}
}, {
key: "DamegePercent",
get: function() {
return this._dmgpct.value;
},
set: function(t) {
this._dmgpct.value = t;
}
}, {
key: "Damege",
get: function() {
return this._dmg.value;
},
set: function(t) {
this._dmg.value = t;
}
}, {
key: "LevelupNum",
get: function() {
return this._lln.value;
},
set: function(t) {
this._lln.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],