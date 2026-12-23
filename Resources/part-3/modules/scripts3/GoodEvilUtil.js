GoodEvilUtil: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7d21e8B5L9AjZvftL0VSLWU", "GoodEvilUtil");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GoodEvilUtil = void 0;
var i = t("../../../scripts/gamescenes/maputils/MapUtils"), s = t("../../../scripts/mgrs/GSceneMgr"), n = t("../../../scripts/models/vos/RoleBaseInfo"), r = t("../../model3/GoodEvilModel"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/MadUtils"), h = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/StoreModel"), g = t("../../../scripts/models/RoleOtherInfo"), m = function() {
function t() {}
t.prototype.getTpPos = function() {
var t = a.getTable("ge_tpmap");
for (var e in t) {
var o = t[e];
if (o.map_id == r.GoodEvilModel.mapId) return cc.v3(o.tp_point[0], o.tp_point[1]);
}
};
t.prototype.gameCoor2Grid = function(t, e, o) {
var s = i.MapUtils.mapGameCoorConvert(t, e, o);
return this.pixel2Grid(s.x, s.y, o);
};
t.prototype.pixel2Grid = function(t, e, o) {
var s;
(s = o || cc.v3()).x = Math.floor(t / i.MapUtils.tileWidth);
t % i.MapUtils.tileWidth == 0 && s.x > 0 && s.x--;
s.y = Math.floor(e / i.MapUtils.tileHeight);
e % i.MapUtils.tileHeight == 0 && s.y > 0 && s.y--;
return s;
};
t.prototype.pixelRect2Grids = function(t, e, o, s) {
for (var n = [], r = i.MapUtils.pixel2Grid(t, e), a = this.pixel2Grid(o, s), c = r.x; c <= a.x; c++) for (var p = r.y; p <= a.y; p++) n.push(cc.v2(c, p));
return n;
};
t.prototype.getNotMapPoss = function() {
for (var t = s.GSceneMgr.scene._data.layers, e = [], o = 0; o < t.length; ++o) {
var i = t[o];
if ("objectgroup" === i.type) for (var n = 0; n < i.objects.length; n++) {
var r = i.objects[n];
if ("npc" === r.type) {
var a = this.pixel2Grid(r.x, r.y);
e.push(a);
} else if ("boss" === r.type) {
a = this.pixel2Grid(r.x, r.y);
e.push(a);
} else if ("trigger" === r.type && ("portal" == r.subtype || "portala" == r.subtype || "portalb" == r.subtype)) {
var c = this.pixelRect2Grids(r.x, r.y, r.x + r.width, r.y + r.height);
e = e.concat(c);
}
}
}
return e;
};
t.prototype.isInPoss = function(t, e, o) {
for (var i = !1, s = 0; s < o.length; s++) o[s].x == t && o[s].y == e && (i = !0);
return i;
};
t.prototype.getBeggarPos = function() {
var t = [], e = a.getTable("beggar");
for (var o in e) {
var i = e[o];
if (r.GoodEvilModel.mapId == i.map) {
var s = this.gameCoor2Grid(i.coordinate[0], i.coordinate[1]);
t.push(s);
}
}
return t;
};
t.prototype.isEdgePos = function(t, e) {
return t <= 1 || t >= i.MapUtils.mapWidth - 2 || e <= 1 || e >= i.MapUtils.mapHeight;
};
t.prototype.getRBornPos = function() {
var t = s.GSceneMgr.scene.grid, e = [];
e = (e = e.concat(this.getNotMapPoss())).concat(this.getBeggarPos());
for (var o = [], n = 0; n < t._nodes.length; n++) for (var r = 0; r < t._nodes[n].length; r++) !t._nodes[n][r].walkable || this.isEdgePos(n, r) || this.isInPoss(n, r, e) || o.push(cc.v2(n, r));
var a = o[Math.floor(Math.random() * o.length)];
return i.MapUtils.grid2GCenterCoor(a.x, a.y);
};
t.prototype.getPortalPoss = function() {
for (var t = s.GSceneMgr.scene._data.layers, e = [], o = 0; o < t.length; ++o) {
var i = t[o];
if ("objectgroup" === i.type) for (var n = 0; n < i.objects.length; n++) {
var r = i.objects[n];
if ("trigger" === r.type && ("portal" == r.properties.subtype || "portala" == r.properties.subtype || "portalb" == r.properties.subtype)) {
var a = this.pixelRect2Grids(r.x, r.y, r.x + r.width, r.y + r.height);
e = e.concat(a);
}
}
}
return e;
};
t.prototype.getRandomWalkPos = function() {
for (var t = s.GSceneMgr.scene.grid, e = this.getPortalPoss(), o = [], i = 0; i < t._nodes.length; i++) for (var n = 0; n < t._nodes[i].length; n++) t._nodes[i][n].walkable && !this.isInPoss(i, n, e) && o.push(cc.v2(i, n));
return o[Math.floor(Math.random() * o.length)];
};
t.prototype.getTargetCf = function() {
var t = a.getTable("ge_target"), e = null;
for (var o in t) {
var i = t[o];
if (i.camp != n.RoleBaseInfo.goodEvilCamp && (r.GoodEvilModel.playerInfo && i.level == r.GoodEvilModel.playerInfo.level || r.GoodEvilModel.npcInfo && i.level == r.GoodEvilModel.npcInfo.level)) {
e = i;
break;
}
}
return e;
};
t.prototype.getTalkStr = function() {
var t = "", e = this.getTargetCf();
if (e) {
t = e.talk_group;
var o = Math.floor(Math.random() * t.length);
t = c.getText(t[o]);
}
return t;
};
t.prototype.getFightTalkStr = function() {
var t = "", e = this.getTargetCf();
if (e) {
t = e.before_fight;
var o = Math.floor(Math.random() * t.length);
t = c.getText(t[o]);
}
return t;
};
t.prototype.getFightEndStr = function() {
var t = "", e = null, o = a.getTable("ge_target");
for (var i in o) {
var s = o[i];
if (s.camp != n.RoleBaseInfo.goodEvilCamp && s.level == r.GoodEvilModel.winTargetLv) {
e = s;
break;
}
}
if (e) {
t = e.finsh_message;
var p = Math.floor(Math.random() * t.length);
t = c.getText(t[p]);
}
return t.replace(/\[1\]/g, r.GoodEvilModel.winTargetName);
};
t.prototype.getMaxPrestigeLv = function() {
var t = a.getTable("ge_popular"), e = 0;
for (var o in t) e < parseInt(o) && (e = parseInt(o));
return e;
};
t.prototype.getPrestigeLv = function(t) {
var e = a.getTable("ge_popular"), o = 1;
for (var i in e) {
var s = e[i];
t >= s.popular && o < s.ID && (o = s.ID);
}
return o;
};
t.prototype.getMyPrestigeLv = function() {
return this.getPrestigeLv(n.RoleBaseInfo.goodEvilPrestige);
};
t.prototype.getPrestigeLvDes = function(t) {
var e = a.getItem(t, "ge_popular"), o = n.RoleBaseInfo.goodEvilCamp == n.RoleBaseInfo.goodCamp ? e.good : e.evil;
return c.getText(o);
};
t.prototype.getFaceInfo = function(t) {
var e = l.calAppearance(t.ohterInfo.baseGengu, t.ohterInfo.numDeaths, t.ohterInfo.appearBase), o = l.calBody(t.ohterInfo.numStuffed);
t.bValue = o;
t.fValue = e;
return t;
};
t.prototype.setPlayerFace = function(t, e) {
e = this.getFaceInfo(e);
p.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.addComponent("RoleDressUI").setDressData(e, 1, 0);
t.addChild(s);
});
};
t.prototype.transformRoleInfo = function(t) {
t.TotalGameTime = t.totalGameTime;
t.YoungTimes = t.youngTimes;
t.NumStuffed = t.numStuffed;
t.HanYuGongAge = t.hanYuGongAge;
return t;
};
t.prototype.setRankPlayerFace = function(t, e) {
e = this.transformRoleInfo(e);
var o = g.RoleOtherInfo.getOtherRoleInfoData(e), i = {
age: o.age,
school: o.school,
sex: o.sex,
bValue: o.head,
fValue: o.face,
roleHeadValue: o.head,
roleCoatId: o.coat,
roleEquipId: o.equip,
roleWig: o.fashi,
roleFashion: o.coat
};
o.hasOwnProperty("titivateObj") && (i.makeInfo = o.titivateObj);
p.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o);
t.addChild(s);
s.addComponent("CheckOtherDressUI").setDressData(i);
});
};
t.prototype.setNpcFace = function(t, e, o) {
var i = a.getItem(o.npcId, "npc");
t.setSpriteFrame(e, "npcs/" + i.ModelID, !0, null, p.default.colorBd);
};
t.prototype.changeToSkill = function(t) {
var e = 0;
1 == t ? e = 7 : 2 == t ? e = 5 : 3 == t ? e = 6 : 4 == t ? e = 8 : 5 == t && (e = 9);
return e;
};
t.prototype.getPlayerSkills = function(t) {
var e = [ "", "", "" ];
if (t.hasOwnProperty("WeapToSkill") && t.WeapToSkill) {
for (var o in t.WeapToSkill) {
if (t.hasOwnProperty("equipments") && t.equipments) for (var i in t.equipments) if (null != t.equipments[i] && 0 != t.equipments[i]) {
var s = h.InventoryModel.parseEq(t.equipments[i], t.equips[t.equipments[i]]).itemID, n = a.getItem(s, "item");
if (n && parseInt(o) == this.changeToSkill(n.WeaponType)) {
var r = a.getItem(t.WeapToSkill[o], "skill");
e[0] = c.getText(r.Name);
break;
}
}
if (3 == parseInt(o)) {
r = a.getItem(t.WeapToSkill[o], "skill");
e[1] = c.getText(r.Name);
} else if (2 == parseInt(o)) {
var p = a.getItem(t.WeapToSkill[o], "skill");
e[2] = c.getText(p.Name);
}
}
if ("" == e[0] && t.WeapToSkill.hasOwnProperty(4)) {
r = a.getItem(t.WeapToSkill[4], "skill");
e[0] = c.getText(r.Name);
}
}
return e;
};
t.prototype.getTargetData = function(t, e) {
return {
type: t,
id: e
};
};
t.prototype.getTimeStr = function(t) {
var e = new Date(t), o = e.getFullYear(), i = e.getMonth() + 1, s = e.getDate(), n = e.getHours(), r = e.getMinutes();
return o + "/" + i + "/" + s + " " + (n > 9 ? "" : "0") + n + ":" + (r > 9 ? "" : "0") + r;
};
t.prototype.getStarColor = function(t) {
var e = "";
switch (t) {
case 1:
e = "b";
break;

case 2:
e = "p";
break;

case 3:
e = "r";
}
return e;
};
t.prototype.setLvStars = function(t, e, o, i) {
for (var s = 0; s < t; s++) {
var n = cc.instantiate(o);
e.addChild(n);
i.setSpriteFrame(n, "ui/ge/star_" + this.getStarColor(t));
}
};
t.prototype.getTitleBgName = function(t, e) {
return t == n.RoleBaseInfo.goodCamp ? e ? "ta_1" : "ta_2" : e ? "tb_1" : "tb_2";
};
t.prototype.getCampTpPos = function() {
var t = o.GoodEvilUtil.getCampTpCf();
return cc.v3(t.tp_point[0], t.tp_point[1]);
};
t.prototype.getCampTpMap = function() {
return this.getCampTpCf().map_id;
};
t.prototype.getCampTpCf = function() {
var t = a.getTable("ge_tpmap");
for (var e in t) {
var o = t[e];
if (o.type == n.RoleBaseInfo.goodEvilCamp) return o;
}
};
t.prototype.getAnotherCamp = function() {
return n.RoleBaseInfo.goodEvilCamp == n.RoleBaseInfo.goodCamp ? n.RoleBaseInfo.evilCamp : n.RoleBaseInfo.goodCamp;
};
t.prototype.getAnotherCampName = function() {
return c.getSchool(this.getAnotherCamp());
};
t.prototype.showCharge = function() {
u.default.show(c.getText(9223), [ {
flag: 0,
name: c.getText("289")
}, {
flag: 1,
name: c.getText("290")
} ], function(t) {
0 == t && d.StoreModel.openGoldShop();
});
};
return t;
}();
o.GoodEvilUtil = new m();
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/MadUtils": void 0,
"../../model3/GoodEvilModel": "GoodEvilModel"
} ],