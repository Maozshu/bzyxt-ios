RogueUtil: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f796cA6/dlHy7Q9bYZLoccr", "RogueUtil");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueUtil = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/mgrs/BundleMgr"), n = t("../../scripts/mgrs/LayerMgr"), r = t("../../scripts/gameconfigs/LangMgr"), a = t("../../scripts/gameconfigs/CFMgr"), c = t("../model3/RogueModel"), p = t("../model3/vos/RogueRoleInfo"), l = function() {
function t() {}
t.prototype.showSelectBuff = function() {
this.show("rogue/floorBuff/RogueSelectBuffUI", !1);
};
t.prototype.showEliminate = function(t) {
this.show("rogue/crossLevel/RogueEliminateUI", !1, "RogueEliminateUI", t);
};
t.prototype.showFloorBuff = function() {
this.show("rogue/floorBuff/RogueFloorBuffUI");
};
t.prototype.showSell = function() {
this.show("rogue/RogueSellUI", !1);
};
t.prototype.showTreasureDes = function(t) {
this.show("rogue/RogueTreasureDesUI", !0, "RogueTreasureDesUI", t);
};
t.prototype.showSuit = function(t, e) {
s.default.prefabs.load("rogue/reward/RogueSuitUI", cc.Prefab, function(o, s) {
var r = cc.instantiate(s);
r.setPosition(e);
r.getComponent("RogueSuitUI").setData(t);
i.PopUpMgr.addPopUp(r, n.LayerMgr.popUpLayer, i.Modal.Translucent, !0);
});
};
t.prototype.showInvestSilver = function() {
this.show("rogue/cast/RogueInvestSilverUI");
};
t.prototype.showInvestTreasure = function() {
this.show("rogue/cast/RogueInvestTreasureUI");
};
t.prototype.showCast = function() {
this.show("rogue/cast/RogueCastUI", !1);
};
t.prototype.showSelectCast = function() {
this.show("rogue/cast/RogueSelectCastUI", !1);
};
t.prototype.showEvaluation = function() {
this.show("rogue/RogueEvaluationUI", !1);
};
t.prototype.showGoldEx = function() {
this.show("rogue/exchange/RogueGoldExUI", !1);
};
t.prototype.showDifficulty = function() {
this.show("rogue/entrance/RogueDifficultyUI");
};
t.prototype.showBuy = function(t) {
this.show("rogue/shop/RogueBuyUI", !0, "RogueBuyUI", t);
};
t.prototype.showShop = function() {
this.show("rogue/shop/RogueShopUI", !1);
};
t.prototype.showEx = function() {
this.show("rogue/exchange/RogueExchangeUI", !1);
};
t.prototype.showStart = function() {
this.show("rogue/crossLevel/RogueCrossStartUI", !1);
};
t.prototype.showStoreEnd = function(t) {
void 0 === t && (t = 0);
o.RogueUtil.showCrossEnd(t, function() {
c.RogueModel.storeTrunkEnd();
});
};
t.prototype.showCrossEnd = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = null);
this.show("rogue/crossLevel/RogueCrossEndUI", !0, "RogueCrossEndUI", t, e);
};
t.prototype.showOutwit = function(t) {
this.show("rogue/crossLevel/RogueOutwitUI", !0, "RogueOutwitUI", t);
};
t.prototype.showReward = function() {
this.show("rogue/reward/RogueRewardUI", !1, "", null, null, i.Modal.Transparent);
};
t.prototype.showGetBook = function(t, e) {
void 0 === e && (e = null);
this.show("rogue/RogueGetBookUI", !0, "RogueGetBookUI", t, e, i.Modal.Translucent, n.LayerMgr.topLayer);
};
t.prototype.showCollect = function(t, e) {
void 0 === e && (e = null);
this.show("rogue/RogueCollectUI", !0, "RogueCollectUI", t, e);
};
t.prototype.showSelect = function() {
s.default.prefabs.load("rogue/upgrade/RogueSelectUI", cc.Prefab, function(t, e) {
for (var o = i.PopUpMgr.getPopUps(), s = 0; s < o.length; s++) if ("RogueSelectUI" == o[s][0].name) return;
var r = cc.instantiate(e);
i.PopUpMgr.addPopUp(r, n.LayerMgr.popUpLayer, i.Modal.Translucent, !0, !1);
});
};
t.prototype.show = function(t, e, o, r, a, c, p) {
void 0 === e && (e = !0);
void 0 === o && (o = "");
void 0 === r && (r = null);
void 0 === a && (a = null);
void 0 === c && (c = i.Modal.Translucent);
void 0 === p && (p = n.LayerMgr.popUpLayer);
s.default.prefabs.load(t, cc.Prefab, function(t, s) {
var n = cc.instantiate(s);
o && "" != o && null != r && n.getComponent(o).setData(r);
i.PopUpMgr.addPopUp(n, p, c, e, !1, a);
});
};
t.prototype.isSkillHaveGrasp = function(t) {
return !!a.getTable("skill_quality")[t];
};
t.prototype.isBookHaveGrasp = function(t) {
var e = a.getItem(t, "rogue_book");
return 0 == e.skill_open ? o.RogueUtil.isSkillHaveGrasp(e.skill[0]) : c.RogueModel.season >= e.skill_open;
};
t.prototype.isCanChooseEventOption = function(t) {
if ("0" == t) return !0;
for (var e = 0, o = t.split("&"), i = 0; i < o.length; i++) {
var s = o[i].split(",");
switch (parseInt(s[0])) {
case 1:
e++;
p.RogueRoleInfo.getItemNum(parseInt(s[1])) >= parseInt(s[2]) && e--;
break;

case 5:
e++;
p.RogueRoleInfo.getPreciousNum(s[1]) > 0 && e--;
}
}
return 0 == e;
};
t.prototype.getHEX = function(t) {
var e = "#000000";
switch (t) {
case 1:
e = "#219fd9";
break;

case 2:
e = "#9219ca";
break;

case 3:
e = "#e2b02a";
}
return e;
};
t.prototype.getColor = function(t) {
return cc.color().fromHEX(this.getHEX(t));
};
t.prototype.showRewardTreasure = function(t, e) {
void 0 === e && (e = null);
var o = [];
for (var i in t) {
var s = {
id: parseInt(i),
num: t[i]
};
o.push(s);
}
this.show("rogue/RogueGetTreasureUI", !0, "RogueGetTreasureUI", o, e);
};
t.prototype.showRewardTreasure2 = function(t, e) {
void 0 === e && (e = null);
var o = [];
for (var i in t) {
var s = {
oldid: parseInt(i),
newid: t[i]
};
o.push(s);
}
this.show("rogue/RogueGetUpdateTreasureUI", !0, "RogueGetUpdateTreasureUI", o, e);
};
t.prototype.isHaveCollect = function(t) {
var e = !0, o = a.getItem(t, "rogue_item").suit, i = a.getTable("rogue_item");
for (var s in i) if (i[s].suit == o && p.RogueRoleInfo.getPreciousNum(s) <= 0) {
e = !1;
break;
}
return e;
};
t.prototype.getCollectSuitArr = function(t) {
var e = [];
for (var o in t) if (1 == p.RogueRoleInfo.getPreciousNum(o)) {
var i = a.getItem(parseInt(o), "rogue_item");
if (i.suit > 0 && this.isHaveCollect(parseInt(o))) {
var s = i.suit;
e.includes(s) || e.push(s);
}
}
return e;
};
t.prototype.getOutwitSkillArr = function() {
var t = [];
for (var e in p.RogueRoleInfo.skillDic) 4 == a.getItem(parseInt(e), "skill").Type1 && t.push(parseInt(e));
return t;
};
t.prototype.isHaveOutwitOrEliminate = function() {
return this.getOutwitSkillArr().length > 0 || this.getEliminateTreasureId() > 0;
};
t.prototype.getExItemNameStr = function(t) {
var e, o = t.item[0], i = "";
if (1 == o) {
e = a.getItem(t.item[1], "item");
i = r.getText(e.Name);
} else if (2 == o) {
e = a.getItem(t.item[1], "rogue_item");
i = r.getText(e.name);
} else if (3 == o) {
e = a.getItem(t.item[1], "rogue_book");
i = r.getText(e.name);
}
return i;
};
t.prototype.getExItemDesStr = function(t) {
var e, o = t.item[0], i = "";
if (1 == o) {
e = a.getItem(t.item[1], "item");
i = r.getText(e.Description);
} else if (2 == o) {
e = a.getItem(t.item[1], "rogue_item");
i = r.getText(e.description);
} else if (3 == o) {
e = a.getItem(t.item[1], "rogue_book");
i = r.getText(e.description);
}
return i;
};
t.prototype.getExItemHaveNum = function(t) {
var e = t.item[0], o = t.item[1], i = 0;
1 == e ? i = p.RogueRoleInfo.getItemNum(o) : 2 == e ? i = p.RogueRoleInfo.getPreciousNum(o) : 3 == e && (i = c.RogueModel.getBookNum(o));
return i;
};
t.prototype.setExItemNameColor = function(t, e) {
var i, s = t.item[0];
if (2 == s) {
i = a.getItem(t.item[1], "rogue_item");
e.color = o.RogueUtil.getColor(i.rare);
} else if (3 == s) {
i = a.getItem(t.item[1], "rogue_book");
e.color = o.RogueUtil.getColor(i.rare);
} else e.color = cc.color(0, 0, 0);
};
t.prototype.getElites = function(t) {
return c.RogueModel.eliteMap[t] ? c.RogueModel.eliteMap[t][0] : [];
};
t.prototype.getEnemyElites = function(t) {
for (var e = [], o = this.getElites(t), i = 0; i < o.length; i++) a.getItem(o[i], "rogue_elite").sect.split("|")[0][0] && e.push(o[i]);
return e;
};
t.prototype.getNowEnemyElites = function() {
return this.getEnemyElites(c.RogueModel.pointId);
};
t.prototype.getNowElites = function() {
return this.getElites(c.RogueModel.pointId);
};
t.prototype.getEliminateTreasureId = function() {
var t = p.RogueRoleInfo.precious;
for (var e in t) if ("5" == a.getItem(parseInt(e), "rogue_item").buff[0]) return parseInt(e);
return 0;
};
t.prototype.isShowFloorBuff = function() {
return 0 != c.RogueModel.floor && this.getFloorBuffId() > 0;
};
t.prototype.getFloorBuffId = function() {
return c.RogueModel.floorBuffId.length > 0 ? c.RogueModel.floorBuffId[0] : 0;
};
t.prototype.isShowSelectBuff = function() {
return !(0 == c.RogueModel.floor || 0 == c.RogueModel.floorBuffIds.length || c.RogueModel.floorBuffId.length > 0);
};
t.prototype.isHideLast = function() {
if (!c.RogueModel.isHide) return !1;
var t = c.RogueModel.mapData, e = 0;
for (var o in t) for (var i in t[o]) for (var s in t[o][i]) e = parseInt(s);
return c.RogueModel.pointId == e;
};
t.prototype.isHidePastAll = function() {
var t = c.RogueModel.mapData2, e = !0;
for (var o in t) for (var i in t[o]) for (var s in t[o][i]) if (!c.RogueModel.passPoints2.includes(parseInt(s))) {
e = !1;
break;
}
return e;
};
t.prototype.getCurMapType = function() {
var t = 1001;
if (c.RogueModel.mapData && c.RogueModel.mapData[c.RogueModel.floor]) for (var e = c.RogueModel.pointId, o = c.RogueModel.mapData[c.RogueModel.floor], i = 0; i < o.length; i++) for (var s in o[i]) if (parseInt(s) == e) {
var n = a.getItem(o[i][s], "Rogue_trunk");
n && (t = n.type);
}
return t;
};
return t;
}();
o.RogueUtil = new l();
cc._RF.pop();
}, {
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../model3/RogueModel": "RogueModel",
"../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],