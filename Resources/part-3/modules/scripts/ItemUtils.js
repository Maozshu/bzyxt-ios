ItemUtils: [ function(t, e) {
"use strict";
cc._RF.push(e, "e03c54sk+FM9IDfzUR3RW9s", "ItemUtils");
var o = t("./ConfigMgr"), i = {
type2Key: {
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
},
getFluctdBonusVByType: function(t, e, i, n) {
var r = o.getItem(i, "item"), a = o.getItem(r.equiplevel, "random_attribute"), s = this.getRdAttrType(t), l = o.getItem(s, "random_config"), c = a[this.type2Key[s]];
c *= l[n];
return this.getFluctdBonusV(c, e, l.Fluctuate);
},
getFluctdBonusV: function(t, e, o) {
var i = Math.floor(t * o * .01 + .5);
i < 1 && (i = 1);
var n = t - i * e;
n <= 1 && (n = 1);
return Math.floor(n);
},
getRdAttrType: function(t) {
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
},
parseEq: function(t, e) {
if (!e) return {
itemID: t,
num: 1
};
var o = {};
o.id = parseInt(t);
o.type = e[0];
if (1 == o.type) {
o.itemID = o.id;
o.num = e[1];
e[2] && (o.weaponSkinId = e[2]);
} else {
o.itemID = e[1];
o.num = 1;
o.attrs = e[2];
var i = 0;
for (var n in o.attrs) ++i;
o.numAttr = i;
o.crystalIds = e[3] ? e[3] : null;
e[4] && (o.weaponSkinId = e[4]);
}
return o;
},
parseCrystalData: function(t) {
var e = {};
if (t) for (var o in t) {
var i = t[o], n = {};
n.itemId = i[0];
Object.keys(i[1]).length > 0 && (n.attrMap = i[1]);
i[2] > 0 && (n.skillId = i[2]);
n.inlayEquipIds = i[3];
e[parseInt(o)] = n;
}
return e;
},
getDemonEquipBonus: function(t) {
for (var e = {}, i = o.getItem(t, "equip_punch").data.split("|"), n = 0; n < i.length; n++) {
var r = i[n].split(",");
r.length > 1 && (e[r[0]] = (e[r[0]] ? e[r[0]] : 0) + parseInt(r[1]));
}
return this.chaosAttrSplit(e);
},
chaosAttrSplit: function(t, e) {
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
}
};
e.exports = i;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr"
} ],