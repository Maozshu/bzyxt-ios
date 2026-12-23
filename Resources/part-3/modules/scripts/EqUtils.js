EqUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6822ccjjZIlr05LC7xNMVv", "EqUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EqUtils = void 0;
var i = t("../models/InventoryModel"), n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/LangMgr"), a = t("../models/InhertEquipModel"), s = t("../models/TowerModel"), l = t("../models/vos/RoleBaseInfo"), c = t("./MadUtilsTS"), p = t("../models/vos/PlayerInfo"), h = function() {
function t() {
this.txtArr = [ 48, 49, 1079, 2, 46, 47, 1081, 41, 42, 44, 43, 1073, 1074, 1075, 1076, 1077, 1078, 1080 ];
this.type2Key = {
1: "Atk",
2: "Def",
3: "HP",
4: "Hit",
5: "Dodge",
6: "Wearable",
7: "PrimaryAttr",
8: "SkillLv",
9: "WeaponCoe",
10: "InterDamRes",
11: "BreakDef"
};
}
t.prototype.getFluctdBonusVByType = function(t, e, o, i) {
var r = n.getItem(o, "item"), a = n.getItem(r.equiplevel, "random_attribute"), s = this.getRdAttrType(t), l = n.getItem(s, "random_config"), c = a[this.type2Key[s]];
c *= l[i];
return this.getFluctdBonusV(c, e, l.Fluctuate);
};
t.prototype.getFluctdBonusV = function(t, e, o) {
var i = Math.floor(t * o * .01 + .5);
i < 1 && (i = 1);
var n = t - i * e;
n <= 1 && (n = 1);
return Math.floor(n);
};
t.prototype.getRdAttrType = function(t) {
switch (t = parseInt(t)) {
case 3:
return 11;

case 4:
return 3;

case 5:
return 4;

case 6:
return 5;

case 7:
return 6;

case 8:
case 9:
case 10:
case 11:
return 7;

case 12:
case 13:
case 14:
case 15:
case 16:
case 17:
return 9;

case 18:
return 10;

case 19:
return 8;

default:
return t;
}
};
t.prototype.parseEq = function(t, e) {
var o = {};
o.id = parseInt(t);
o.type = e[0];
if (1 == o.type) {
o.itemID = o.id;
o.num = e[1];
} else {
o.itemID = e[1];
o.num = 1;
o.attrs = e[2];
var i = 0;
for (var n in o.attrs) ++i;
o.numAttr = i;
}
return o;
};
t.prototype.parseUpEq = function(t, e) {
var o = {};
o.id = parseInt(t);
o.itemID = e.ID;
o.type = e.Type;
o.numAttr = e.quality;
o.price = e.price;
return o;
};
t.prototype.equipChangeNormalEq = function(t, e) {
var i = e.type, n = {
uID: t,
type: i,
numbers: 0,
itemId: e.itemID,
infoAy: null,
numAttr: 0,
price: 0,
numAttr1: 0,
newTag: 0
};
if (2 == i) {
n.infoAy = e.attrs;
n.numAttr = e.numAttr;
}
n.numbers = this.equipNum(t);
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
}).hasOwnProperty(e.itemID) && (n.numAttr1 = 5);
o.EqUtils.isDemonedEquip(e) && (n.crystalIds = e.crystalIds);
e.hasOwnProperty("weaponSkinId") && (n.weaponSkinId = e.weaponSkinId);
return n;
};
t.prototype.equipChangeNormalEq1 = function(t, e) {
var i = e.type, n = {
uID: t,
type: i,
numbers: 0,
itemId: e.itemID,
infoAy: null,
numAttr: 0,
price: 0,
numAttr1: 0
};
if (2 == i) {
n.infoAy = e.attrs;
n.numAttr = e.numAttr;
}
n.numbers = this.equipNum1(t);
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
}).hasOwnProperty(e.itemID) && (n.numAttr1 = 5);
o.EqUtils.isDemonedEquip(e) && (n.crystalIds = e.crystalIds);
return n;
};
t.prototype.equipNum1 = function(t) {
var e = 0, o = i.InventoryModel.equipmentDic;
o.hasOwnProperty(t) && (e = parseInt(o[t].num));
0 == e && n.getItem(t, "lh_temporary") && (e = parseInt(s.TowerModel.towerEquipData[t]));
return e;
};
t.prototype.equipNum = function(t) {
var e = 0, o = i.InventoryModel.equipmentDic;
if (o.hasOwnProperty(t)) {
var r = n.getItem(o[t].itemID, "item");
if (r) {
var a = p.playerInfo.entity.getEquipment(r.EquipType);
e = a && a.id == t ? parseInt(o[t].num) - 1 : parseInt(o[t].num);
}
}
0 == e && n.getItem(t, "lh_temporary") && (e = s.TowerModel.getTowerEquipNum(t));
return e;
};
t.prototype.getEquipDesc = function(t) {
if (2 == t.Type && 33 == t.Effect || 77 == t.Effect) return r.getText(t.Description);
var e = r.getText(t.Description), o = this.getItemOrEquipBaseAttr(t);
"" != o && (e += "\n   " + o);
var i = this.getEquipSkillAttr(t);
"" != i && (e += "\n   " + i);
return e;
};
t.prototype.getEquipDesc1 = function(t) {
if (2 == t.Type && 33 == t.Effect) return r.getText(t.Description);
var e = r.getText(t.Description), o = this.getItemOrEquipBaseAttr(t);
"" != o && (e += "\n   " + o);
var n = this.getEquipSkillAttr(t);
"" != n && (e += "\n" + n);
1 == t.Type && (e += "<size=22>" + this.getAnotherEqDes(t) + "</size>");
return e + i.InventoryModel.getCycleNotRemainDes(t);
};
t.prototype.getEquipDesc2 = function(t) {
return this.getEquipDesc(t) + i.InventoryModel.getCycleNotRemainDes(t) + i.InventoryModel.getItemEndTime(t);
};
t.prototype.getMateriaDesByUID = function(t) {
var e = i.InventoryModel.crystalDic[t];
return this.getMateriaDes(e.itemId, e.attrMap, e.skillId);
};
t.prototype.getMateriaDes = function(t, e, o) {
for (var a = n.getItem(t, "item"), s = r.getText(a.Description) + "\n   ", l = this.chaosAttrSplit(e), c = Object.keys(l), p = [], h = n.getItem(a.Data1, "gemgenerate").attribute1.split("|"), u = 0; u < h.length; u++) p.push(h[u].split(",")[0]);
p = this.chaosAttrSplit2(p);
s += "<color=#7f00a4>" + r.getText(6016063);
for (u = 0; u < p.length; u++) {
var f = c.indexOf(p[u]);
if (f >= 0) {
s += this.getAttrute(p[u], l[p[u]]);
c.splice(f, 1);
}
}
s += "</color>\n   " + r.getText(6016064);
for (u = 0; u < c.length; u++) s += this.getAttrute(c[u], l[c[u]]);
if (o > 0) {
var d = n.getItem(a.Data1, "gemgenerate").skill.split("|");
for (u = 0; u < d.length; u++) {
var g = d[u].split(",");
if (g[0] == o) {
s += "\n   " + r.getText(g[2]);
break;
}
}
}
return s + i.InventoryModel.getCycleNotRemainDes(a);
};
t.prototype.getMateriaAttrDes = function(t, e) {
e || (e = i.InventoryModel.crystalDic);
for (var o = "", r = e[t], a = r.attrMap, s = n.getItem(r.itemId, "item"), l = this.chaosAttrSplit(a), c = Object.keys(l), p = n.getItem(s.Data1, "gemgenerate").attribute1.split("|"), h = [], u = 0; u < p.length; u++) h.push(p[u].split(",")[0]);
h = this.chaosAttrSplit2(h);
c.sort(function(t, e) {
var o = h.indexOf(t), i = h.indexOf(e);
return o > i ? -1 : i > o ? 1 : 0;
});
for (u = 0; u < c.length; u++) o += this.getAttrute(c[u], l[c[u]]);
return o;
};
t.prototype.getItemOrEquipBaseAttr = function(t) {
return this.getAttrute(t.Property1, t.Data1) + this.getAttrute(t.Property2, t.Data2) + this.getAttrute(t.Property3, t.Data3) + this.getAttrute(t.Property4, t.Data4) + this.getAttrute(t.Property5, t.Data5);
};
t.prototype.getEquipSkillAttr = function(t) {
var e = "";
if (t.hasOwnProperty("BuffSet") && t.BuffSet.length > 0) {
e += "\n";
for (var o = 0; o < t.BuffSet.length; ++o) {
var i = n.getItem(t.BuffSet[o], "skill");
e += " " + r.getText(i.Name) + "\n   ";
i.Description > 0 && (e += " " + r.getText(i.Description) + "\n   ");
}
}
return e;
};
t.prototype.getAttrute = function(t, e) {
var o = "";
t > 0 && (o = r.getText({
1: 41,
2: 42,
3: 44,
4: 43,
5: 2,
6: 3,
7: 46,
8: 47,
9: 48,
10: 49,
11: 45,
12: 3103,
13: 3104,
14: 1146,
15: 3105,
16: 3106,
17: 3107,
18: 3108,
19: 38,
20: 39,
21: 1080,
22: 3109,
23: 20,
24: 1073,
25: 1074,
26: 1075,
27: 1076,
28: 1077,
29: 1078,
30: 1240,
31: 1241,
32: 3110,
33: 3111,
34: 3112,
35: 3113,
36: 3114,
37: 3115,
38: 3116,
39: 3830,
40: 3831
}[t]) + (e > 0 ? "+" + e : e).toString() + " ");
return o;
};
t.prototype.getSType2BonusValue = function(t, e, o) {
var i = {};
for (var n in t) {
var r = t[n], a = parseInt(n);
switch (a) {
case 19:
i[a] = [ r[0], this.getFluctdBonusVByType(a, r[1], e, o) ];
break;

default:
i[a] = this.getFluctdBonusVByType(a, r, e, o);
}
}
return i;
};
t.prototype.getRandEquipAttValue = function(t, e, o, i) {
var a = "";
if (19 == t) {
var s = n.getItem(e[0], "skill");
a += r.getText(s.Name);
} else a += r.getText(this.txtArr[parseInt(t) - 1]);
a += 7 == t ? "-" + e : 18 == t ? "+" + e + "%" : 19 == t ? "+" + e[1] : "+" + e;
this.isRdVMax(t, o.itemID, o.numAttr, i) && (a += "   [MAX]");
return a;
};
t.prototype.isRdVMax = function(t, e, o, i) {
var n = this.getFluctdBonusVByType(t, i, e, o);
return this.getFluctdBonusVByType(t, 0, e, o) <= n;
};
t.prototype.getSType2Bonus = function(t) {
var e = t.attrs, o = {};
for (var i in e) {
var n = e[i], r = parseInt(i);
switch (r) {
case 19:
o[r] = [ n[0], this.getFluctdBonusVByType(r, n[1], t.itemID, t.numAttr) ];
break;

default:
o[r] = this.getFluctdBonusVByType(r, n, t.itemID, t.numAttr);
}
}
return o;
};
t.prototype.getEqDes = function(t) {
var e = n.getItem(t.itemId, "item"), r = "";
if (a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) r = this.getInhertEquipDes(t, a.InhertEquipModel.allInhertEquips[t.uID]); else {
r = this.getEquipDesc(e);
r += this.getEquipBaseAttrDes(t);
r += this.getEquipEffectDestr(t.itemId);
}
o.EqUtils.isDemonedEquip(t) && (r += this.getEquipDemonDes(t));
if (1 == e.Type) {
var s = t.itemId;
a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) && (s = a.InhertEquipModel.allInhertEquips[t.uID]);
var l = !t.hasOwnProperty("crystalIds") && n.getItem(s, "equip_punch");
r += "<size=22>" + this.getAnotherEqDes(e, a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID), t.numAttr < 5, l) + "<size=22>";
}
return r + i.InventoryModel.getCycleNotRemainDes(e);
};
t.prototype.getEquipItemId = function(t, e) {
e || (e = a.InhertEquipModel.allInhertEquips);
return e.hasOwnProperty(t.uID) ? e[t.uID] : t.itemId;
};
t.prototype.getEquipDemonDes = function(t, e) {
var o = "", a = n.getItem(this.getEquipItemId(t), "equip_punch");
if (a && "0" != a.data) {
o += "\n" + r.getText(6013322) + "\n";
for (var s = a.data.split("|"), l = {}, c = 0; c < s.length; c++) {
var p = s[c].split(",");
l[p[0]] = (l[p[0]] ? l[p[0]] : 0) + parseInt(p[1]);
}
l = this.chaosAttrSplit(l);
for (var h in l) o += this.getAttrute(parseInt(h), l[h]);
}
o += "\n";
e || (e = i.InventoryModel.crystalDic);
for (var u = 0; u < t.crystalIds.length; u++) {
var f = t.crystalIds[u], d = "【" + i.InventoryModel.getCrystalName(f, e) + "】", g = e[f];
if (g) {
var m = n.getItem(g.itemId, "item"), y = "000000", v = n.getItem(m.quality, "quality_color");
v && (y = v.color);
d = "<color=#" + y + ">" + d + "</color><size=22>" + this.getMateriaAttrDes(f, e) + "</size>";
}
o = o + d + "\n";
}
return o;
};
t.prototype.getEqCommonDes = function(t, e) {
return "<size=22>" + this.getUpgradeDes(t, e) + "</size>";
};
t.prototype.getUpgradeDes = function(t, e) {
var o = n.getItem(t.itemId, "item"), s = "";
1 == e ? a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) && (s = this.getInhertEquipCommonDes(t, a.InhertEquipModel.allInhertEquips[t.uID])) : s = r.getText(o.Description);
1 == o.Type && (s += this.getAnotherEqDes(o, a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID), t.numAttr < 5));
return s + i.InventoryModel.getCycleNotRemainDes(o);
};
t.prototype.getAnotherEqDes = function(t, e, o, i) {
void 0 === e && (e = !1);
void 0 === o && (o = !0);
void 0 === i && (i = !1);
var n = "", a = "", s = {
1: 1e4,
2: 10001,
3: 10002,
4: 10003,
5: 10004,
6: 10005,
7: 10006,
8: 10712
};
n += "\n" + r.getText(7631) + t.equiplevel + "\n";
for (var l = 1; l < 6; l++) t["Condition" + l].length > 0 && 4 == t["Condition" + l][0] && (a += " " + r.getText(s[t["Condition" + l][1].toString()]) + " " + t["Condition" + l][2]);
"" !== a && (n += r.getText(7632) + a + "\n");
n += o ? r.getText(1 == t.canwash ? 7633 : 7634) + "\n" : r.getText(7634) + "\n";
e ? n += r.getText(7637) + "\n" : t.fuse > 0 ? n += r.getText(7634 + t.fuse) + "\n" : n += r.getText(7638) + "\n";
i && (n += r.getText(6015780) + "\n");
return n;
};
t.prototype.getOtherEqDes = function(t, e, o, r) {
var a = n.getItem(t.itemId, "item"), s = "";
if (e.hasOwnProperty(t.uID)) s = this.getInhertEquipDesStr(t, e[t.uID][0], o); else {
s = this.getEquipDesc(a);
s += this.getEquipBaseAttrDes(t);
s += this.getOnlyEquipEffectDestr(t.itemId, o);
}
this.isDemonedEquip(t) && (s += this.getEquipDemonDes(t, r));
return s + i.InventoryModel.getCycleNotRemainDes(a);
};
t.prototype.getInhertEquipDesStr = function(t, e, o) {
var i = n.getItem(e, "item"), a = c.MadUtilsTS.copyDataToNewData(t), s = n.getItem(a.itemId, "item"), l = r.getText(i.Description) + "\n";
l += "   " + this.getItemOrEquipBaseAttr(s);
l += this.getEquipBaseAttrDes(a);
return (l += this.getOnlyEquipEffectDestr(e, o)) + this.getEquipSkillAttr(i);
};
t.prototype.getInhertEquipDes = function(t, e) {
var o = n.getItem(e, "item"), i = c.MadUtilsTS.copyDataToNewData(t), a = n.getItem(i.itemId, "item"), s = r.getText(o.Description) + "\n";
s += "   " + this.getItemOrEquipBaseAttr(a);
s += this.getEquipBaseAttrDes(i);
return (s += this.getEquipEffectDestr(e)) + this.getEquipSkillAttr(o);
};
t.prototype.getInhertEquipCommonDes = function(t, e) {
var o = n.getItem(e, "item");
return r.getText(o.Description) + "\n";
};
t.prototype.getEquipMainOrOtherEquip = function(t, e) {
var o = n.getItem(e, "item"), a = c.MadUtilsTS.copyDataToNewData(t), s = n.getItem(a.itemId, "item"), l = r.getText(o.Description) + "\n";
l += this.getItemOrEquipBaseAttr(s);
l += this.getEquipBaseAttrDes(a);
l += this.getEpEffectDestr(e);
return (l += this.getEquipSkillAttr(o)) + i.InventoryModel.getCycleNotRemainDes(o);
};
t.prototype.getEquipBaseAttrDes = function(t) {
var e = this, o = "";
if (1 == n.getItem(t.itemId, "item").Type && 2 == t.type) {
o += "\n" + r.getText(1082);
var i = [], a = t.infoAy;
for (var s in a) i.push({
t: parseInt(s),
d: a[s]
});
i.sort(function(t, o) {
var i = e.getRdAttrType(t.t), r = e.getRdAttrType(o.t), a = n.getItem(i, "random_config"), s = n.getItem(r, "random_config");
return a.Quality < s.Quality ? -1 : a.Quality < s.Quality ? 1 : i < r ? -1 : 1;
});
for (var l = 0, c = 0; c < i.length; ++c) {
var p = i[c], h = this.getRdAttrType(p.t), u = n.getItem(h, "random_config");
o += u.Quality > l ? "\n   " : " ";
l = u.Quality;
var f = 19 == p.t ? p.d[1] : p.d;
if (19 == p.t) {
var d = n.getItem(p.d[0], "skill");
o += r.getText(d.Name);
} else o += r.getText(this.txtArr[p.t - 1]);
var g = this.getFluctdBonusVByType(p.t, f, t.itemId, t.numAttr);
7 == p.t ? o += "-" + g : 18 == p.t ? o += "+" + g + "%" : o += "+" + g;
}
}
return o;
};
t.prototype.getOnlyEquipEffectDestr = function(t, e) {
var o = n.getItem(t, "item"), i = "";
if (1 == o.Type && o.Effect) {
var a = o.Effect, s = n.getItem(a, "suit"), l = 0, c = s.type, p = s.id, h = n.suitTypeObj[c];
if (0 == c) {
if (h) {
h.sort(function(t, e) {
return e.level - t.level;
});
for (var u = 0; u < h.length; u++) if (e.hasOwnProperty(h[u].name)) {
l += e[h[u].name].num;
if (h[u].id == a) continue;
}
}
} else if (h) {
h.sort(function(t, e) {
return e.level - t.level;
});
for (u = 0; u < h.length; u++) if (e.hasOwnProperty(h[u].name)) {
l += e[h[u].name].num;
if (h[u].id == a) break;
}
}
var f = 0, d = 0;
for (var g in e) if (c == e[g].type && p == e[g].id) {
d += e[g].num;
a != g && parseInt(e[g].level) < parseInt(s.level) && f++;
}
i += "\n";
i += "【" + r.getText(s.name) + "】(" + d + "/" + s.num + ")\n";
for (u = 1; u <= s.num; ++u) {
var m = s["attribute" + u];
if (m.length > 0) if (0 == m[0]) {
var y = n.getItem(m[1], "skill");
i += r.getText(3506).replace(/\{1\}/, u) + r.getText(y.Name) + (u > f && u <= l ? "  ✓" : "") + "\n";
} else {
var v = n.getItem(m[0], "setattributes");
i += r.getText(3506).replace(/\{1\}/, u) + r.getText(v.name) + (m[1] >= 0 ? "+" : "-") + m[1] + (v.percentage ? "%" : "") + (u > f && u <= l ? "  ✓" : "") + "\n";
}
}
}
return i;
};
t.prototype.getEquipOtherRandAtt = function(t, e) {
var o = [], i = n.getItem(t.itemId, "item"), r = "B";
4 == t.numAttr ? r = "A" : 5 == t.numAttr && (r = "S");
var a = n.getItem(i.EquipType, "equip_random"), s = n.getItem(r, "equip_random"), l = {}, c = a.Atk * s.Atk, p = a.Def * s.Def, h = a.BreakDef * s.BreakDef, u = a.HP * s.HP, f = a.Hit * s.Hit, d = a.Dodge * s.Dodge, g = a.Wearable * s.Wearable, m = a.PrimaryAttr * s.PrimaryAttr, y = a.WeaponCoe * s.WeaponCoe, v = a.InterDamRes * s.InterDamRes;
c > 0 && (l[1] = !0);
p > 0 && (l[2] = !0);
h > 0 && (l[3] = !0);
u > 0 && (l[4] = !0);
f > 0 && (l[5] = !0);
d > 0 && (l[6] = !0);
g > 0 && (l[7] = !0);
if (m > 0 && !(e.hasOwnProperty(8) || e.hasOwnProperty(9) || e.hasOwnProperty(10) || e.hasOwnProperty(11))) {
l[8] = !0;
l[9] = !0;
l[10] = !0;
l[11] = !0;
}
y > 0 && (1 == i.WeaponType ? l[13] = !0 : 2 == i.WeaponType ? l[14] = !0 : 3 == i.WeaponType ? l[15] = !0 : 4 == i.WeaponType ? l[16] = !0 : 5 == i.WeaponType ? l[17] = !0 : 6 == i.WeaponType && (l[12] = !0));
v > 0 && (l[18] = !0);
var _ = [ 48, 49, 1079, 2, 46, 47, 1081, 41, 42, 44, 43, 1073, 1074, 1075, 1076, 1077, 1078, 1080 ];
for (var S in l) {
var M = {
id: parseInt(S),
nameId: _[parseInt(S) - 1]
};
e.hasOwnProperty(S) || o.push(M);
}
return o;
};
t.prototype.getEquipEffectDestr = function(t) {
var e = n.getItem(t, "item"), o = "";
if (1 == e.Type && e.Effect) {
var i = e.Effect, a = n.getItem(i, "suit"), s = p.playerInfo.entity.getRealSuitNum(i);
o += "\n";
o += "【" + r.getText(a.name) + "】(" + s + "/" + a.num + ")\n   ";
for (var l = this.getOneselfSuitNum(i), c = this.getMaxSuitNum(i), h = 1; h <= a.num; ++h) {
var u = a["attribute" + h];
if (u.length > 0) if (0 == u[0]) {
var f = n.getItem(u[1], "skill");
o += (h > c && h <= l ? "<color=#000000>" : "<color=#999999>") + r.getText(3506).replace(/\{1\}/, h) + r.getText(f.Name) + "</color>\n   ";
} else {
var d = n.getItem(u[0], "setattributes");
o += (h > c && h <= l ? "<color=#000000>" : "<color=#999999>") + r.getText(3506).replace(/\{1\}/, h) + r.getText(d.name) + (u[1] >= 0 ? "+" : "-") + u[1] + (d.percentage ? "%" : "") + "</color>\n   ";
}
}
}
return o;
};
t.prototype.getSuitEquipEffectDestr = function(t) {
var e = n.getItem(t, "item"), o = "";
if (1 == e.Type && e.Effect) for (var i = e.Effect, a = n.getItem(i, "suit"), s = 1; s <= a.num; ++s) {
var l = a["attribute" + s];
if (l.length > 0) if (0 == l[0]) {
var c = n.getItem(l[1], "skill");
o += "<color=#000000>" + r.getText(3506).replace(/\{1\}/, s) + r.getText(c.Name) + "</color>\n";
} else {
var p = n.getItem(l[0], "setattributes");
o += "<color=#000000>" + r.getText(3506).replace(/\{1\}/, s) + r.getText(p.name) + (l[1] >= 0 ? "+" : "-") + l[1] + (p.percentage ? "%" : "") + "</color>\n";
}
}
return o;
};
t.prototype.getInhertEqItemDesFunc = function(t) {
var e = n.getItem(t.itemId, "item"), o = "";
if (a.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) o = this.getInhertEquipDesCommon(t, a.InhertEquipModel.allInhertEquips[t.uID]); else {
o = this.getEquipDesc(e);
o += this.getEquipBaseAttrDes(t);
o += this.getEpEffectDestr(t.itemId);
}
return o + i.InventoryModel.getCycleNotRemainDes(e);
};
t.prototype.getEpEffectDestr = function(t) {
var e = p.playerInfo.entity, o = n.getItem(t, "item"), i = "";
if (1 == o.Type && o.Effect) {
var a = o.Effect, s = n.getItem(a, "suit"), l = e.getRealSuitNum(a);
i += "\n";
i += "【" + r.getText(s.name) + "】(" + l + "/" + s.num + ")\n";
for (var c = 1; c <= s.num; ++c) {
var h = s["attribute" + c];
if (h.length > 0) if (0 == h[0]) {
var u = n.getItem(h[1], "skill");
i += r.getText(3506).replace(/\{1\}/, c) + r.getText(u.Name) + (c <= l ? "  ✓" : "") + "\n";
} else {
var f = n.getItem(h[0], "setattributes");
i += r.getText(3506).replace(/\{1\}/, c) + r.getText(f.name) + (h[1] >= 0 ? "+" : "-") + h[1] + (f.percentage ? "%" : "") + (c <= l ? "  ✓" : "") + "\n";
}
}
}
return i;
};
t.prototype.getInhertEquipDesCommon = function(t, e) {
var o = n.getItem(e, "item"), i = c.MadUtilsTS.copyDataToNewData(t), a = n.getItem(i.itemId, "item"), s = r.getText(o.Description) + "\n";
s += this.getItemOrEquipBaseAttr(a);
s += this.getEquipBaseAttrDes(i);
return (s += this.getEpEffectDestr(e)) + this.getEquipSkillAttr(o);
};
t.prototype.getEquipOrUid = function(t) {
var e = 0, o = i.InventoryModel.equipmentDic;
if (o.hasOwnProperty(t)) {
var r = n.getItem(t, "item"), a = p.playerInfo.entity.getEquipment(r.EquipType);
if (a && a.id == t) {
if (o[t].num > 1) return t;
} else if (o[t].num > 0) return t;
}
var s = i.InventoryModel.getSpecEqArrByItemID(t);
if (null == s) return e;
for (var l = 0; l < s.length; l++) if (s[l].itemID == t) {
var c = n.getItem(t, "item"), h = p.playerInfo.entity.getEquipment(c.EquipType);
if (h) {
if (h.id != s[l].id && 1 == s[l].numAttr) {
e = s[l].id;
break;
}
} else if (1 == s[l].numAttr) {
e = s[l].id;
break;
}
}
return e;
};
t.prototype.judgeCollectItem = function(t) {
var e = !1;
if (l.RoleBaseInfo.getItemObj().hasOwnProperty(t)) return !0;
var o = i.InventoryModel.equipmentDic;
if (o.hasOwnProperty(t)) {
var r = n.getItem(t, "item"), a = p.playerInfo.entity.getEquipment(r.EquipType);
if (a && a.id == t) {
if (o[t].num > 1) return !0;
} else if (o[t].num > 0) return !0;
}
var s = i.InventoryModel.getSpecEqArrByItemID(t);
if (null == s) return e;
for (var c = 0; c < s.length; c++) if (s[c].itemID == t) {
var h = n.getItem(t, "item"), u = p.playerInfo.entity.getEquipment(h.EquipType);
if (u) {
if (u.id != s[c].id && 1 == s[c].numAttr) {
e = !0;
break;
}
} else if (1 == s[c].numAttr) {
e = !0;
break;
}
}
return e;
};
t.prototype.getOneselfSuitNum = function(t) {
var e = p.playerInfo.entity, o = n.getItem(t, "suit").type;
if (0 == o) return e.getSuitNum(t);
var i = n.suitTypeObj[o];
i.sort(function(t, e) {
return e.level - t.level;
});
for (var r = 0, a = 0; a < i.length; a++) {
r += e.getSuitNum(i[a].id);
if (i[a].id == t) break;
}
return r;
};
t.prototype.getMaxSuitNum = function(t) {
var e = p.playerInfo.entity, o = n.getItem(t, "suit"), i = o.type;
if (0 == i) return 0;
var r = n.suitTypeObj[i];
r.sort(function(t, e) {
return e.level - t.level;
});
for (var a = 0, s = 0; s < r.length; s++) {
var l = n.getItem(r[s].id, "suit");
r[s].id != t && parseInt(o.level) < parseInt(l.level) && (a += e.getSuitNum(r[s].id));
}
cc.log("当前套装数量是多少= " + a);
return a;
};
t.prototype.isDemonedEquip = function(t) {
return !!t.crystalIds;
};
t.prototype.chaosAttrSplit = function(t, e) {
e || (e = {});
var o = [ 2425, 2627, 2829 ];
for (var i in t) {
var n = parseInt(t[i]);
if (o.indexOf(parseInt(i)) >= 0) {
var r = i.slice(0, 2), a = i.slice(2);
e[r] = (e[r] ? e[r] : 0) + n;
e[a] = (e[a] ? e[a] : 0) + n;
} else 3001 == parseInt(i) ? e[9] = (e[9] ? e[9] : 0) + n : e[i] = (e[i] ? e[i] : 0) + n;
}
return e;
};
t.prototype.chaosAttrSplit2 = function(t, e) {
e || (e = []);
for (var o = [ 2425, 2627, 2829 ], i = 0; i < t.length; i++) {
var n = "" + t[i];
if (o.indexOf(parseInt(n)) >= 0) {
var r = n.slice(0, 2), a = n.slice(2);
e.indexOf(r) < 0 && e.push(r);
e.indexOf(a) < 0 && e.push(a);
} else 3001 == parseInt(n) ? e.indexOf("9") < 0 && e.push("9") : e.indexOf(n) < 0 && e.push(n);
}
return e;
};
return t;
}();
o.EqUtils = new h();
cc._RF.pop();
}, {
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../models/InhertEquipModel": "InhertEquipModel",
"../models/InventoryModel": "InventoryModel",
"../models/TowerModel": "TowerModel",
"../models/vos/PlayerInfo": "PlayerInfo",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./MadUtilsTS": "MadUtilsTS"
} ],