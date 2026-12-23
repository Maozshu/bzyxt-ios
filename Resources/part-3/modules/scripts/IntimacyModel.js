IntimacyModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "282afSS/uVMObRUnpu9JLex", "IntimacyModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("./vos/RoleBaseInfo"), n = t("../gameconfigs/CFMgr"), r = t("./UserModel"), a = function() {
function t() {}
t.setNcpIntimacy = function(t, e) {
i.RoleBaseInfo.intimacyMap.hasOwnProperty(t) || (i.RoleBaseInfo.intimacyMap[t] = 0);
var o = n.getConstByID("45");
i.RoleBaseInfo.intimacyMap[t] += e;
e > 0 ? i.RoleBaseInfo.intimacyMap[t] > o && (i.RoleBaseInfo.intimacyMap[t] = o) : i.RoleBaseInfo.intimacyMap[t] < -o && (i.RoleBaseInfo.intimacyMap[t] = -o);
};
t.setSchoolIntimacy = function(t, e, o) {
i.RoleBaseInfo.schoolIntimacyMap.hasOwnProperty(t) || (i.RoleBaseInfo.schoolIntimacyMap[t] = 0);
i.RoleBaseInfo.schoolIntimacyMap[t] += e;
var r = n.getConstByID("45"), a = 0;
if (e > 0) {
if (i.RoleBaseInfo.schoolIntimacyMap[t] > r) {
a = i.RoleBaseInfo.schoolIntimacyMap[t] - r;
i.RoleBaseInfo.schoolIntimacyMap[t] = r;
}
} else if (i.RoleBaseInfo.schoolIntimacyMap[t] < -r) {
a = i.RoleBaseInfo.schoolIntimacyMap[t] + r;
i.RoleBaseInfo.schoolIntimacyMap[t] = -r;
}
o > -1 && 0 != a && this.setNcpIntimacy(o, a);
};
t.getSchoolIntimacy = function(t) {
var e = 0;
i.RoleBaseInfo.schoolIntimacyMap.hasOwnProperty(t) && (e = i.RoleBaseInfo.schoolIntimacyMap[t]);
return e;
};
t.getIntimacy = function(t) {
var e;
e = i.RoleBaseInfo.intimacyMap.hasOwnProperty(t) ? i.RoleBaseInfo.intimacyMap[t] : 0;
for (var o = n.getItmcData(r.UserModel.entity.evilness), a = n.getItem(t, "npc"), s = o[a.Camp], l = n.getItem(t, "npc").group, c = 0, p = 0; p < l.length; p++) l[p] > 0 && 0 != this.getSchoolIntimacy(l[p]) && (c += this.getSchoolIntimacy(l[p]));
var h = e + s + c;
i.RoleBaseInfo.hastitle && a.menpai == r.UserModel.entity.school && (h += n.getConstByID("54"));
var u = n.getConstByID("45");
h < -u ? h = -u : h > u && (h = u);
return h;
};
t.debugShowLikeness = function(t) {
var e = 0;
e = i.RoleBaseInfo.intimacyMap.hasOwnProperty(t) ? i.RoleBaseInfo.intimacyMap[t] : 0;
for (var o = n.getItmcData(r.UserModel.entity.evilness), a = n.getItem(t, "npc"), s = o[a.Camp], l = n.getItem(t, "npc").group, c = 0, p = 0; p < l.length; p++) l[p] > 0 && 0 != this.getSchoolIntimacy(l[p]) && (c += Math.floor(this.getSchoolIntimacy(l[p])));
var h = 0;
i.RoleBaseInfo.hastitle && a.menpai == r.UserModel.entity.school && (h = n.getConstByID("54"));
return e.toString() + "," + s.toString() + "," + c.toString() + "," + h;
};
return t;
}();
o.default = a;
cc._RF.pop();
}, {
"../gameconfigs/CFMgr": "CFMgr",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],