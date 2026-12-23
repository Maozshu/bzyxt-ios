BattleTest: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2929cDusvdF874p5deAmID4", "BattleTest");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleTest = void 0;
var i = t("./MadUtils"), n = t("../battlesystem/BattleSystem"), r = t("../battlesystem/NpcBattleEntity"), a = t("../battlesystem/SkillTypes"), s = t("./MadUtilsTS"), l = t("../gameconfigs/CFMgr"), c = function() {
function t() {
this.userData = {
actionArr: [ {
t: 1,
id: 81813,
skillID: 1991,
useMp: !1
}, {
t: 1,
id: 81813,
skillID: 1130,
useMp: !1
}, {
t: 1,
id: 81813,
skillID: "1087",
useMp: !0
}, {
t: 1,
id: 81813,
skillID: "1087",
useMp: !0
}, {
t: 1,
id: 81813,
skillID: 1130,
useMp: !1
} ],
seed: 1732689935787,
win: !0,
warData: {
AttckData: {
baseValueAy: [ "", "隐忍灬小喵无", 0, 1, 279, 292, 317, 30, 30, 30, 60, 3e3, 4100, 100, 0, 20, 0, 0, 25e7, 50, 20, 100, 0, 0, 100, 100, 0, 20405, 23692, 9814, 0, 100, 0, 600, 0, 19832, 0, 30, 30, 30, 60, 0, 0, 0, null, null, null, null, null, 2, 9, {
1: -30,
2: -30,
3: 50
}, {} ],
roleID: 81813,
skillMap: {
1: [ 600, 0, 599 ],
2: [ 600, 0, 599 ],
3: [ 600, 0, 599 ],
4: [ 600, 0, 599 ],
5: [ 600, 0, 599 ],
6: [ 600, 0, 599 ],
7: [ 600, 0, 599 ],
8: [ 600, 0, 599 ],
9: [ 600, 0, 599 ],
1003: [ 600, 0, 559 ],
1007: [ 600, 0, 559 ],
1008: [ 600, 0, 559 ],
1015: [ 600, 0, 559 ],
1042: [ 1, 0, 1 ],
1051: [ 1, 0, 1 ],
1055: [ 1, 0, 1 ],
1056: [ 1, 0, 1 ],
1057: [ 1, 0, 1 ],
1058: [ 1, 0, 1 ],
1059: [ 1, 0, 1 ],
1083: [ 600, 0, 559 ],
1085: [ 600, 0, 559 ],
1087: [ 600, 0, 559 ],
1090: [ 600, 0, 559 ],
1095: [ 600, 0, 559 ],
1096: [ 600, 0, 559 ],
1111: [ 600, 0, 559 ],
1112: [ 600, 0, 559 ],
1114: [ 600, 0, 559 ],
1116: [ 600, 0, 559 ],
1119: [ 600, 0, 559 ],
1126: [ 1, 0, 1 ],
1128: [ 1, 0, 1 ],
1130: [ 1, 0, 1 ],
1139: [ 1, 0, 1 ],
1140: [ 1, 0, 1 ],
1141: [ 1, 0, 1 ],
1142: [ 1, 0, 1 ],
1175: [ 600, 0, 559 ],
1177: [ 1, 0, 1 ],
1228: [ 600, 0, 559 ],
1240: [ 600, 0, 559 ],
1241: [ 1, 0, 1 ],
1242: [ 1, 0, 1 ],
1257: [ 1, 0, 1 ],
1258: [ 1, 0, 1 ],
1259: [ 1, 0, 1 ],
1265: [ 600, 0, 559 ],
1266: [ 1, 0, 1 ],
1269: [ 600, 0, 559 ],
1270: [ 600, 0, 559 ],
1275: [ 1, 0, 1 ],
1276: [ 1, 0, 1 ],
1277: [ 1, 0, 1 ],
1278: [ 1, 0, 1 ],
1279: [ 1, 0, 1 ],
1280: [ 1, 0, 1 ],
1323: [ 1, 0, 1 ],
1337: [ 1, 0, 1 ],
1341: [ 600, 0, 559 ],
1343: [ 1, 0, 1 ],
1344: [ 1, 0, 1 ],
1399: [ 1, 0, 1 ],
1402: [ 600, 0, 559 ],
1403: [ 1, 0, 1 ],
1404: [ 1, 0, 1 ],
1405: [ 1, 0, 1 ],
1406: [ 1, 0, 1 ],
1408: [ 1, 0, 1 ],
1409: [ 600, 0, 559 ],
1410: [ 1, 0, 1 ],
1411: [ 1, 0, 1 ],
1412: [ 600, 0, 559 ],
1413: [ 1, 0, 1 ],
1414: [ 1, 0, 1 ],
1415: [ 1, 0, 1 ],
1492: [ 600, 0, 559 ],
1493: [ 1, 0, 1 ],
1494: [ 1, 0, 1 ],
1495: [ 1, 0, 1 ],
1623: [ 1, 0, 1 ],
1908: [ 600, 0, 559 ],
1909: [ 1, 0, 1 ],
1917: [ 600, 0, 559 ],
1918: [ 1, 0, 1 ],
1931: [ 1, 0, 1 ],
1991: [ 600, 0, 559 ],
2005: [ 1, 0, 1 ],
2087: [ 600, 0, 559 ]
},
WeapToSkill: {
2: 1111,
3: 1119,
4: "1087",
5: 2,
6: 3,
7: 4,
8: 5,
9: 6
},
inherit: null,
addAtt: [ 0, 0, 0, 0 ],
equips: {
9562: [ 1, 1 ],
9568: [ 1, 1 ],
26006: [ 1, 1 ],
27006: [ 1, 1 ]
},
equipments: {
1: 9562,
2: 9568,
3: null,
4: null,
5: null,
6: null,
7: null,
8: 26006,
9: 27006
},
veinObj: [ 0, {} ],
itemSkill: [ 1193, 1371, 1388 ],
skillGraspData: {
1003: {
rare: 3,
slot: [ 10034, 10043, 10053 ]
},
1008: {
rare: 3,
slot: [ 10241, 10251, 10257 ]
},
1015: {
rare: 3,
slot: [ 10367, 10378, 10362 ]
},
1085: {
rare: 3,
slot: [ 10173, 10179, 10183 ]
},
1095: {
rare: 3,
slot: [ 10990, 10995, 11e3 ]
},
1096: {
rare: 3,
slot: [ 10713, 10723, 10728 ]
},
1265: {
rare: 3,
slot: [ 10677, 10668, 10672 ]
},
1270: {
rare: 3,
slot: [ 10505, 10510, 10515 ]
},
1409: {
rare: 3,
slot: [ 10933, 10937, 10943 ]
},
1412: {
rare: 3,
slot: [ 10339, 10343, 10351 ]
},
1492: {
rare: 3,
slot: [ 10876, 10881, 10888 ]
}
},
talentMap: {
1001: 5,
2001: 4,
2002: 4,
3001: 3,
4001: 3,
4002: 3,
4003: 3,
4004: 3,
5001: 1,
6001: 5,
6002: 5,
7001: 3,
8001: 5,
8002: 5,
9001: 3,
9002: 4,
10001: 4,
11001: 1,
12001: 2,
12002: 2,
12003: 2,
12004: 2,
13001: 2,
13002: 2,
14001: 2,
15001: 2,
16001: 6,
16003: 6,
17001: 6,
18001: 3,
18002: 2,
19001: 1,
19002: 10,
20001: 4,
20002: 4,
20003: 4,
20004: 4,
21001: 4,
21002: 4,
22001: 2,
22002: 3,
23001: 1,
24001: 1,
25001: 6,
25002: 5,
26001: 1,
26002: 1,
27001: 5,
28001: 5,
28002: 5,
29001: 1,
29002: 1,
30001: 1,
31001: 4,
31002: 4,
32001: 4,
32002: 4,
32003: 4,
32004: 4,
33001: 1,
34001: 4,
34002: 4,
35001: 2,
36001: 1,
36002: 1,
37001: 3,
38001: 1,
39001: 4,
39002: 4,
40001: 5,
41001: 6,
41003: 6,
42001: 6,
43001: 1,
43002: 1,
44001: 2,
45001: 1,
46001: 5,
46002: 5,
47001: 1,
47003: 1,
48001: 4,
48002: 4,
48003: 4,
49001: 5,
49002: 5,
50001: 1,
51001: 1
},
treasure: {
8: 1,
9: 1,
10: 1,
11: 1,
12: 1,
13: 1,
18: 1,
19: 1,
20: 1,
22: 1,
23: 1,
24: 1,
25: 1,
37: 1,
38: 1,
39: 1,
40: 1,
63: 1,
84: 1,
146: 1,
241: 1,
253: 1,
271: 1,
272: 1,
273: 1,
274: 1,
279: 1,
280: 1,
281: 1,
282: 1,
298: 1,
326: 1,
327: 1,
328: 1,
329: 1,
340: 833,
370: 1
},
outwitSkill: 1991,
weapToSkinData: {},
floorBuff: 8,
eliteBuffs: []
},
EnemyData: {
baseValueAy: [ "", "疤面佛", 0, 0, 282, 301, 318, 35, 35, 35, 35, 6800, 4100, 110, 10, 20, 0, 0, 25e7, 50, 20, 100, 0, 0, 100, 100, 0, 12280, 35765, 3800, 0, 100, 0, 600, 0, 19240, 0, 35, 35, 35, 35, 0, 0, 0, null, null, null, null, null, 1, 11, {}, {} ],
roleID: 54775,
youngTimes: 0,
skillMap: {
1: [ 600, 0, 599 ],
2: [ 600, 0, 599 ],
3: [ 600, 0, 599 ],
4: [ 600, 0, 599 ],
5: [ 600, 0, 599 ],
6: [ 600, 0, 599 ],
7: [ 600, 0, 599 ],
8: [ 600, 0, 599 ],
9: [ 600, 0, 599 ],
1007: [ 600, 0, 559 ],
1025: [ 600, 0, 559 ],
1031: [ 600, 0, 559 ],
1055: [ 1, 0, 1 ],
1056: [ 1, 0, 1 ],
1057: [ 1, 0, 1 ],
1065: [ 1, 0, 1 ],
1090: [ 600, 0, 559 ],
1095: [ 600, 0, 559 ],
1111: [ 600, 0, 559 ],
1112: [ 600, 0, 559 ],
1119: [ 600, 0, 559 ],
1139: [ 1, 0, 1 ],
1177: [ 1, 0, 1 ],
1178: [ 1, 0, 1 ],
1337: [ 1, 0, 1 ],
1402: [ 600, 0, 559 ],
1403: [ 1, 0, 1 ],
1404: [ 1, 0, 1 ],
1405: [ 1, 0, 1 ],
1492: [ 600, 0, 559 ],
1493: [ 1, 0, 1 ],
1494: [ 1, 0, 1 ],
1495: [ 1, 0, 1 ],
1623: [ 1, 0, 1 ],
1908: [ 600, 0, 559 ],
1909: [ 1, 0, 1 ]
},
WeapToSkill: {
2: 1908,
3: 1119,
4: 1492,
5: 2,
6: 3,
7: 4,
8: 5,
9: 6
},
addAtt: [ 0, 0, 0, 0 ],
inherit: null,
equipments: {
1: 9569,
2: 9575,
3: null,
4: null,
5: null,
6: null,
7: null,
8: 2653,
9: 2726
},
equips: {
2653: [ 1, 1 ],
2726: [ 1, 1 ],
9569: [ 1, 1 ],
9575: [ 1, 1 ]
},
skillGraspData: {
1095: {
rare: 3,
slot: [ 11001, 10988, 10997 ]
},
1492: {
rare: 3,
slot: [ 10887, 10894, 10891 ]
}
},
veinObj: [ 0, {} ],
itemSkill: [ 1193, 1379 ],
talentMap: {
1001: 5,
2001: 4,
2002: 4,
3001: 3,
4001: 3,
4002: 3,
4003: 3,
4004: 3,
5001: 1,
6001: 5,
6002: 5,
7001: 3,
8001: 5,
8002: 5,
9001: 3,
9002: 4,
10001: 4,
11001: 1,
12001: 2,
12002: 2,
12003: 2,
12004: 2,
13001: 2,
13002: 2,
14001: 2,
14002: 1,
15001: 2,
16001: 6,
16002: 6,
16003: 6,
17001: 6,
17002: 6,
17003: 6,
18001: 3,
18002: 2,
19001: 1,
19002: 10,
20001: 4,
20002: 4,
20003: 4,
20004: 4,
21001: 4,
21002: 4,
22001: 2,
22002: 3,
23001: 1,
24001: 1,
25001: 6,
25002: 5,
26001: 1,
26002: 1,
27001: 5,
28001: 5,
28002: 5,
29001: 1,
29002: 1,
30001: 1,
31001: 4,
31002: 4,
32001: 4,
32002: 4,
32003: 4,
32004: 4,
33001: 1,
34001: 4,
34002: 4,
35001: 2,
36002: 1,
37001: 3,
38001: 1,
39001: 4,
39002: 4,
40001: 5,
41001: 6,
41002: 6,
41003: 6,
42001: 6,
42002: 6,
42003: 6,
43002: 1,
44001: 2,
45001: 1,
46001: 5,
46002: 5,
47001: 1,
47002: 1,
47003: 1,
48001: 4,
48002: 4,
48003: 4,
48004: 4,
49001: 5,
49002: 5,
50001: 1,
51001: 1,
52001: 1,
52002: 1,
52003: 1
},
treasure: {
32: 1,
76: 1,
110: 1,
214: 1,
236: 1,
241: 1,
245: 1,
246: 1,
253: 1,
255: 1,
256: 1,
258: 1,
259: 1,
261: 1,
262: 1,
272: 1,
275: 1,
277: 1,
278: 1,
279: 1,
281: 1,
282: 1,
298: 1,
303: 1,
326: 1,
340: 2,
363: 1
},
weapToSkinData: {}
}
}
};
}
t.prototype.CheckRoguePVPBattleResult = function() {
var t = this.userData, e = t.actionArr, o = t.warData;
if (o.AttckData.floorBuff) {
var r = l.getItem(o.AttckData.floorBuff, "rogue_floorbuff");
if (r) {
o.AttckData.rogueFloorBuffs = r.playerbuff;
o.EnemyData.rogueFloorBuffs = r.enemybuff;
}
}
i.parsePlayerData(o.AttckData);
var a = i.createPlayerBattleEntity(o.AttckData);
i.parsePlayerData(o.EnemyData);
var s = i.createPlayerBattleEntity(o.EnemyData);
a.roguePvpDmg = !0;
s.roguePvpDmg = !0;
s.hp.init();
s.mp.init();
s.initialHp = s.hp.remaining;
s.initialHpLimit = s.hp.limit;
s.auto = !0;
var c = new n(t.seed, a, s, !1);
this.runActions(c, e);
var p = c.esced, h = c.finTarget, u = !p && h == a.battleID, f = u === t.win;
console.log("======肉鸽pvp验证=========" + u + " pass " + f);
};
t.prototype.CheckRoguePVEBattleResult = function() {
var t = this.userData, e = t.npcID, o = t.actionArr, a = t.warData;
i.parsePlayerData(a);
var s = i.createPlayerBattleEntity(a), l = this.generateNpcData(a.npcArr, e), c = new r();
i.initRivalEntity(c, l);
c.battleID = e;
c.battleID == s.battleID && (c.battleID += 1);
if (a.hasOwnProperty("isBoss")) {
s.isBoss = a.isBoss;
c.isBoss = a.isBoss;
}
var p = new n(t.seed, s, c, !1);
this.runActions(p, o);
var h = p.esced, u = p.finTarget, f = !h && u == s.battleID, d = (s.coins, []);
for (var g in s.treasureBuffIds) {
var m = s.treasureBuffIds[g];
s.buffIdNums[g] > 0 && d.push(m[1]);
}
t.win;
console.log("=========pve===========", f, t.win);
};
t.prototype.generateNpcData = function(t, e) {
var o = {};
o.NpcID = e;
var i = l.getItem(e, "npc");
o.NpcName = i.NpcName;
o.ModelID = i.ModelID;
o.bili = t[0];
o.shenfa = t[1];
o.gengu = t[2];
o.wuxing = t[3];
o.exp = t[4];
o.HP = t[5];
o.MP = t[6];
o.Attack = t[7];
o.Hit = t[8];
o.Miss = t[18];
o.Defense = t[9];
o.face = t[10];
o.sex = t[11];
o.Weapon = t[12];
o.Equip = t[13];
o.AI = t[19];
o.jineng = t[14];
o.qinggong = t[15];
o.neigong = t[16];
l.getItem(o.jineng[0], "skill").Type == a.FIST ? o.fistSkill = [ o.jineng[0], o.jineng[1] ] : o.fistSkill = [ 1, o.jineng[1] ];
cc.log("NPCLevel>>>>>>>>>>>>>>>:::::::" + o.jineng[1]);
o.AttributeType = t[17];
o.BreakDef = t[20];
o.InterDamRes = t[21];
o.Type = i.Type;
if (t[22]) {
for (var n = {}, r = 0; r < i.meridians.length; ++r) for (var c = i.meridians[r], p = l.getItem(c, "meridians"), h = 1; ;++h) {
var u = "acupoint" + h;
if (!p.hasOwnProperty(u)) break;
for (var f = t[22], d = p[u], g = 0; g < d.length; ++g) n[d[g]] = f;
}
o.acpLvDic = n;
}
o.HardModel = t[23];
o.fistCo = o.swordCo = o.bladeCo = o.stickCo = o.whipCo = o.hiddenCo = t[24];
t[25] && (o.excess = t[25]);
t[26] && (o.jineng_trick = t[26]);
t[27] && (o.excess_trick = t[27]);
o.skillID2Level = s.MadUtilsTS.getNpcSkLvDic(o);
return o;
};
t.prototype.runActions = function(t, e) {
t.start();
for (var o = 0; o < e.length; ++o) {
var i = e[o];
switch (i.t) {
case 1:
t.castSkill(i.id, i.skillID, 0, i.useMp);
break;

case 2:
t.usePotion(i.id, i.itemID);
break;

case 3:
t.breathe(i.id);
break;

case 4:
t.concede(i.id);
break;

default:
t.escape(i.id);
}
if (t.over) break;
}
};
return t;
}();
o.BattleTest = new c();
cc._RF.pop();
}, {
"../battlesystem/BattleSystem": "BattleSystem",
"../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../battlesystem/SkillTypes": "SkillTypes",
"../gameconfigs/CFMgr": "CFMgr",
"./MadUtils": "MadUtils",
"./MadUtilsTS": "MadUtilsTS"
} ],