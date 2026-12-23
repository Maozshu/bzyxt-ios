InventoryDB: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aa7f1ZI/YZFEKPvc/Ubsb+K", "InventoryDB");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InventoryDB = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../gameconfigs/AppData"), a = t("./vos/RoleBaseInfo"), s = t("../gui/uicomponents/Alert"), l = t("../core/ui/mgrs/PopUpMgr"), c = t("./RoleOtherInfo"), p = t("../mgrs/BundleMgr"), h = t("./SkillTable"), u = t("./TaskSystemMgr"), f = t("./SkillUpgradeModel"), d = t("../mgrs/LayerMgr"), g = t("./vos/PlayerInfo"), m = t("../utils/SkillUtils"), y = t("../net/NetMgr"), v = t("../net/HttpConst"), _ = t("./InventoryModel"), S = function() {
function e() {}
e.prototype.setTransfer = function(t) {
t.hasOwnProperty("teleport") && (a.RoleBaseInfo.teleport = 1);
};
e.prototype.setWashTime = function(t) {
a.RoleBaseInfo.washTime = t;
};
e.prototype.setChips = function(t) {
a.RoleBaseInfo.chipNum = t;
};
e.prototype.setGold = function(t) {
a.RoleBaseInfo.gold = t;
};
e.prototype.addItem = function(t, e) {
0 == a.RoleBaseInfo.getItemNum(t) && _.InventoryModel.signNewItems([ t ], 0);
a.RoleBaseInfo.setItem(t, e);
};
e.prototype.reduceItem = function(t, e) {
a.RoleBaseInfo.removeItem(t, e);
};
e.prototype.useItemById = function(t) {
var e = i.getItem(t, "item");
return !this.useItem(e);
};
e.prototype.getItemQuantity = function(t) {
return a.RoleBaseInfo.getItemNum(t);
};
e.prototype.useItem = function(e, o) {
var y = this;
void 0 === o && (o = null);
void 0 === o && (o = null);
var v = g.playerInfo.entity;
if (2 == e.Type) switch (e.Effect) {
case 1:
break;

case 2:
if (v.hp.remaining >= v.hp.limit) {
s.default.show(n.getText("240"));
return !0;
}
break;

case 3:
if (v.mp.remaining >= v.mp.limit) {
s.default.show(n.getText("241"));
return !0;
}
break;

case 4:
break;

case 5:
if (h.SkillTable.dic.hasOwnProperty(e.Data1)) {
s.default.show(n.getText("243"));
return !0;
}
var _ = i.getItem(e.ID, "master_book");
if (!u.default.judgeTaskCondition(_.Condition) || !this.judgeMasterSchoolState(_.Menpai)) {
var S = u.default.UseCheatsJudge(_.Condition);
if (!h.SkillTable.dic.hasOwnProperty(1118) && S && 0 == a.RoleBaseInfo.sexState && u.default.judgeChuseTaskCondition(_.Condition) && this.judgeMasterSchoolState(_.Menpai)) s.default.show(n.getText("3805"), [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(t) {
0 == t && y.reqSexKill();
}); else {
var M = u.default.UseCheatsDes(_.Condition);
_.Menpai.length > 1 && (M = this.getNeedSchoolStr(_.Menpai) + M);
s.default.show(M);
}
return !0;
}
break;

case 6:
if (v.hp.limit >= v.hp.finalValue) {
s.default.show(n.getText("465"));
return !0;
}
break;

case 7:
var I = v.thirst.remaining, E = v.thirst.finalValue;
if (Math.floor(I) >= Math.floor(E)) {
s.default.show(n.getText("122"));
return !0;
}
break;

case 11:
var T = i.getItem(e.ID, "master_book"), b = h.SkillTable.getSkillItem(e.Data1), C = b ? T.ConditionUp : T.Condition;
if (!u.default.judgeTaskCondition(C) || !this.judgeMasterSchoolState(T.Menpai)) {
S = u.default.UseCheatsJudge(C);
if (!h.SkillTable.dic.hasOwnProperty(1118) && S && 0 == a.RoleBaseInfo.sexState && u.default.judgeChuseTaskCondition(C) && this.judgeMasterSchoolState(T.Menpai)) s.default.show(n.getText("3805"), [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(t) {
0 == t && y.reqSexKill();
}); else {
var A = u.default.UseCheatsDes(C);
T.Menpai.length > 1 && (A = this.getNeedSchoolStr(T.Menpai) + A);
s.default.show(A);
}
return !0;
}
var k = [], N = e.Data1, R = b ? i.getItem(b.lv, "level") : null, D = i.getItem(N, "skill"), P = h.SkillTable.getQualitySkillCoefficient(D, N);
R ? k.push({
id: N,
lv: b.lv,
pgr: Math.floor(b.pgr / f.SkillUpgradeModel.getLGCost(R.SkillPotential, P, g.playerInfo.entity.perception.getRawValue()) * 100),
selected: !1
}) : k.push({
id: N,
lv: 0,
pgr: 0,
selected: !1
});
p.default.prefabs.load("skillsUI/ConsultUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent("ConsultUI").studyData(e.ID, k);
});
break;

case 9:
break;

case 15:
if (0 == v.numDeaths) {
s.default.show(n.getText(4374));
return !0;
}
break;

case 18:
Promise.resolve().then(function() {
return t("./InventoryModel");
}).then(function(t) {
t.InventoryModel.reqGetItemBox(e.ID);
});
return !0;

case 19:
var O = v.age.finalValue, B = i.getConstByID(72);
if (!(parseInt(O) >= 40)) {
s.default.show(n.getText(1181));
return !0;
}
if (c.RoleOtherInfo.buyAgeTime > parseInt(B)) {
s.default.show(n.getText(1174));
return !0;
}
if (parseInt(O) - 23 <= c.RoleOtherInfo.buyAgeTime) {
s.default.show(n.getText(1173));
return !0;
}
break;

case 22:
p.default.prefabs.load("comUI/StoryItemUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, d.LayerMgr.topLayer);
var n = "ui/multilingual/" + r.lang + "/pic/" + e.Data1;
i.addComponent("StoryItemUI").setData({
Data1: [ n ],
ID: e.ID
});
});
return !0;

case 23:
if (v.hp.limit == v.hp.finalValue && v.hp.remaining == v.hp.finalValue && v.mp.remaining == v.mp.limit) {
var w = n.getText(1488).replace(/\[1\]/, n.getText(2) + "," + n.getText(3));
s.default.show(w);
return !0;
}
break;

case 25:
if (v.hp.remaining >= v.hp.limit && v.mp.remaining >= v.mp.finalValue) {
w = n.getText(1488).replace(/\[1\]/, n.getText(2) + "," + n.getText(3));
s.default.show(w);
return !0;
}
break;

case 45:
s.default.show(n.getText(e.Data1));
return !0;

case 46:
p.default.prefabs.load("itemsUI/SignShowLuckyUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 2, !0);
i.addComponent("SignShowLuckyUI").setData({
signid: e.Data1,
itemId: e.ID
});
});
return !0;

case 47:
if (v.mpTrainedBonus.baseValue >= m.SkillUtils.getMaxNGBonus()) {
s.default.show(n.getText("1"));
return !0;
}
}
return !1;
};
e.prototype.getNeedSchoolStr = function(t) {
for (var e = "", o = 0; o < t.length; o++) {
e += n.getText("1149").replace(/\[1\]/, n.getSchool(parseInt(t[o])));
o < t.length - 1 && (e += n.getText(1254));
}
return e + ",";
};
e.prototype.judgeMasterSchoolState = function(t) {
var e = !1;
if (t.length > 1) for (var o = g.playerInfo.entity.school, i = c.RoleOtherInfo.outSchoolAy, n = a.RoleBaseInfo.goodEvilCamp, r = 0; r < t.length; r++) {
if (parseInt(o) == t[r] || i.indexOf(t[r]) >= 0) {
e = !0;
break;
}
if (n > 0 && (n == t[r] || i.indexOf(t[r]) >= 0)) {
e = !0;
break;
}
} else e = !0;
return e;
};
e.prototype.getDurationTime = function(t) {
var e = Math.floor(.001 * t), o = Math.floor(e / 3600), i = Math.floor(e % 3600 / 60), n = Math.floor(e % 3600 % 60);
return (o > 9 ? o : "0" + o.toString()) + ":" + (i > 9 ? i : "0" + i.toString()) + ":" + (n > 9 ? n : "0" + n.toString());
};
e.prototype.getDayDurationTime = function(t) {
var e = Math.floor(t / 86400), o = Math.floor(t % 86400 / 3600), i = Math.floor(t % 86400 % 3600 / 60), r = Math.floor(t % 86400 % 3600 % 60), a = o > 9 ? o : "0" + o.toString(), s = i > 9 ? i : "0" + i.toString(), l = r > 9 ? r : "0" + r.toString();
return e > 0 ? e + n.getText(3784) + a + ":" + s + ":" + l : a + ":" + s + ":" + l;
};
e.prototype.schoolTitleID = function(t) {
var e = 0;
switch (t) {
case 1:
e = 54103;
break;

case 2:
e = 54101;
break;

case 3:
e = 54108;
break;

case 4:
e = 54106;
break;

case 5:
e = 54107;
break;

case 6:
e = 54104;
break;

case 7:
e = 54102;
break;

case 8:
e = 54105;
break;

case 9:
e = 6073;
break;

case 10:
e = 6074;
break;

default:
e = 0;
}
return e;
};
e.prototype.judgeTransferOrder = function() {
return a.RoleBaseInfo.teleport > 0 || a.RoleBaseInfo.isvip;
};
e.prototype.useUseMulItem = function(t, e) {
void 0 === e && (e = 0);
var o = i.getItem(t, "item");
this.useItem(o) || 2 == o.Type && p.default.prefabs.load("itemsUI/MultipUseItemUI", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
l.PopUpMgr.addPopUp(n, d.LayerMgr.popUpLayer);
n.addComponent("MultipUseItemUI").setData(o, e);
});
};
e.prototype.langhuanUseUseMulItem = function(t) {
p.default.prefabs.load("itemsUI/MultipUseItemUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent("LanghuanMultipUseItemUI").setData(t);
});
};
e.prototype.reqSexKill = function() {
Promise.resolve().then(function() {
return t("./InventoryModel");
}).then(function(t) {
var e = t.InventoryModel, o = e.getSpecEqArrByItemID(6529), i = e.getSpecEqArrByItemID(1415), r = 0;
a.RoleBaseInfo.getItemNotEquipNum(6529) > 0 ? r = 6529 : a.RoleBaseInfo.getItemNotEquipNum(1415) > 0 ? r = 1415 : o && o.length ? r = o[0].id : i && i.length && (r = i[0].id);
0 == r ? s.default.show(n.getText(1455)) : y.NetMgr.http.sendRequest(v.HttpConst.ADD_SEX_KILL, {
equipid: r
});
});
};
return e;
}();
o.InventoryDB = new S();
cc._RF.pop();
}, {
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/SkillUtils": "SkillUtils",
"./InventoryModel": "InventoryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./TaskSystemMgr": "TaskSystemMgr",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],