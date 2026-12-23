MarryModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e30557aIuVM/46ckRlEDZib", "MarryModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MarryModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../gameconfigs/LangMgr"), a = t("../gameconfigs/CFMgr"), s = t("../gameconfigs/AppData"), l = t("./vos/EqItem"), c = t("./vos/RoleBaseInfo"), p = t("../gui/uicomponents/Alert"), h = t("../mgrs/GSceneMgr"), u = t("../utils/EvName"), f = t("../mgrs/StoryDialogMgr"), d = t("../mgrs/BundleMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LayerMgr"), y = t("./TeamModel"), v = t("./StoreModel"), _ = t("../net/NetMgr"), S = t("./IntimacyModel"), M = t("./HouseAdventModel"), I = t("./RoleOtherInfo"), E = t("./WeiXinQQModel"), T = t("./UserModel"), b = t("./PartnerModel"), C = function() {
function e() {
this.maxWuxin = 0;
this.proposeNpcInfo = {};
this.divorceNpcMap = {};
this.npcMarryState = 0;
this.rentProState = 0;
this.weddingType = 0;
this.houseMap = {};
this.receiveNpc = 0;
this.guestNpcAy = [];
this.loveState = 0;
this.happinessNum = 0;
this.marryFlag = 1;
this.fetationTime = 0;
this.childData = {};
this.bedLevel = 0;
this.storageLevel = 1;
this.storageEquip = {};
this.storageItems = {};
this.cycleData = [];
this.marryHouseMap = {};
this.wifeUpdateData = {};
this.tempInhertEquips = {};
this.chooseType = 1;
this.proposeNpcInfo = {};
this.divorceNpcMap = {};
this.npcMarryState = 0;
this.rentProState = 0;
this.weddingType = 0;
this.houseMap = {};
this.receiveNpc = 0;
this.guestNpcAy = [];
this.loveState = 0;
this.happinessNum = 0;
this.marryFlag = 1;
this.fetationTime = 0;
this.childData = {};
this.bedLevel = 0;
this.storageLevel = 1;
this.storageEquip = {};
this.storageItems = {};
this.cycleData = [];
this.marryHouseMap = {};
this.wifeUpdateData = {};
this.tempInhertEquips = {};
this.chooseType = 1;
}
e.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.PROPOSE_NPC, this.callBackProposeNpc, this);
i.MessageCenter.on(n.HttpConst.RENT_EVENT, this.callBackRentEvent, this);
i.MessageCenter.on(n.HttpConst.WEEDIND_EVENT, this.callBackWeedindEvent, this);
i.MessageCenter.on(n.HttpConst.BUY_HOUSE_EVENT, this.callBackBuyHouseEvent, this);
i.MessageCenter.on(n.HttpConst.RECEIVENPC_EVENT, this.callBackReceiveNpcEvent, this);
i.MessageCenter.on(n.HttpConst.MARRY_NPC_EVENT, this.callBackMarryNpcEvent, this);
i.MessageCenter.on(n.HttpConst.WRITE_BOOK_EVENT, this.callBackWriteBookEvent, this);
i.MessageCenter.on(n.HttpConst.DIVORCENPC, this.callBackDivorceNpc, this);
i.MessageCenter.on(n.HttpConst.MARRY_AWARD, this.callBackMarryAward, this);
i.MessageCenter.on(n.HttpConst.BEGIN_WEDDING, this.callBackBeginWedding, this);
i.MessageCenter.on(n.HttpConst.MAKE_LOVE, this.callBackMakeLove, this);
i.MessageCenter.on(n.HttpConst.BIRTHCHILD, this.callBackBirthild, this);
i.MessageCenter.on(n.HttpConst.EXILE_CHILD, this.callBackExileChild, this);
};
e.prototype.setRoleMarryInfo = function(e) {
e.hasOwnProperty("maxWuxin") && (this.maxWuxin = e.maxWuxin);
if (e.hasOwnProperty("proposeNpc")) {
for (var o = e.proposeNpc, i = 0; i < o.length; i++) this.proposeNpcInfo[o[i]] = !0;
this.rentProState = e.rentGroup;
this.weddingType = e.weddType;
this.houseMap = this.changeRealHouseData(e.houseObj);
this.receiveNpc = e.receiveNpc;
this.npcMarryState = e.marryNpc;
this.happinessNum = e.happinessNum;
for (var n = 0; n < e.leaveNpc.length; n++) this.divorceNpcMap[e.leaveNpc[n]] = !0;
this.guestNpcAy = e.dropNpcID;
this.loveState = e.bodyState;
y.TeamModel.setTeamState(this.receiveNpc);
e.hasOwnProperty("bedLevel") && (this.bedLevel = e.bedLevel);
e.hasOwnProperty("specialType") ? M.HouseAdventModel.setAdventEventData(e.specialType, e.specialObj) : M.HouseAdventModel.setAdventEventData(0, {});
e.hasOwnProperty("fetationTime") && (this.fetationTime = e.fetationTime);
e.hasOwnProperty("childObj") && (this.childData = e.childObj);
e.hasOwnProperty("cycleObj") && (this.cycleData = e.cycleObj);
if (this.cycleData.length) {
var r = this.cycleData[1].length, a = this;
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.reBirthTime = a.cycleData[0];
r > 0 && (t.RoleOtherInfo.matherId = a.cycleData[1][r - 1]);
});
I.RoleOtherInfo.reBirthTime = this.cycleData[0];
r > 0 && (I.RoleOtherInfo.matherId = this.cycleData[1][r - 1]);
this.marryHouseMap = e.houseObj;
}
if (e.hasOwnProperty("wifeobj")) {
var s = e.wifeobj;
this.wifeUpdateData = {
eid: s.eid,
exp: s.exp,
lv: s.lv,
fasion: {}
};
this.setCurrentWifeData(s.fasion);
}
}
};
e.prototype.setCurrentWifeData = function(t) {
void 0 === t && (t = null);
for (var e in t) a.getItem(e, "partnerfashion").sex != c.RoleBaseInfo.sexId && (this.wifeUpdateData.fasion[e] = t[e]);
};
e.prototype.changeRealHouseData = function(t) {
var e = {};
for (var o in t) e[a.getBuildHouseObj(o).mapid_real] = t[o];
return e;
};
e.prototype.setChildAttData = function(t, e) {
this.childData.baseArr = t;
this.childData.addArr = e;
};
e.prototype.setPlayAttData = function(t, e) {
this.childData.playArr[t] += e;
};
e.prototype.setStorageData = function(t) {
if (t.hasOwnProperty("level")) {
this.storageLevel = t.level;
var e = t.equip;
for (var o in e) this.storageEquip[o] = this.parseStorageEq(o, e[o]);
var i = t.item;
for (var o in i) {
var n = [ 1, i[o] ];
this.storageEquip[o] = this.parseStorageEq(o, n);
}
}
};
e.prototype.parseStorageEq = function(t, e) {
var o = new l.EqItem();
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
e.prototype.callBackProposeNpc = function(t, e) {
if (1 == e.eRet) {
this.proposeNpcInfo[e.npcID] = !0;
this.marryPopTip(0);
} else 2 == e.eRet ? p.default.show(r.getText("1133")) : 10 == e.eRet ? p.default.show(r.getText("1141")) : 11 == e.eRet ? p.default.show(r.getText("1137")) : 12 == e.eRet ? p.default.show(r.getText("1166")) : p.default.show(r.getText("1132"));
};
e.prototype.callBackRentEvent = function(t, e) {
if (1 == e.eRet) {
this.rentProState = e.type;
this.marryPopTip(1);
} else p.default.show(r.getText("jh59"));
};
e.prototype.callBackWeedindEvent = function(t, e) {
if (1 == e.eRet) {
this.weddingType = e.type;
this.marryPopTip(4);
} else p.default.show(r.getText("jh59"));
};
e.prototype.marryPopTip = function(t, e) {
void 0 === e && (e = 0);
void 0 === e && (e = 0);
var o = this;
switch (t) {
case 0:
p.default.show(r.getText("jh4"), [ {
flag: 0,
name: r.getText("332")
} ], null, "", !1);
break;

case 1:
p.default.show(r.getText("jh5"), [ {
flag: 0,
name: r.getText("332")
} ], null, "", !1);
break;

case 2:
p.default.show(r.getText("jh13"), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t && o.reqRentTeam(e);
}, "", !1);
break;

case 3:
p.default.show(r.getText("jh11"), [ {
flag: 0,
name: r.getText("332")
} ], null, "", !1);
break;

case 4:
p.default.show(r.getText("jh60"), [ {
flag: 0,
name: r.getText("332")
} ], null, "", !1);
break;

case 5:
p.default.show(r.getText("jh11"), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t && o.reqWedding(e);
}, "", !1);
break;

case 6:
p.default.show(r.getText("jh22"), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t && o.reqWedding(e);
});
break;

case 7:
case 8:
case 9:
p.default.show(r.getText("jh11"), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function() {});
}
};
e.prototype.callBackBuyHouseEvent = function(t, e) {
if (1 == e.eRet) {
var o = a.getBuildHouseObj(e.houseID);
this.houseMap[o.mapid_real] = e.type;
this.marryHouseMap[e.houseID] = e.type;
p.default.show(r.getText("jh66"));
} else 4 == e.eRet ? p.default.show(r.getText("3203")) : p.default.show(r.getText("jh59"));
};
e.prototype.callBackReceiveNpcEvent = function(t, e) {
if (1 == e.eRet) {
this.receiveNpc = e.npcID;
y.TeamModel.setTeamState(e.npcID);
} else 3 == e.eRet ? p.default.show(r.getText("1137")) : 4 == e.eRet ? p.default.show(r.getText("1135")) : p.default.show(r.getText("1136"));
};
e.prototype.callBackMarryNpcEvent = function(t, e) {
if (1 == e.eRet) {
y.TeamModel.destroy();
this.receiveNpc = 0;
this.rentProState = 0;
if (1 == this.marryFlag) {
this.npcMarryState = e.npcID;
var o = a.getItem(e.npcID, "npc"), n = parseInt(o.jineng[1]);
this.wifeUpdateData = {
lv: n,
exp: 0,
eid: 0,
fasion: {}
};
e.hasOwnProperty("wifeFasion") && this.setCurrentWifeData(e.wifeFasion);
this.setCurrentWifeData();
h.GSceneMgr.go2Scene(this.weddingType > 1 ? 3002 : 3001);
} else i.MessageCenter.dispatch(u.EvName.CHANGE_BGM);
} else 3 == e.eRet ? p.default.show(r.getText("1137")) : 4 == e.eRet ? p.default.show(r.getText("1135")) : p.default.show(r.getText("1136"));
};
e.prototype.callBackWriteBookEvent = function() {};
e.prototype.callBackDivorceNpc = function(t, e) {
if (1 == e.eRet) {
this.wifeUpdateData = {};
this.npcMarryState = 0;
this.divorceNpcMap[e.npcID] = !0;
i.MessageCenter.dispatch(u.EvName.DELETE_WIFE_EVENT);
e.hasOwnProperty("deletePartners") && b.PartnerModel.deletePartnerData(e.deletePartners);
} else 2 == e.eRet ? p.default.show(r.getText("1139")) : p.default.show(r.getText("1140"));
};
e.prototype.callBackMarryAward = function(t, e) {
if (1 == e.eRet) {
this.guestNpcAy.push(e.guestID);
f.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
} else p.default.show(r.getText("1145"));
};
e.prototype.callBackBeginWedding = function(t, e) {
1 == e.eRet && (this.weddingType = 0);
};
e.prototype.getDfPic = function() {
return E.WeiXinQQModel.isWeiXinGame() ? "ui/marry/df1_wx" : "ui/marry/df1";
};
e.prototype.callBackMakeLove = function(t, e) {
var o = this, i = a.getItem(1299, "npc"), n = 0, s = e.eRet;
if (1 == s) {
this.loveState = 1;
n = c.RoleBaseInfo.sexId > 0 ? i.BehindBattle[0] : i.BeforeBattle;
} else if (5 == s) {
this.loveState = 2;
this.fetationTime = e.fetationTime;
}
if (5 == s) {
(p = new cc.Node()).setContentSize(cc.view.getVisibleSize());
g.PopUpMgr.addPopUp(p, m.LayerMgr.popUpLayer);
p.addComponent("MarryStoryComics").setData({
pnaAy: [ this.getDfPic() ],
callBack: function() {
var t = {
str: r.getText("2080"),
callBack: function() {
f.default.addDialogEvent(357, 0);
}
};
d.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(t);
});
}
});
} else {
var l = 0;
e.hasOwnProperty("makeID") && (l = e.makeID);
if (0 != n) if (1 == this.chooseType) {
var p;
(p = new cc.Node()).setContentSize(cc.view.getVisibleSize());
g.PopUpMgr.addPopUp(p, m.LayerMgr.popUpLayer);
p.addComponent("MarryStoryComics").setData({
pnaAy: [ this.getDfPic() ],
callBack: function() {
l > 0 && o.jumpResultUI({
makeId: l,
type: 1
});
}
});
} else f.default.addSpecialDialog(n, 0, function() {
var t = new cc.Node();
t.setContentSize(cc.view.getVisibleSize());
g.PopUpMgr.addPopUp(t, m.LayerMgr.popUpLayer);
t.addComponent("MarryStoryComics").setData({
pnaAy: [ o.getDfPic() ],
callBack: function() {
l > 0 && o.jumpResultUI({
makeId: l,
type: 1
});
}
});
});
}
e.hasOwnProperty("happiness") && (this.happinessNum = e.happiness);
};
e.prototype.jumpResultUI = function(t) {
void 0 === t && (t = {});
var e = {
data: t
};
d.default.prefabs.load("comUI/BrothelUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
var n = i.addComponent("BrothelUI");
n.setData(e);
n.setLabelTitle("");
});
};
e.prototype.callBackBirthild = function(t, e) {
if (1 == e.eRet) {
this.loveState = 0;
this.childData = e.childObj;
var o = a.getItem(this.npcMarryState, "propose");
f.default.addSpecialDialog(o.beforeborn, 0, function() {
var t = "ui/multilingual/" + s.lang + "/pic/sz1";
d.default.common.get(t + "_" + s.lang, cc.SpriteFrame) && (t = t + "_" + s.lang);
var e = "ui/multilingual/" + s.lang + "/pic/sz2";
d.default.common.get(e + "_" + s.lang, cc.SpriteFrame) && (e = e + "_" + s.lang);
d.default.prefabs.load("comUI/ComicsStoryUI", cc.Prefab, function(n, r) {
var a = cc.instantiate(r);
g.PopUpMgr.addPopUp(a, m.LayerMgr.topLayer);
a.addComponent("ComicsStoryUI").setData({
Data1: [ t, e ],
fun: function() {
f.default.addSpecialDialog(o.afterborn, 0, function() {
d.default.prefabs.load("marrySystem/NameAlert", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 2, !0);
o.addComponent("ChildNameUI");
i.MessageCenter.dispatch(u.EvName.ADD_CHILDREN_EVENT);
});
});
}
});
});
});
} else M.HouseAdventModel.judgeAdventEvent();
};
e.prototype.callBackExileChild = function(t, e) {
if (0 == e.eRet) cc.log("error"); else if (1 == e.eRet) {
this.childData = {};
this.fetationTime = 0;
i.MessageCenter.dispatch(u.EvName.HIDE_CHILDREN_EVENT, !1);
} else 2 == e.eRet || (3 == e.eRet ? p.default.show(r.getText(2116)) : 4 == e.eRet ? p.default.show(r.getText(535), [ {
flag: 0,
name: r.getText(10839)
}, {
flag: 1,
name: r.getText(10840)
} ], function(t) {
0 == t && v.StoreModel.reqStoreList();
}, "", !1) : p.default.show(r.getText(2116)));
};
e.prototype.reqBirthChild = function() {
_.NetMgr.http.sendRequest(n.HttpConst.BIRTHCHILD, {});
};
e.prototype.reqProposeNpc = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.PROPOSE_NPC, {
npcID: t
});
};
e.prototype.reqRentTeam = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.RENT_EVENT, {
type: t
});
};
e.prototype.reqWedding = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.WEEDIND_EVENT, {
type: t
});
};
e.prototype.reqWelcomeTeam = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.RECEIVENPC_EVENT, {
npcID: t
});
};
e.prototype.reqMarryNpc = function(t, e) {
this.marryFlag = e;
_.NetMgr.http.sendRequest(n.HttpConst.MARRY_NPC_EVENT, {
npcID: t,
flag: e
});
};
e.prototype.reqWriteBook = function() {
_.NetMgr.http.sendRequest(n.HttpConst.WRITE_BOOK_EVENT, {});
};
e.prototype.reqBuyHouse = function(t, e) {
_.NetMgr.http.sendRequest(n.HttpConst.BUY_HOUSE_EVENT, {
houseID: t,
type: e
});
};
e.prototype.reqDivorceNpc = function() {
_.NetMgr.http.sendRequest(n.HttpConst.DIVORCENPC, {});
};
e.prototype.reqMarryAward = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.MARRY_AWARD, {
guestID: t
});
};
e.prototype.reqStartWedding = function() {
_.NetMgr.http.sendRequest(n.HttpConst.BEGIN_WEDDING, {});
};
e.prototype.reqMakeLove = function(t) {
this.chooseType = t;
_.NetMgr.http.sendRequest(n.HttpConst.MAKE_LOVE, {
choose: t
});
};
e.prototype.reqDeleteChild = function(t) {
_.NetMgr.http.sendRequest(n.HttpConst.EXILE_CHILD, {
isPay: t
});
};
e.prototype.getMarryNpcId = function() {
return this.npcMarryState;
};
e.prototype.judgeWelcomeState = function(t) {
return !y.TeamModel.getTeamState() && !!(this.rentProState > 0 && this.weddingType > 0 && 0 == this.npcMarryState && this.proposeNpcInfo.hasOwnProperty(t));
};
e.prototype.judgeIsShowProposeBtn = function(t) {
if (!a.getTable("propose").hasOwnProperty(t)) return !1;
if (this.proposeNpcInfo.hasOwnProperty(t)) return !1;
if (this.divorceNpcMap.hasOwnProperty(t)) return !1;
if (this.npcMarryState > 0) return !1;
if (8 == c.RoleBaseInfo.school && !c.RoleBaseInfo.finishTaskObj.hasOwnProperty(401360)) return !1;
var e = a.getItem(t, "npc"), o = c.RoleBaseInfo.sexId;
if (0 == o || 2 == o) {
if (1 != parseInt(e.sex)) return !1;
} else if (o == parseInt(e.sex)) return !1;
var i = a.getItem(t, "propose"), n = c.RoleBaseInfo.finishTaskObj;
return !(i && !n.hasOwnProperty(i.Pre_Taskid));
};
e.prototype.isCanNpcPropose = function(t) {
var e = this;
if (this.npcMarryState > 0) p.default.show(r.getText("1137")); else {
var o = S.default.getIntimacy(t), i = a.getConstByID(63);
if (o < parseInt(i)) p.default.show(r.getText("jh2")); else {
var n = a.getItem(t, "propose");
f.default.addDialogEvent(n.Description, t, null, function() {
e.proposeJudgeCondition(t) ? e.reqProposeNpc(t) : p.default.show(r.getText("jh3"));
});
}
}
};
e.prototype.proposeJudgeCondition = function(t) {
for (var e = a.getItem(t, "propose").Require.split("|"), o = 0, i = 0; i < e.length; i++) {
var n = e[i].split(",");
this.judgeItem(n) && o++;
}
var r = !1;
for (var s in this.houseMap) {
r = !0;
break;
}
return !(o != e.length || !r);
};
e.prototype.judgeItem = function(t) {
var e = !1;
c.RoleBaseInfo.getItemNum(t[1]) >= parseInt(t[2]) && (e = !0);
return e;
};
e.prototype.judgeWelcomeTeam = function(t, e) {
var o = this;
i.MessageCenter.dispatch(u.EvName.CHECK_NPC_CLOSE_EVENT);
0 == this.npcMarryState && this.hasNpcPropose() ? 1 == e ? f.default.addDialogEvent(201, t, null, function() {
o.judgeRentState(1);
}, function() {
o.judgeRentState(2);
}) : 2 == e && this.judgeWeddingPay(t) : p.default.show(r.getText("jh12"));
};
e.prototype.judgeWeddingPay = function(t) {
var e = this, o = a.getItem(t, "npc"), i = 202;
42 == parseInt(o.Type) && (i = 203);
f.default.addDialogEvent(i, t, null, function() {
e.selectWedding(t);
});
};
e.prototype.selectWedding = function(t) {
var e = a.getConstByID(66), o = a.getConstByID(67), i = a.getItem(t, "npc");
41 == i.Type ? c.RoleBaseInfo.coins >= parseInt(e) ? this.weddingType > 0 ? p.default.show(r.getText("jh7")) : this.reqWedding(2) : p.default.show(r.getText("jh59")) : 42 == i.Type && (c.RoleBaseInfo.gold >= o ? 2 == this.weddingType ? this.marryPopTip(5, 1) : 1 == this.weddingType ? p.default.show(r.getText("jh7")) : this.reqWedding(1) : p.default.show(r.getText("jh59")));
};
e.prototype.judgeRentState = function(t) {
this.rentProState > 0 ? this.marryPopTip(2, t) : this.reqRentTeam(t);
};
e.prototype.hasNpcPropose = function() {
var t = !1;
for (var e in this.proposeNpcInfo) {
t = !0;
break;
}
return t;
};
e.prototype.startWelcomeTeam = function(t) {
i.MessageCenter.dispatch(u.EvName.CHECK_NPC_CLOSE_EVENT);
var e = this;
f.default.addDialogEvent(205, t, function() {
e.reqWelcomeTeam(t);
});
};
e.prototype.buildHouseDialog = function(t) {
var e = this;
f.default.addDialogEvent(204, 0, null, function() {
var o = a.getConstByID(68);
c.RoleBaseInfo.gold >= o ? e.buyHouseMap(t, 1) : p.default.show(r.getText("jh59"));
}, function() {
var o = a.getConstByID(69);
c.RoleBaseInfo.coins >= o ? e.buyHouseMap(t, 2) : p.default.show(r.getText("jh59"));
}, function() {
e.buyHouseMap(t, 3);
});
};
e.prototype.buyHouseMap = function(t, e) {
var i = this, n = a.getBuildHouseObj(t);
this.houseMap.hasOwnProperty(n.mapid_real) ? p.default.show(r.getText("jh22"), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(a) {
0 == a && (parseInt(i.houseMap[n.mapid_real]) >= e ? o.MarryModel.reqBuyHouse(t, e) : p.default.show(r.getText(3203)));
}) : this.reqBuyHouse(t, e);
};
e.prototype.getWifeNpcId = function() {
return this.npcMarryState;
};
e.prototype.getWifeNewNpcId = function() {
return this.npcMarryState > 0 ? a.getItem(this.npcMarryState, "propose").married_model : 0;
};
e.prototype.getWifeNpcName = function() {
var t = a.getItem(this.npcMarryState, "propose");
return r.getText(t.married_name);
};
e.prototype.getWifeDes = function() {
var t = a.getItem(this.npcMarryState, "propose");
return r.getText(t.NPC_info);
};
e.prototype.getMarryWifeTalk = function() {
for (var t = a.getItem(this.npcMarryState, "propose"), e = t.require1.split("|"), o = e.length, i = 0, n = 0; n < o; n++) {
var r = e[n].split(",");
this.checkWifeTalk(r) && i++;
}
if (o == i) return t.dialog1;
for (var s = t.require2.split("|"), l = e.length, c = 0, p = 0; p < l; p++) {
var h = s[p].split(",");
this.checkWifeTalk(h) && c++;
}
if (l == c) return t.dialog2;
var u = t.non_require_dialog;
return u[Math.floor(Math.random() * u.length)];
};
e.prototype.checkWifeTalk = function(t) {
var e = [];
e.push(T.UserModel.entity.luckValue);
e.push(this.happinessNum);
var o = !1;
1 == t[0] ? 1 == t[1] && e[0] >= parseInt(t[2]) ? o = !0 : 2 == t[1] && e[1] >= parseInt(t[2]) && (o = !0) : 2 == t[0] && (1 == t[1] && e[0] < parseInt(t[2]) ? o = !0 : 2 == t[1] && e[1] < parseInt(t[2]) && (o = !0));
return o;
};
e.prototype.getChildName = function() {
return this.childData.childName;
};
e.prototype.getMarryHouseId = function(t) {
var e = 0;
for (var o in this.marryHouseMap) {
var i = a.getBuildHouseObj(o);
if (t == i.mapid_real) {
e = i.mapid;
break;
}
}
return e;
};
e.prototype.getWifeAddTaskId = function(t) {
var e = a.wifeAndParnertMap[t];
if (e && e.hasOwnProperty("task_join")) {
var o = e.task_join.split("|");
return 0 == o.length ? [] : o[0].split(",");
}
return [];
};
e.prototype.destroy = function() {
this.proposeNpcInfo = {};
this.divorceNpcMap = {};
this.npcMarryState = 0;
this.rentProState = 0;
this.weddingType = 0;
this.houseMap = {};
this.receiveNpc = 0;
this.guestNpcAy = [];
this.loveState = 0;
this.happinessNum = 0;
this.marryFlag = 1;
this.fetationTime = 0;
this.childData = {};
this.bedLevel = 0;
this.storageLevel = 1;
this.storageEquip = {};
this.storageItems = {};
this.cycleData = [];
this.marryHouseMap = {};
this.wifeUpdateData = {};
this.tempInhertEquips = {};
};
return e;
}();
o.MarryModel = new C();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./HouseAdventModel": "HouseAdventModel",
"./IntimacyModel": "IntimacyModel",
"./PartnerModel": "PartnerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./StoreModel": "StoreModel",
"./TeamModel": "TeamModel",
"./UserModel": "UserModel",
"./WeiXinQQModel": "WeiXinQQModel",
"./vos/EqItem": "EqItem",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],