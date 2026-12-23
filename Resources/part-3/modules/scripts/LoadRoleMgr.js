LoadRoleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "be4081s1CZBKK+c/3q31p3h", "LoadRoleMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.LoadRoleMgr = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/resmgr/ResMgr"), r = t("./BundleMgr"), a = t("../models/RoleOtherInfo"), s = t("../models/DriverModel"), l = t("../models/vos/RoleBaseInfo"), c = function() {
function e() {}
e.prototype.refreshDisplay = function(t, e, o, a, s, l, c, p) {
void 0 === p && (p = null);
var h = 0 === t ? "Cboy/" : "Cgirl/", u = 0 === t ? "Cboy_atk" : "Cgirl_atk", f = h + "walk_json", d = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
d[h + u] = cc.Texture2D;
d[h + u + "_atlas"] = cc.TextAsset;
d[f] = cc.TextAsset;
d[h + "biaoqing_" + t + "_acc_atlas"] = cc.TextAsset;
d[h + "biaoqing_" + t + "_acc"] = cc.Texture2D;
d[h + "tou_" + t + "_acc_atlas"] = cc.TextAsset;
d[h + "tou_" + t + "_acc"] = cc.Texture2D;
d[h + e + "_" + t + "_acc_json"] = cc.TextAsset;
d[h + e + "_" + t + "_acc_atlas"] = cc.TextAsset;
d[h + e + "_" + t + "_acc"] = cc.Texture2D;
if (o) {
d[h + o + "_" + t + "_acc_atlas"] = cc.TextAsset;
d[h + o + "_" + t + "_acc"] = cc.Texture2D;
d[h + o + "_" + t + "_acc_json"] = cc.TextAsset;
}
var g = null;
if (a) if (1e3 != a && 0 != a) if ((g = i.getItem(a, "item")) && 1e3 != g.equip) {
if ((a = g.equip) > 0) {
d["common/" + a + "_acc_atlas"] = cc.TextAsset;
d["common/" + a + "_acc"] = cc.Texture2D;
}
} else a = 0; else a = 0;
var m = [];
for (var y in d) m.push({
path: "roleSpine/" + y,
type: d[y],
bundle: r.default.avatars
});
n.ResMgr.loadGroup(m, null, function() {
p && p();
});
};
e.prototype.refreshABDisplay = function(t, e, o, a, s, l, c, p, h) {
void 0 === h && (h = null);
var u = [], f = 0 === e ? "Cboy/" : "Cgirl/", d = 0 === e ? "Cboy_atk" : "Cgirl_atk", g = f + "walk_json", m = {
"common/texiao_atlas": cc.TextAsset,
"common/texiao": cc.Texture2D
};
m[f + d] = cc.Texture2D;
m[f + d + "_atlas"] = cc.TextAsset;
m[g] = cc.TextAsset;
m[f + "biaoqing_" + e + "_acc_atlas"] = cc.TextAsset;
m[f + "biaoqing_" + e + "_acc"] = cc.Texture2D;
m[f + "tou_" + e + "_acc_atlas"] = cc.TextAsset;
m[f + "tou_" + e + "_acc"] = cc.Texture2D;
m[f + o + "_" + e + "_acc_json"] = cc.TextAsset;
m[f + o + "_" + e + "_acc_atlas"] = cc.TextAsset;
m[f + o + "_" + e + "_acc"] = cc.Texture2D;
if (a) {
m[f + a + "_" + e + "_acc_atlas"] = cc.TextAsset;
m[f + a + "_" + e + "_acc"] = cc.Texture2D;
m[f + a + "_" + e + "_acc_json"] = cc.TextAsset;
}
var y = null;
if (s) if (1e3 != s && 0 != s) if ((y = i.getItem(s, "item")) && 1e3 != y.equip) {
if ((s = y.equip) > 0) {
m["common/" + s + "_acc_atlas"] = cc.TextAsset;
m["common/" + s + "_acc"] = cc.Texture2D;
}
} else s = 0; else s = 0;
for (var v in m) u.push({
path: "roleSpine/" + v,
type: m[v],
bundle: r.default.avatars
});
u.push({
path: "newActionRes/mount_" + t,
type: sp.SkeletonData,
bundle: r.default.avatars
});
n.ResMgr.loadGroup(u, null, function() {
h && h();
});
};
e.prototype.birthdayTaskCheck = function(t) {
var e = l.RoleBaseInfo.finishTaskObj;
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(t) || !e.hasOwnProperty(212320) || e.hasOwnProperty(212650));
};
e.prototype.loadTextures = function(e, o) {
this.cleanupMRes();
this.cleanupRes();
var n = i.getItem(e, "map");
if (this.birthdayTaskCheck(e)) r.default.colorBd.load("xiongmaoren/panda", sp.SkeletonData, function() {
o && o();
}); else if (n && 0 == n.fly) if (1121 == e || 1138 == e) r.default.common.load("ui/uiSpine/boat/boat", sp.SkeletonData, function() {
o && o();
}); else if (40038 == e) Promise.resolve().then(function() {
return t("../models/CopyTeamModel");
}).then(function(t) {
var e = t.CopyTeamModel.getRoleBoatID();
r.default.common.load("ui/haizhan_chuan/chuan_" + e, sp.SkeletonData, function() {
o && o();
});
}); else {
a.RoleOtherInfo.getRoleCoatBaseData();
o && o();
} else if (0 != a.RoleOtherInfo.mountObj.e && s.DriverModel.getLocationMountState(e)) {
a.RoleOtherInfo.getRoleCoatBaseData();
var l = a.RoleOtherInfo.mountObj.e;
s.DriverModel.getLocationMountState(e) ? o && o() : r.default.avatars.load("newActionRes/mount_" + l, sp.SkeletonData, function() {
o && o();
});
} else if (1121 == e || 1138 == e) r.default.common.load("ui/uiSpine/boat/boat", sp.SkeletonData, function() {
o && o();
}); else if (40038 == e) Promise.resolve().then(function() {
return t("../models/CopyTeamModel");
}).then(function(t) {
var e = t.CopyTeamModel.getRoleBoatID();
r.default.common.load("ui/haizhan_chuan/chuan_" + e, sp.SkeletonData, function() {
o && o();
});
}); else {
a.RoleOtherInfo.getRoleCoatBaseData();
o && o();
}
};
e.prototype.cleanup = function() {
this.cleanupMRes();
this.cleanupRes();
};
e.prototype.cleanupRes = function() {};
e.prototype.cleanupMRes = function() {};
return e;
}();
o.LoadRoleMgr = new c();
cc._RF.pop();
}, {
"../core/resmgr/ResMgr": "ResMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../models/CopyTeamModel": "CopyTeamModel",
"../models/DriverModel": "DriverModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./BundleMgr": "BundleMgr"
} ],