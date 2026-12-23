Feat: [ function(t, e) {
"use strict";
cc._RF.push(e, "eff5aEhxGFJIIQ/ZB+BNqXS", "Feat");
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
var n = t("../../ConfigMgr"), r = t("../../Flags"), a = function() {
function e() {
this._id = 0;
this._sn = 0;
this._chance = 0;
this._featCfg = null;
this.qualityCfg = null;
this.getCustomFormationType = null;
this.special = null;
this.specialData = null;
this.dmgMutiplier = 0;
this.dataSkill = null;
this.modifyMap = {};
}
var o = e.prototype;
o.createMFeat = function(e, o) {
var i = t("../../multiplayersystem/mpskills/MFeat1"), n = t("../../multiplayersystem/mpskills/MFeat2"), r = t("../../multiplayersystem/mpskills/MFeat3"), a = t("../../multiplayersystem/mpskills/MFeat4"), s = t("../../multiplayersystem/mpskills/MFeat5"), l = t("../../multiplayersystem/mpskills/MFeat6"), c = t("../../multiplayersystem/mpskills/MFeat7"), p = t("../../multiplayersystem/mpskills/MFeat8"), h = t("../../multiplayersystem/mpskills/MFeat9"), u = t("../../multiplayersystem/mpskills/MFeat10"), f = t("../../multiplayersystem/mpskills/MFeat11"), d = t("../../multiplayersystem/mpskills/MFeat12"), g = t("../../multiplayersystem/mpskills/MFeat13"), m = t("../../multiplayersystem/mpskills/MFeat14"), y = t("../../multiplayersystem/mpskills/MFeat15"), v = t("../../multiplayersystem/mpskills/MFeat16"), _ = t("../../multiplayersystem/mpskills/MFeat17"), S = t("../../multiplayersystem/mpskills/MFeat18"), M = t("../../multiplayersystem/mpskills/MFeat19"), I = t("../../multiplayersystem/mpskills/MFeat20"), E = t("../../multiplayersystem/mpskills/MFeat21"), T = t("../../multiplayersystem/mpskills/MFeat22"), b = t("../../multiplayersystem/mpskills/MFeat23");
switch (this.getFormationType()) {
case 2:
return new n(this, e, o);

case 3:
return new r(this, e, o);

case 4:
return new a(this, e, o);

case 5:
return new s(this, e, o);

case 6:
return new l(this, e, o);

case 7:
return new c(this, e, o);

case 8:
return new p(this, e, o);

case 9:
return new h(this, e, o);

case 10:
return new u(this, e, o);

case 11:
return new f(this, e, o);

case 12:
return new d(this, e, o);

case 13:
return new g(this, e, o);

case 14:
return new m(this, e, o);

case 15:
return new y(this, e, o);

case 16:
return new v(this, e, o);

case 17:
return new _(this, e, o);

case 18:
return new S(this, e, o);

case 19:
return new M(this, e, o);

case 20:
return new I(this, e, o);

case 21:
return new E(this, e, o);

case 22:
return new T(this, e, o);

case 23:
return new b(this, e, o);

default:
return new i(this, e, o);
}
};
o.getFormationType = function() {
var t = null;
this.getCustomFormationType && (t = this.getCustomFormationType());
t || (t = this.get("MTargetType"));
return t;
};
o.get = function(t) {
if ("Special" == t && this.special) {
r.debug && console.log(t + ":::::" + this.special);
return this.special;
}
if ("SpecialData" == t && this.specialData) {
r.debug && console.log(t + ":::::" + this.specialData);
return this.specialData;
}
if ("AttNum" == t && this.dataSkill) return Number(this._featCfg[t]) + Number(this.dataSkill.attNumBonus.finalValue);
if ("InjuryProbability" == t && this.dataSkill) {
r.debug && console.log(t + ":::::" + (Number(this._featCfg[t]) + Number(this.dataSkill.injuryProbabilityBonus.finalValue)));
return Number(this._featCfg[t]) + Number(this.dataSkill.injuryProbabilityBonus.finalValue);
}
if (this.modifyMap[t]) return this.modifyMap[t];
if (this.qualityCfg && this.qualityCfg.hasOwnProperty(t)) {
var e = this.qualityCfg[t];
r.debug && console.log(t + ":::::" + e);
return e;
}
return this._featCfg[t];
};
o.has = function(t) {
return !!(this._featCfg.hasOwnProperty(t) || this.qualityCfg && this.qualityCfg.hasOwnProperty(t));
};
i(e, [ {
key: "id",
get: function() {
return this._id;
},
set: function(t) {
this._id = t;
this._featCfg = n.getItem(this._id, "feat");
}
}, {
key: "sn",
get: function() {
return this._sn;
},
set: function(t) {
this._sn = t;
}
}, {
key: "chance",
get: function() {
return this._chance;
},
set: function(t) {
this._chance = t;
}
} ]);
return e;
}();
e.exports = a;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"../../Flags": "Flags",
"../../multiplayersystem/mpskills/MFeat1": void 0,
"../../multiplayersystem/mpskills/MFeat10": void 0,
"../../multiplayersystem/mpskills/MFeat11": void 0,
"../../multiplayersystem/mpskills/MFeat12": void 0,
"../../multiplayersystem/mpskills/MFeat13": void 0,
"../../multiplayersystem/mpskills/MFeat14": void 0,
"../../multiplayersystem/mpskills/MFeat15": void 0,
"../../multiplayersystem/mpskills/MFeat16": void 0,
"../../multiplayersystem/mpskills/MFeat17": void 0,
"../../multiplayersystem/mpskills/MFeat18": void 0,
"../../multiplayersystem/mpskills/MFeat19": void 0,
"../../multiplayersystem/mpskills/MFeat2": void 0,
"../../multiplayersystem/mpskills/MFeat20": void 0,
"../../multiplayersystem/mpskills/MFeat21": void 0,
"../../multiplayersystem/mpskills/MFeat22": void 0,
"../../multiplayersystem/mpskills/MFeat23": void 0,
"../../multiplayersystem/mpskills/MFeat3": void 0,
"../../multiplayersystem/mpskills/MFeat4": void 0,
"../../multiplayersystem/mpskills/MFeat5": void 0,
"../../multiplayersystem/mpskills/MFeat6": void 0,
"../../multiplayersystem/mpskills/MFeat7": void 0,
"../../multiplayersystem/mpskills/MFeat8": void 0,
"../../multiplayersystem/mpskills/MFeat9": void 0
} ],