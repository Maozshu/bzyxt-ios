CFMgr: [ function(t, e) {
"use strict";
cc._RF.push(e, "38964xGX3NGy7qBq5WaNwF0", "CFMgr");
var o = t("./vos/CircleTaskVO"), i = (t("./vos/LevelVO"), t("./vos/ConfigItemVO"), 
t("./vos/CFSkillVO"), t("./vos/FeatVO"), t("./vos/CfBuffVO"), t("./vos/RandEqAttrVO"), 
t("./vos/ConstVO")), n = t("./GlobalData"), r = t("./AppData"), a = t("./vos/DropItVO"), s = t("../utils/CryptoMgr"), l = t("../mgrs/DebugMgr"), c = t("./Platform");
e.exports = {
dic: {},
likenessArr: [],
illustraSkill: {
2: [],
3: [],
4: [],
5: [],
6: [],
7: [],
8: [],
9: []
},
worldMapSceneMap: {},
npcTask: {},
arr: [ 2772308681, 953102413, 3144159683, 1933614864, 302462122, 1554567905, 551335299, 2202921618, 3454279921, 1080216207 ],
guideTaskMap: {},
guideTaskNpcData: {},
newTaskActionData: {},
bigSkill: {},
illustraSkill1: {},
rogueItemSuitTypeMap: {},
rogueTalentMap: {},
rogueTalentMap2: {},
helperActionGroups: {},
rogueSkillSeasonMap: {},
eliteBossTaskArray: [],
wifeAndParnertMap: {},
init: function(t) {
this.dic = {};
this.likenessArr = [];
this.illustraSkill = {
2: [],
3: [],
4: [],
5: [],
6: [],
7: [],
8: [],
9: []
};
this.worldMapSceneMap = {};
this.npcTask = {};
this.arr = [ 2772308681, 953102413, 3144159683, 1933614864, 302462122, 1554567905, 551335299, 2202921618, 3454279921, 1080216207 ];
this.guideTaskMap = {};
this.guideTaskNpcData = {};
this.newTaskActionData = {};
for (var e, n, a, l = 0; l < t.length; ++l) {
var p = t[l];
if (p.json) this.dic[p.name] = p.json; else if (p.text) {
if ("badword" == p.name) {
e = s.decrypt(p.text, this.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
continue;
}
if ("badword2" == p.name) {
this.badWordData2 = s.decrypt(p.text.slice(1), this.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
continue;
}
if ("badword4399h5" == p.name) {
n = s.decrypt(p.text, this.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
continue;
}
if ("badWordH5Baidu" == p.name) {
a = s.decrypt(p.text, this.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
continue;
}
} else {
for (var h = {}, u = p._nativeAsset.data, f = u[0], d = 1; d < u.length; ++d) {
var g = u[d], m = null;
switch (p.name) {
case "circle_task":
m = new o();
break;

default:
m = {};
}
for (var y = 0; y < f.length; ++y) "__name__" !== f[y] && (m[f[y]] = g[y]);
h[g[0]] = m;
}
var v = p.name;
"skill1" == v && (v = "feat");
this.dic[v] = h;
}
}
r.platfStr == c.P4399 ? this.badWordData = n : r.platfStr == c.H5BAIDU ? this.badWordData = a : this.badWordData = e;
var _ = this.dic.constant;
for (var S in _) switch (parseInt(S)) {
case 1:
case 2:
case 3:
case 4:
case 5:
case 6:
case 7:
case 14:
case 17:
case 21:
case 22:
case 33:
case 40:
case 43:
case 47:
case 48:
case 58:
case 59:
case 61:
case 62:
case 89:
case 90:
case 148:
var M = new i();
M.Date = _[S].Date;
_[S] = M;
}
this.skillLevel = this.getTable("level");
this.age_attr = this.parseAgeAttr(this.getTable("age_attribute"));
this.dic.age_attr = this.age_attr;
this.createRoleData = this.getTable("creat_role");
this.baseface = this.getTable("baseface");
this.face = this.getTable("face");
this.body = this.getTable("body");
this.likeness = this.getTable("likability");
this.drop = this.parseDrop("drop");
this.newTaskTable = this.getTable("tasknew");
this.item = this.getTable("item");
this.illstrateParseData();
this.getBodyValRange();
this.getMaxSkillLevel();
this.parseProtoID();
this.setLikenessDatas();
this.setChiefDiscipleData();
this.setGuideMapData();
this.setNpcOfTask();
this.setChiefDiscipleData();
this.setGuideTaskData();
this.setGuideTaskNpcData();
this.setNewTaskActionData();
this.setNewSharePic();
this.setNewSkillQualityData();
this.setSuitTypeData();
this.setRogueItemSuitTypeData();
this.setRogueTalentMapData();
this.setHelpActData();
this.setRogueSeasonSkillMap();
this.setEliteBossData();
this.setWifeAndPartnerData();
},
setRogueSeasonSkillMap: function() {
var t = this.getTable("rogue_book");
this.rogueSkillSeasonMap = {};
for (var e in t) {
var o = t[e];
o.skill_open > 0 && (this.rogueSkillSeasonMap[o.skill[0]] = o.skill_open);
}
},
getRogueSkillSeason: function(t) {
return this.rogueSkillSeasonMap.hasOwnProperty(t) ? this.rogueSkillSeasonMap[t] : 0;
},
setHelpActData: function() {
var t = this.getTable("helperAct");
this.helperActionGroups = {};
for (var e in t) {
var o = t[e], i = o.group, n = this.helperActionGroups[i];
n || (n = this.helperActionGroups[i] = []);
n.push(o);
}
for (var r in this.helperActionGroups) this.helperActionGroups[r].sort(function(t, e) {
return t.id == e.id ? 0 : t.id > e.id ? 1 : -1;
});
},
setGuideTaskNpcData: function() {
for (var t in this.guideTaskMap) {
var e = this.guideTaskMap[t].ReceiveNpc;
if (parseInt(e) > 0) {
this.guideTaskNpcData.hasOwnProperty(e) || (this.guideTaskNpcData[e] = []);
this.guideTaskNpcData[e].push(t);
}
}
},
getResultItem: function(t) {
var e = this.getTable("battle_result");
return t <= 20 ? e[20] : t <= 50 ? e[50] : e[100];
},
setNpcOfTask: function() {
for (var t in this.newTaskTable) if (this.npcTask.hasOwnProperty(this.newTaskTable[t].ReceiveNpc)) this.npcTask[this.newTaskTable[t].ReceiveNpc].push(t); else {
this.npcTask[this.newTaskTable[t].ReceiveNpc] = [];
this.npcTask[this.newTaskTable[t].ReceiveNpc].push(t);
}
},
getNpcTask: function(t) {
return this.npcTask.hasOwnProperty(t) ? this.npcTask[t] : [];
},
setLikenessDatas: function() {
this.likenessArr = [];
var t = 0;
for (var e in this.likeness) {
t++;
this.likenessArr.push(this.likeness[t]);
}
},
getAgeStat: function(t) {
return this.age_attr[t] ? this.age_attr[t] : null;
},
parseProtoID: function() {
this.protoKeyMap = {};
var t = this.getTable("protoidmap");
for (var e in t) this.protoKeyMap[t[e]] = e;
},
getBodyValRange: function() {
var t, e, o = !0, i = this.getTable("body");
for (var r in i) {
var a = i[r];
if (o) {
o = !1;
t = a.TopLimit;
e = a.LowerLimit;
} else {
a.TopLimit > t && (t = a.TopLimit);
a.LowerLimit < e && (e = a.LowerLimit);
}
}
n.maxBodyVal = t;
n.minBodyVal = e;
},
decrypt: function(t) {
var e = t.substr(0, 4), o = this.genKey(e), i = t.substr(0, 6);
return s.decrypt(t.substr(6), o, i);
},
genKey: function(t) {
for (var e = [], o = 0; o < t.length; ++o) {
var i, n = t.charAt(o).toLowerCase();
switch (n) {
case "a":
i = 0;
break;

case "b":
i = 1;
break;

case "c":
i = 2;
break;

case "d":
i = 3;
break;

case "e":
i = 4;
break;

case "f":
i = 5;
break;

case "g":
i = 6;
break;

case "h":
i = 7;
break;

case "i":
i = 8;
break;

case "j":
i = 9;
break;

default:
i = parseInt(n);
}
e.push(i);
}
return this.getKey(e[0], e[1], e[2], e[3]);
},
getKey: function(t, e, o, i) {
var n = this.arr[t].toString(16);
n += this.arr[e].toString(16);
return (n += this.arr[o].toString(16)) + this.arr[i].toString(16);
},
getItmcData: function(t) {
var e = this.getTable("morality"), o = 0;
for (var i in e) {
var n = e[++o];
if (t <= n.Morality[1]) return n;
}
},
getMaxSkillLevel: function() {
var t = 0, e = this.getTable("level");
for (var o in e) ++t;
n.topSkillLevel = t;
n.maxSkillLevel = Math.min(this.getConstByID("41"), t);
},
getSkillLvData: function(t) {
return this.getItem(t, "level");
},
getLvDataAdj: function(t) {
if (999 == t) return this.getItem(t, "skill_level");
var e = 10 * Math.floor(.1 * t);
return this.getItem(e, "skill_level");
},
getMhzConfigByRound: function(t) {
for (var e = this.getTable("dodgepoint"), o = 1; ;++o) {
if (!e[o]) return e[o - 1];
var i = e[o];
if (t < i.ceiling) return i;
}
},
getStealNpcInfo: function(t) {
var e = this.getTable("stealnpc");
for (var o in e) {
var i = e[o];
if (t >= i.id && t < i.level) return i;
}
},
getTable: function(t) {
return this.dic[t] ? this.dic[t] : null;
},
getItem: function(t, e) {
var o = this.getTable(e);
if (o && o[t]) return o[t];
l.show(e + "---\x3eID" + t, 6);
return null;
},
getConstByID: function(t) {
var e = this.getItem(t, "constant");
return e ? e.Date : null;
},
getConst: function(t) {
return this.getConstByID(t);
},
parseAgeAttr: function(t) {
var e = {};
for (var o in t) for (var i in t[o]) if ("age" != i) {
e[i] || (e[i] = {});
e[i][o] = t[o][i];
}
return e;
},
getAttrlv1Conversion: function(t) {
var e = this.getTable("Attribute_conversion");
return e[t] ? e[t].relation : null;
},
getAdventureTypeData: function(t) {
var e, o = {};
e = "zh" == r.lang ? this.getTable("adventure_all") : this.getTable("t_adventure_all");
for (var i in e) e[i].type == t && (o[e[i].parameter] = e[i]);
return o;
},
judgeAdventureItem: function(t, e) {
return !!this.getAdventureTypeData(e).hasOwnProperty(t);
},
filterWords: function(t) {
if (r.lang === r.L_TW) return t;
if (r.lang === r.L_EN) return t;
if (!this.badWordData) return t;
var e = this.badWordData.split("|"), o = t, i = t.replace(/[^\u4e00-\u9fa5]+/g, ""), n = !0;
o.length == i.length && (n = !1);
for (var a = !1, s = {}, l = 0; l < e.length; ++l) if (r.platfStr == c.H5BAIDU) {
if (!s.hasOwnProperty(e[l])) {
s[e[l]] = 1;
o = o.split(e[l]).join("***");
var p = i.split(e[l]);
n && p.length > 1 && (a = !0);
}
} else {
o = o.split(e[l]).join("***");
var h = i.split(e[l]);
n && h.length > 1 && (a = !0);
}
a && (o = "***");
return o;
},
hasBadWord: function(t) {
if (0 == this.badWordData.length) return !1;
if (r.lang === r.L_TW) return !1;
if (r.lang === r.L_EN) return !1;
if (!this.badWordData) return !1;
for (var e = t.replace(/[^\u4e00-\u9fa5]+/g, ""), o = this.badWordData.split("|"), i = 0; i < o.length; ++i) if (t.indexOf(o[i]) >= 0 || e.indexOf(o[i]) >= 0) return !0;
return !1;
},
getBadWodPower: function() {
return this.badWordData2 ? this.badWordData2.split("|") : [];
},
getEquipPayData: function(t) {
var e = this.getTable("equip_pay"), o = 1;
for (var i in e) {
var n = parseInt(e[i].level_begin), r = parseInt(e[i].level_end);
if (t >= n && t < r) {
o = i;
break;
}
}
return e[o];
},
getExProperyData: function(t) {
var e = {}, o = this.getTable("ex_property");
for (var i in o) if (t <= parseInt(i)) {
e = o[i];
break;
}
return e;
},
getAdventureTaskEvent: function(t) {
var e = !1, o = this.getTable("adventure_martial");
for (var i in o) if (t == o[i].over) {
e = !0;
break;
}
return e;
},
setGuideMapData: function() {
var t = this.getTable("map");
for (var e in t) {
var o = t[e].area_exit;
if (parseInt(o) > 0) {
this.worldMapSceneMap.hasOwnProperty(o) || (this.worldMapSceneMap[o] = []);
this.worldMapSceneMap[o].push(e);
}
}
},
getWorldMapSceneData: function(t) {
var e = [];
this.worldMapSceneMap.hasOwnProperty(parseInt(t)) && (e = this.worldMapSceneMap[parseInt(t)]);
return e;
},
getBuildHouseObj: function(t) {
var e = this.getBuildHouseData(), o = {};
for (var i in e) if (e.hasOwnProperty(i) && t == e[i].mapid) {
o = e[i];
break;
}
return o;
},
getBuildHouseData: function() {
return this.getTable("house");
},
getBuildHouseRealMap: function(t) {
var e = {}, o = this.getBuildHouseData();
for (var i in o) if (o.hasOwnProperty(i) && t == o[i].mapid_real) {
e = o[i];
break;
}
return e;
},
getTask: function(t) {
if (this.newTaskTable.hasOwnProperty(t)) return this.newTaskTable[t];
l.show(t, 5);
return null;
},
getCreateRole: function(t) {
return this.createRoleData.hasOwnProperty(t) ? this.createRoleData[t] : null;
},
getCfItem: function(t, e) {
return this.getItem(t, e);
},
getChiefSchoolData: function(t) {
return this.getCfItem(t, "chiefdisciple");
},
setChiefDiscipleData: function() {
this.discipleMap = {};
var t = this.getTable("chiefdisciple");
for (var e in t) {
var o = t[e].map;
this.discipleMap[o] = t[e];
}
},
getChiefDiscipleData: function(t) {
return this.discipleMap.hasOwnProperty(t) ? this.discipleMap[t] : null;
},
illstrateParseData: function() {
var t = this.getTable("illustartion");
for (var e in t) {
for (var o = t[e].type, i = t[e].bigskill, n = 0; n < i.length; n++) this.bigSkill[i[n]] = t[e].skillid;
this.illustraSkill[o].push(t[e]);
this.illustraSkill1[t[e].skillid] = t[e];
}
},
parseDrop: function(t) {
var e = this.getTable(t), o = /Item/;
for (var i in e) {
var n = e[i];
for (var r in n) if (o.test(r)) {
var s = n[r];
if (s && s.length > 0) {
var l = new a();
l.id = s[0];
l.quantity = s[1];
n[r] = l;
} else n[r] = null;
}
}
return e;
},
getDropRewards: function(t) {
var e = null;
this.drop.hasOwnProperty(t) && (e = this.drop[t]);
for (var o = [], i = 1; ;++i) {
var n = "Item" + i;
if (!e || !e.hasOwnProperty(n)) break;
if (e[n]) {
var r = "probability" + i;
100 * Math.random() < e[r] && o.push({
id: e[n].id,
n: e[n].quantity
});
}
}
return o;
},
getCopyConstData: function(t) {
var e = {}, o = this.getTable("copyconstant");
for (var i in o) if (o[i].type == t) {
e = o[i];
break;
}
return e;
},
getCopyMap: function(t) {
var e = this.getTable("dynamicmap"), o = !1;
for (var i in e) if (3 == e[i].MapType && e[i].id == t) {
o = !0;
break;
}
return o;
},
getCopyBossAyList: function(t) {
var e = [], o = this.getTable("elite_npc");
for (var i in o) if (o[i].fuben == t) {
var n = this.getItem(o[i].id, "npc");
e.push(n);
}
return e;
},
getSectLevelData: function(t, e) {
var o = this.getTable("sect_level"), i = 0;
9 == t && (i = 1);
for (var n in o) {
var r = o[n];
if (r && r.isfree == i && r.level == e) return r;
}
return null;
},
getSectShopData: function(t) {
var e = this.getTable("sect_shop"), o = [];
for (var i in e) for (var n = e[i], r = 0; r < n.sect_list.length; r++) n.sect_list[r] == t && o.push(n);
return o;
},
getNpcByTypeData: function(t, e) {
var o = [], i = this.getTable("npc");
for (var n in i) {
var r = i[n];
r.Type == t && r.menpai == e && o.push(r);
}
return o;
},
getSnowData: function(t) {
var e = this.getTable("springfestival"), o = {};
t = {
0: 1,
1: 2,
2: 3
}[t];
for (var i in e) e[i].actiontype == t && (o[i] = e[i]);
return o;
},
setGuideTaskData: function() {
for (var t in this.newTaskTable) 1 == parseInt(this.newTaskTable[t].task_begin) && (this.guideTaskMap[t] = this.newTaskTable[t]);
},
getNeedGuideTaskList: function(t) {
var e = [];
for (var o in this.guideTaskMap) this.guideTaskMap[o].map_guide == parseInt(t) && e.push(this.guideTaskMap[o]);
return e;
},
getChatPkScoreData: function(t) {
var e = 1, o = this.getTable("fight_part");
for (var i in o) {
var n = o[i];
if (Math.floor(t) >= Math.floor(n.integral_down) && Math.floor(t) < Math.floor(n.integral_up)) {
e = i;
break;
}
}
return o[e];
},
getAdventureAllData: function(t) {
var e = null;
if ("zh" == r.lang) {
if ((e = this.getTable("adventure_all")).hasOwnProperty(t)) return e[t];
} else if ((e = this.getTable("t_adventure_all")).hasOwnProperty(t)) return e[t];
return null;
},
setNewSharePic: function() {
var t = this.getTable("sharePic"), e = {};
if (t) for (var o in t) {
e[t[o].platformId] || (e[t[o].platformId] = {});
e[t[o].platformId][t[o].type] || (e[t[o].platformId][t[o].type] = []);
e[t[o].platformId][t[o].type].push(t[o]);
}
this.dic.sharePic = e;
},
setNewTaskActionData: function() {
var t = this.getTable("StoryAction");
for (var e in t) if (this.newTaskActionData.hasOwnProperty(t[e].index)) this.newTaskActionData[t[e].index].push(t[e]); else {
this.newTaskActionData[t[e].index] = [];
this.newTaskActionData[t[e].index].push(t[e]);
}
},
getNewTaskActionData: function(t) {
return this.newTaskActionData.hasOwnProperty(t) ? this.newTaskActionData[t] : [];
},
getSkActInfo: function(t) {
var e, o = this.getItem(t, "skill");
e = o ? o.act : t;
return this.getItem(e, "actconfig");
},
getSectSeatData: function(t) {
var e = this.getTable("sect_seat");
for (var o in e) {
var i = e[o];
if (i && i.npc_id == t) return i;
}
return null;
},
setNewSkillQualityData: function() {
var t = this.getTable("skill_quality"), e = {};
for (var o in t) {
var i = t[o];
e[i.group] || (e[i.group] = {});
e[i.group][i.quality] = i;
(!e[i.group].maxVal || i.quality > e[i.group].maxVal) && (e[i.group].maxVal = i.quality);
}
this.dic.skill_quality = e;
},
setSuitTypeData: function() {
this.suit = this.getTable("suit");
this.suitTypeMap = {};
this.suitTypeObj = {};
for (var t in this.suit) {
var e = this.suit[t];
if (0 != e.type) {
if (!this.suitTypeMap.hasOwnProperty(e.type)) {
this.suitTypeMap[e.type] = [];
this.suitTypeObj[e.type] = [];
}
this.suitTypeMap[e.type].push(t);
this.suitTypeObj[e.type].push(e);
}
}
},
setRogueItemSuitTypeData: function() {
this.rogue_item = this.getTable("rogue_item");
this.rogueItemSuitTypeMap = {};
for (var t in this.rogue_item) {
var e = this.rogue_item[t];
if (0 != e.suit) {
this.rogueItemSuitTypeMap.hasOwnProperty(e.suit) || (this.rogueItemSuitTypeMap[e.suit] = []);
this.rogueItemSuitTypeMap[e.suit].push(t);
}
}
},
setRogueTalentMapData: function() {
this.rogue_talent = this.getTable("rogue_talent");
this.rogueTalentMap = {};
for (var t in this.rogue_talent) for (var e = this.rogue_talent[t].talent, o = this.rogue_talent[t].buff.split("|"), i = 0; i < e.length; i++) o && o[i] && (this.rogueTalentMap[e[i]] = o[i].split(","));
this.rogueTalentMap2 = {};
for (var n in this.rogue_talent) for (var r = this.rogue_talent[n], a = r.name, s = r.description, l = r.talent, c = (o = r.buff.split("|"), 
r.pic.split(",")), p = r.effective ? r.effective.split("|") : [], h = r.unlock ? r.unlock : [], u = 0; u < l.length; u++) {
var f = {
pid: n,
id: l[u],
floor: r.id,
name: a[u],
description: s[u],
buff: o[u],
maxlv: r.maxlv[u],
price: r.price[u],
pic: c[u],
effective: u < p.length ? p[u] : "0",
unlock: u < h.length ? h[u] : 0
};
this.rogueTalentMap2[l[u]] = f;
}
},
getMaxDegreeLv: function() {
var t = this.getTable("degree"), e = 0;
for (var o in t) e < parseInt(o) && (e = parseInt(o));
return e;
},
setEliteBossData: function() {
this.eliteBossTaskArray = [];
var t = this.getTable("elite_npc");
for (var e in t) {
var o = t[e];
o.hasOwnProperty("endTask") && 0 != Math.floor(o.endTask) && this.eliteBossTaskArray.push(Math.floor(o.endTask));
}
},
setWifeAndPartnerData: function() {
this.wifeAndParnertMap = {};
var t = this.getTable("Friend");
for (var e in t) {
var o = t[e];
if (1 == o.type) {
var i = o.content;
this.wifeAndParnertMap[i] = o;
}
}
}
};
cc._RF.pop();
}, {
"../mgrs/DebugMgr": "DebugMgr",
"../utils/CryptoMgr": "CryptoMgr",
"./AppData": "AppData",
"./GlobalData": "GlobalData",
"./Platform": "Platform",
"./vos/CFSkillVO": "CFSkillVO",
"./vos/CfBuffVO": "CfBuffVO",
"./vos/CircleTaskVO": "CircleTaskVO",
"./vos/ConfigItemVO": "ConfigItemVO",
"./vos/ConstVO": "ConstVO",
"./vos/DropItVO": "DropItVO",
"./vos/FeatVO": "FeatVO",
"./vos/LevelVO": "LevelVO",
"./vos/RandEqAttrVO": "RandEqAttrVO"
} ],