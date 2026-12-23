RogueUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4c045Y7XX5OmaiHxxcZRQdA", "RogueUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueUtils = void 0;
var i = t("../../scripts/battlesystem/SkillTypes"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/gameconfigs/LangMgr"), r = t("../model3/vos/RogueRoleInfo"), a = t("../../scripts/gameconfigs/AppData"), c = t("../../scripts/gui/uicomponents/Alert"), p = t("../../scripts/utils/MadUtils"), l = t("../../scripts/models/RoleOtherInfo"), h = t("../../scripts/models/InventoryModel");
o.RogueUtils = {
useItem: function(t, e) {
void 0 === e && (e = null);
void 0 === e && (e = null);
var o = r.RogueRoleInfo.entity;
if (2 == t.Type) switch (t.Effect) {
case 1:
break;

case 2:
if (o.hp.remaining >= o.hp.limit) {
c.default.show(n.getText("240"));
return !0;
}
break;

case 3:
if (o.mp.remaining >= o.mp.limit) {
c.default.show(n.getText("241"));
return !0;
}
break;

case 4:
case 5:
break;

case 6:
if (o.hp.limit >= o.hp.finalValue) {
c.default.show(n.getText("465"));
return !0;
}
break;

case 7:
case 11:
case 9:
break;

case 15:
if (0 == o.numDeaths) {
c.default.show(n.getText(4374));
return !0;
}
break;

case 18:
case 19:
case 22:
break;

case 23:
if (o.hp.limit == o.hp.finalValue && o.hp.remaining == o.hp.finalValue && o.mp.remaining == o.mp.limit) {
var i = n.getText(1488).replace(/\[1\]/, n.getText(2) + "," + n.getText(3));
c.default.show(i);
return !0;
}
break;

case 25:
if (o.hp.remaining >= o.hp.limit && o.mp.remaining >= o.mp.finalValue) {
i = n.getText(1488).replace(/\[1\]/, n.getText(2) + "," + n.getText(3));
c.default.show(i);
return !0;
}
break;

case 45:
c.default.show(n.getText(t.Data1));
return !0;

case 46:
break;

case 47:
if (o.mpTrainedBonus.baseValue >= this.getMaxNGBonus()) {
c.default.show(n.getText("1"));
return !0;
}
break;

case 79:
h.InventoryModel.batchType = 1;
h.InventoryModel.reqGetItemBox(t.ID);
return !0;
}
return !1;
},
getSkillName: function(t) {
var e = s.getItem(t, "skill"), o = r.RogueRoleInfo.getSkillQuality(t);
if (o > 0) {
var i = s.getItem(t, "skill_quality");
if (i && i[o] && i[o].name > 0) return i[o].name;
}
return e.hasOwnProperty("protoN") ? e.protoN : e.Name;
},
getAddDegreeMp: function(t) {
var e = 0, o = r.RogueRoleInfo.degreeLv;
0 != o && (e = s.getItem(o, "degree").addition);
var i = t / (1 + e);
return Math.floor(i);
},
getMaxNGBonus: function(t) {
void 0 === t && (t = null);
for (var e = r.RogueRoleInfo.getSkillsByType(i.NEIGONG), o = 0, n = 0, a = 0; a < e.length; ++a) if (2 == s.getItem(e[a], "skill").Type1) {
var c = r.RogueRoleInfo.getSkillLevel(e[a]);
if (c > o) {
o = c;
n = e[a];
}
}
t && (t.skillID = n);
return o * s.getConstByID("33");
},
getPreciousDes: function(t) {
var e = s.getItem(t, "rogue_item"), o = e.suit, i = n.getText(e.description);
if (o > 0) {
i += "\n";
var a = 0, c = 0, p = new Map(), l = s.getTable("rogue_item"), h = s.getItem(o, "rogue_suit"), u = n.getText(h.name), d = n.getText(h.description);
for (var g in l) if (l[g].suit == o) {
if (r.RogueRoleInfo.precious.hasOwnProperty(g)) {
c++;
p.set(l[g].name, !0);
} else p.set(l[g].name, !1);
a++;
}
i += "<color=#" + (c >= a ? "000000" : "9B9B9B") + ">" + (u += " (" + c + "/" + a + ")") + "</color>\n";
var m = "", f = "";
p.forEach(function(t, e) {
t ? m += n.getText(e) + "\n" : f += n.getText(e) + "\n";
});
m.length > 0 && (i += "<color=#000000>" + m + "</color>");
f.length > 0 && (i += "<color=#9B9B9B>" + f + "</color>");
i += "<color=#" + (c >= a ? "000000" : "9B9B9B") + ">" + d + "</color>";
}
return i;
},
getSkillFullName: function(t, e) {
void 0 === e && (e = 0);
var o = s.getItem(t, "skill"), i = r.RogueRoleInfo.getSkillQuality(t);
return i > 0 ? 1 == e ? "en" == a.lang ? n.getText(o.Name) + "·" + n.getText(this.getQualityName(i)) : n.getText(o.Name) + "\n·\n" + n.getText(this.getQualityName(i)) : n.getText(o.Name) + "·" + n.getText(this.getQualityName(i)) : n.getText(o.Name);
},
getQualityName: function(t) {
return [ 8106, 8107, 8108, 8109, 8110, 8111 ][t];
},
getQualitySkill: function(t, e) {
var o = s.getTable("skill_quality");
return o[t] && o[t][e] ? o[t][e] : null;
},
getAttriName: function(t) {
return [ 6000178, 6000179, 6000180, 6000181, 6000182, 6000183, 6000184, 6000185, 6000186, 6000187, 6000188, 6000189, 6000190 ][t];
},
checkAttriNumber: function(t) {
return [ "6000191", "6000192", "6000193", "6000194", "6000195", "6000196", "6000288" ].indexOf(t) >= 0;
},
getSkillDescription: function(t) {
var e = r.RogueRoleInfo.getSkillQuality(t), o = s.getItem(t, "skill"), i = n.getText(o.Description), a = "", c = s.bigSkill, p = r.RogueRoleInfo.getKnackUniqueSkills(t);
if (3 == o.Type1) {
if (-1 == p.indexOf(t) && c.hasOwnProperty(t)) {
if ((e = r.RogueRoleInfo.getSkillQuality(c[t])) > 0) {
var l = [];
l = (u = n.getText(o.Description)).indexOf("\r\n") > 0 ? u.split("\r\n") : u.split("\n");
if (d = this.getQualitySkill(t, e)) {
i = l[0];
(g = d.skill_quality_LvUP_des.split(",")).length > 0 && "0" !== g[0] && "" !== g[0] && (i += "\r\n");
for (var h = 0; h < g.length; h++) if ("0" !== g[h] && "" !== g[h]) {
"" != a && (a += ",");
a += n.getText(this.getAttriName(h)) + (this.checkAttriNumber(g[h]) ? n.getText(g[h]) : g[h]);
}
}
}
i += a;
}
} else if (e > 0) {
var u, d, g;
l = [];
i = (l = (u = n.getText(o.Description)).indexOf("\r\n") > 0 ? u.split("\r\n") : u.split("\n"))[0];
(g = (d = this.getQualitySkill(t, e)).skill_quality_LvUP_des.split(",")).length > 0 && "0" !== g[0] && "" !== g[0] && (i += "\r\n");
for (var m = 0; m < g.length; m++) if ("0" !== g[m] && "" !== g[m]) {
"" != a && (a += ",");
a += n.getText(this.getAttriName(m)) + (this.checkAttriNumber(g[m]) ? n.getText(g[m]) : g[m]);
}
i += a + "\r\n";
l.length >= 3 && (i += l[2]);
for (var f = r.RogueRoleInfo.getKnackUniqueSkills(t), y = 0; y < f.length; y++) if (f[y] > 0) {
var v = s.getItem(f[y].toString(), "skill");
i += " 【" + n.getText(v.Name) + "】";
} else {
v = s.getItem(Math.abs(f[y]).toString(), "skill");
var _ = "【" + n.getText(v.Name) + "】";
i = i.replace(_, "");
}
}
return i;
},
isOpenKnack: function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = 0);
var i = s.getRogueSkillSeason(t);
if (i > 0 && o < i) return !1;
var a = s.getItem(t, "skill");
if (3 == a.Type1) return !1;
var p = s.getItem(t, "skill_quality");
if (r.RogueRoleInfo.isSkillLearned(a.Replace)) {
0 == e && c.default.show(n.getText(8105));
return !1;
}
if (!p) {
0 == e && c.default.show(n.getText(8112));
return !1;
}
return !0;
},
getRoleData: function(t) {
var e = p.calAppearance(t.baseGengu, t.numDeaths, t.appearBase), o = {};
o.roleId = t.roleID;
o.sex = l.RoleOtherInfo.getCurRoleSexId(t.roleSex);
o.face = e;
o.fashi = t.roleHead;
o.equip = t.roleWeapon;
o.coat = t.roleBody;
o.userName = t.roleName;
o.titleId = t.roleTitle;
o.age = p.calAge(13, t.totalGameTime);
o.head = p.calBody(Math.ceil(t.NumStuffed - 1e4));
o.school = t.roleSchool;
o.roleSkillLevel = t.roleSkillLevel;
o.isShowName = !0;
o.sexState = t.roleSex;
o.SeniorSchool = t.hasOwnProperty("SeniorSchool") ? t.SeniorSchool : 0;
t.hasOwnProperty("HanYuGongAge") && t.HanYuGongAge > 0 && (o.age = Math.min(o.age, t.HanYuGongAge));
return o;
},
equipChangeNormalEq: function(t, e) {
var o = e.type, i = {
uID: t,
type: o,
numbers: 0,
itemId: e.itemID,
infoAy: null,
numAttr: 0,
price: 0,
numAttr1: 0,
newTag: 0
};
if (2 == o) {
i.infoAy = e.attrs;
i.numAttr = e.numAttr;
}
i.numbers = this.equipNum(t);
({
1099: 5,
1199: 5,
1299: 5,
1399: 5,
1499: 5,
1599: 5,
6339: 5,
6340: 5,
6341: 5,
6342: 5,
6343: 5,
6344: 5,
6345: 5
}).hasOwnProperty(e.itemID) && (i.numAttr1 = 5);
return i;
},
equipNum: function(t) {
var e = 0, o = r.RogueRoleInfo.equipmentDic;
if (o.hasOwnProperty(t)) {
var i = s.getItem(o[t].itemID, "item");
if (i) {
var n = r.RogueRoleInfo.entity.getEquipment(i.EquipType);
e = n && n.id == t ? parseInt(o[t].num) - 1 : parseInt(o[t].num);
}
}
return e;
},
isSuitComplete: function(t, e) {
if (!s.getItem(t, "rogue_suit")) return !1;
var o = s.getTable("rogue_item"), i = r.RogueRoleInfo.precious, n = !0;
for (var a in o) if (o[a].suit == t) {
if (e && 0 === e[a]) return !1;
(!i.hasOwnProperty(a) || i[a] <= 0) && (n = !1);
}
return n;
}
};
cc._RF.pop();
}, {
"../../scripts/battlesystem/SkillTypes": void 0,
"../../scripts/gameconfigs/AppData": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/utils/MadUtils": void 0,
"../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],