RandEqAttrVO: [ function(t, e) {
"use strict";
cc._RF.push(e, "f7335W/FM5I9LaEWEpcdow5", "RandEqAttrVO");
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
this._atk = new n("reaAtk");
this._def = new n("reaDef");
this._brdf = new n("reaBrd");
this._hp = new n("reaHp");
this._hit = new n("reaHit");
this._dg = new n("readg");
this._wrb = new n("reawrb");
this._wc = new n("reawc");
this._nsr = new n("reansr");
}
i(t, [ {
key: "Atk",
get: function() {
return this._atk.value;
},
set: function(t) {
this._atk.value = t;
}
}, {
key: "Def",
get: function() {
return this._def.value;
},
set: function(t) {
this._def.value = t;
}
}, {
key: "BreakDef",
get: function() {
return this._brdf.value;
},
set: function(t) {
this._brdf.value = t;
}
}, {
key: "HP",
get: function() {
return this._hp.value;
},
set: function(t) {
this._hp.value = t;
}
}, {
key: "Hit",
get: function() {
return this._hit.value;
},
set: function(t) {
this._hit.value = t;
}
}, {
key: "Dodge",
get: function() {
return this._dg.value;
},
set: function(t) {
this._dg.value = t;
}
}, {
key: "Wearable",
get: function() {
return this._wrb.value;
},
set: function(t) {
this._wrb.value = t;
}
}, {
key: "WeaponCoe",
get: function() {
return this._wc.value;
},
set: function(t) {
this._wc.value = t;
}
}, {
key: "InterDamRes",
get: function() {
return this._nsr.value;
},
set: function(t) {
this._nsr.value = t;
}
} ]);
return t;
}();
e.exports = r;
cc._RF.pop();
}, {
"../../utils/MadNumber": "MadNumber"
} ],