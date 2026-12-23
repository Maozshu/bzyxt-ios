LoginModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a4430l89BMxapKlCq5Sl2L", "LoginModel");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.loginModel = void 0;
var r = t("../gameconfigs/AppData"), a = t("../gameconfigs/CFMgr"), s = t("../gameconfigs/LangMgr"), l = t("./CrossServiceModel"), c = t("../utils/EvName"), p = t("./FishingModel"), h = t("./GameStates"), u = t("../mgrs/GSceneMgr"), f = t("./HangUpModel"), d = t("../net/HttpConst"), g = t("./IceBedModel"), m = t("./InventoryDB"), y = t("../mgrs/LocalStorageMgr"), v = t("../core/events/MessageCenter"), _ = t("../net/Net"), S = t("../net/NetMgr"), M = t("./NonBattleBuffModel"), I = t("../core/ui/mgrs/PopUpMgr"), E = t("./vos/RoleBaseInfo"), T = t("../mgrs/SaveDataMgr"), b = t("./SkillTable"), C = t("./SServerFightModel"), A = t("./StoreModel"), k = t("../mgrs/TimeMgr"), N = t("../gui/uicomponents/Alert"), R = t("../mgrs/BundleMgr"), D = t("../mgrs/LayerMgr"), P = t("./RoleOtherInfo"), O = t("./StealModel"), B = t("./MarryModel"), w = t("./wSocket/WebSocketModel"), L = t("../gui/guidUI/GuideMgr"), U = t("./NpcDeadModel"), x = t("./RebirthModel"), F = t("./MarryHouseModel"), H = t("../mgrs/LoginMgr"), j = t("./PartnerModel"), G = t("./SkillUpgradeModel"), q = t("./SchoolSquareModel"), V = t("./RecastModel"), W = t("./UserModel"), K = t("./TalkDataModel"), Y = t("../mgrs/UIMgr"), Q = t("./ActiveModel"), J = t("../core/resmgr/ResMgr"), z = t("./TaskModel"), X = t("../../splashscreen/TESDKHelper"), Z = t("./ServerListModel"), $ = function() {
function e() {
this.idleData = null;
this.roleAttribute = null;
this.tStr = null;
this.delItemObj = null;
}
e.prototype.init = function() {
var t = this;
v.MessageCenter.on(d.HttpConst.QUICK_LOGIN, function(e, o) {
t.onQuickLoginSuccess(o);
}, this);
v.MessageCenter.on(d.HttpConst.USER_CHECK_NAME, function(e, o) {
t.setRoleAttribute(o);
}, this);
v.MessageCenter.on(d.HttpConst.USER_CREATE, function(e, o) {
t.createRole(o);
}, this);
v.MessageCenter.on(d.HttpConst.USER_LOADGAME, function(e, o) {
t.loadGame(o);
}, this);
v.MessageCenter.on(d.HttpConst.BACKTOLOGIN, function() {}, this);
v.MessageCenter.on(d.HttpConst.USER_GETCHATADDRESS, function(e, o) {
t.chatServerSuccess(o);
}, this);
v.MessageCenter.on(d.HttpConst.ANNOUNCEMENT_ID, function(e, o) {
t.sendAnnouncePhpHttp(o);
}, this);
v.MessageCenter.on(d.HttpConst.RECORD_PHONE, function(t, e) {
if (1 == e.eRet) {
cc.sys.localStorage.setItem("huaweiPhone" + E.RoleBaseInfo.roleID, 1);
N.default.show(s.getText("8951"));
} else 2 == e.eRet ? N.default.show(s.getText("8956")) : 3 == e.eRet ? N.default.show(s.getText("8957")) : 4 == e.eRet && N.default.show(s.getText("8953"));
}, this);
v.MessageCenter.on(d.HttpConst.CHECK_ON_HOOK, function(e, o) {
if (1 == o.eRet) {
t.idleData = o.OnhookObj;
t.onHookScene(!0);
}
});
};
e.prototype.start = function() {
var t = this;
H.LoginMgr.login(function() {
t.showPrologue();
});
};
e.prototype.showPrologue = function() {
X.TESDKHelper.onSdkLogin();
cc.sys.platform != cc.sys.BYTEDANCE_GAME ? cc.sys.localStorage.getItem("firstInBz") ? this.showSvrSelection() : R.default.prefabs.load("Login/PrologueUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.topLayer, 1);
}) : this.showSvrSelection();
};
e.prototype.showSvrSelection = function() {
if (E.RoleBaseInfo.userAccount && "" != E.RoleBaseInfo.userAccount) {
Y.uiMgr.hideNetworkUI();
I.PopUpMgr.cleanupAll(!0);
cc.director.loadScene("scenes/svrselect");
}
};
e.prototype.login = function(t) {
S.NetMgr.loginHttp.sendRequest(d.HttpConst.QUICK_LOGIN, t);
};
e.prototype.onQuickLoginSuccess = function(t) {
t.hasOwnProperty("switchData") && (H.LoginMgr.switchData = t.switchData);
1 == t.eRet ? this.platSuccessCreateInfo(t) : 2 == t.eRet ? N.default.show(s.getText(347)) : 3 == t.eRet ? N.default.show(s.getText(723)) : 4 == t.eRet ? N.default.show(s.getText(774)) : 6 == t.eRet ? N.default.show(s.getText(1122)) : 7 == t.eRet ? N.default.show(s.getText(4378)) : 8 == t.eRet ? N.default.show("登录超时，请关闭游戏后重新启动") : N.default.show("Login error! Please try again! errcode:" + t.eRet);
};
e.prototype.setRoleAttribute = function(t) {
if (1 == t.eRet) {
E.RoleBaseInfo.userName = this.roleAttribute.userName;
var e = 0, o = 0, i = this.roleAttribute._attributeValue;
if (i[0] > 0) {
e = Math.floor(i[0] / 4);
o = i[0] % 4;
}
E.RoleBaseInfo.armStrong += parseInt(i[1]) + e;
E.RoleBaseInfo.shenFa += parseInt(i[2]) + e;
E.RoleBaseInfo.bone += parseInt(i[3]) + e;
E.RoleBaseInfo.understanding += parseInt(i[4]) + e;
E.RoleBaseInfo.baseArmStrong += parseInt(i[1]) + e;
E.RoleBaseInfo.baseShenFa += parseInt(i[2]) + e;
E.RoleBaseInfo.baseBone += parseInt(i[3]) + e;
E.RoleBaseInfo.baseUnderstanding += parseInt(i[4]) + e;
for (var n = 0; n < o; ++n) switch (Math.floor(4 * Math.random())) {
case 3:
E.RoleBaseInfo.baseUnderstanding += 1;
E.RoleBaseInfo.understanding += 1;
break;

case 2:
E.RoleBaseInfo.baseBone += 1;
E.RoleBaseInfo.bone += 1;
break;

case 1:
E.RoleBaseInfo.baseShenFa += 1;
E.RoleBaseInfo.shenFa += 1;
break;

default:
E.RoleBaseInfo.baseArmStrong += 1;
E.RoleBaseInfo.armStrong += 1;
}
}
};
e.prototype.createRole = function(e) {
var o = this;
if (1 == e.eRet) {
E.RoleBaseInfo.armStrong = e.baseValueAy[7];
E.RoleBaseInfo.shenFa = e.baseValueAy[8];
E.RoleBaseInfo.bone = e.baseValueAy[9];
E.RoleBaseInfo.understanding = e.baseValueAy[10];
E.RoleBaseInfo.hpBase = e.baseValueAy[11];
E.RoleBaseInfo.hpRemaining = e.baseValueAy[27];
E.RoleBaseInfo.hpLimit = e.baseValueAy[28];
E.RoleBaseInfo.mpRemaining = e.baseValueAy[29];
E.RoleBaseInfo.thirstRemaining = e.baseValueAy[30];
E.RoleBaseInfo.hungerRemaining = e.baseValueAy[31];
E.RoleBaseInfo.mpTrained = e.baseValueAy[32];
E.RoleBaseInfo.baseArmStrong = e.baseValueAy[37];
E.RoleBaseInfo.baseShenFa = e.baseValueAy[38];
E.RoleBaseInfo.baseBone = e.baseValueAy[39];
E.RoleBaseInfo.baseUnderstanding = e.baseValueAy[40];
E.RoleBaseInfo.numDeaths = e.baseValueAy[41];
E.RoleBaseInfo.numStuffed = e.baseValueAy[42];
E.RoleBaseInfo.thirst0Time = e.baseValueAy[43];
E.RoleBaseInfo.gold = e.curGold;
E.RoleBaseInfo.yuanbao = e.curYuanbao;
m.InventoryDB.setChips(e.hasOwnProperty("curJetton") ? e.curJetton : 0);
m.InventoryDB.setWashTime(e.hasOwnProperty("washTimes") ? e.washTimes : 0);
E.RoleBaseInfo.endMonthCardTime = e.hasOwnProperty("endMonthCardTime") ? e.endMonthCardTime : 0;
T.SaveDataMgr.killRoleClear();
e.hasOwnProperty("KillItemObj") ? y.LocalStorageMgr.setItem("Legacy" + E.RoleBaseInfo.roleID, e.KillItemObj) : y.LocalStorageMgr.removeItem("Legacy" + E.RoleBaseInfo.roleID);
e.hasOwnProperty("retrievePartnerId") && (j.PartnerModel.retrievePartnerId = e.retrievePartnerId);
e.hasOwnProperty("formulaArr") && (V.RecastModel.formulaArr = e.formulaArr);
e.hasOwnProperty("accRechargedData") && Q.ActiveModel.setOpenChargeUI(e);
e.hasOwnProperty("equipSqlitTime") && Promise.resolve().then(function() {
return t("../../scripts3/model3/EquipSplitModel");
}).then(function(t) {
t.EquipSplitModel.sqlitTime = e.equipSqlitTime;
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
t.LevelBonusModel.bonusMap = e.hasOwnProperty("bonusMap") ? e.bonusMap : null;
});
k.TimeMgr.sserverT = e.serverTime;
k.TimeMgr.serverDate = e.serverFormatTime;
k.TimeMgr.startTime = Date.now();
T.SaveDataMgr.updatePlayerData(e);
e.hasOwnProperty("housekeeper") && Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.loginSetButlerData(e.housekeeper);
});
e.hasOwnProperty("isDoubleRecharge") ? Q.ActiveModel.doubleEndTime = e.isDoubleRecharge : Q.ActiveModel.doubleEndTime = 0;
H.LoginMgr.setUserInfo("1");
cc.sys.isNative && "mycard" != r.platfStr || H.LoginMgr.reportLogin();
v.MessageCenter.dispatch(c.EvName.CLOSE_TALENT_UI);
X.TESDKHelper.onLogin(P.RoleOtherInfo.welfareCode);
R.default.prefabs.load("taskUI/StartActionUI_" + E.RoleBaseInfo.sexId, cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
I.PopUpMgr.addPopUp(i, D.LayerMgr.popUpLayer);
i.getComponent("StartActionUI").setData(0, function() {
o.setChatWebsoketIp();
});
K.talkDataModel.postData(K.TalkDataEnum.intoGame);
});
} else 2 == e.eRet && A.StoreModel.openChargeList();
};
e.prototype.loadGame = function(e) {
e.hasOwnProperty("skillGrasp") && b.SkillTable.skillknackmodel.initData(e.skillGrasp);
b.SkillTable.init(e.skillMap, e.cycleLifeRetains);
this.idleData = e.OnhookObj;
k.TimeMgr.sserverT = this.idleData.serverTime;
k.TimeMgr.serverDate = e.serverFormatTime;
k.TimeMgr.startTime = Date.now();
T.SaveDataMgr.updatePlayerData(e);
H.LoginMgr.setUserInfo("0");
e.hasOwnProperty("retrievePartnerId") && (j.PartnerModel.retrievePartnerId = e.retrievePartnerId);
e.hasOwnProperty("partnerData") && j.PartnerModel.initPartners(e.partnerData);
e.hasOwnProperty("KillItemObj") ? y.LocalStorageMgr.setItem("Legacy" + E.RoleBaseInfo.roleID, e.KillItemObj) : y.LocalStorageMgr.removeItem("Legacy" + E.RoleBaseInfo.roleID);
e.hasOwnProperty("formulaArr") && (V.RecastModel.formulaArr = e.formulaArr);
e.hasOwnProperty("ejectGiftDatas") && Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setOpenGiftUI(e);
});
e.hasOwnProperty("accRechargedData") && Q.ActiveModel.setOpenChargeUI(e);
e.hasOwnProperty("equipSqlitTime") && Promise.resolve().then(function() {
return t("../../scripts3/model3/EquipSplitModel");
}).then(function(t) {
t.EquipSplitModel.sqlitTime = e.equipSqlitTime;
});
e.hasOwnProperty("housekeeper") && Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.loginSetButlerData(e.housekeeper);
});
e.hasOwnProperty("delItemObj") && (this.delItemObj = e.delItemObj);
Promise.resolve().then(function() {
return t("../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
t.LevelBonusModel.bonusMap = e.hasOwnProperty("bonusMap") ? e.bonusMap : null;
});
e.hasOwnProperty("skillGrasp") && e.skillGrasp.hasOwnProperty("achievementReward") && Promise.resolve().then(function() {
return t("../../scripts3/model3/TrickLotteryModel");
}).then(function(t) {
t.TrickLotteryModel.receivedRewards = e.skillGrasp.achievementReward;
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/AdvancedTaskModel");
}).then(function(t) {
var o = t.AdvancedTaskModel;
e.hasOwnProperty("doneScetTask") && o.setDutyWork(e.doneScetTask);
o.setDutyWorkId(e.hasOwnProperty("adScetTask") ? e.adScetTask : void 0);
});
e.hasOwnProperty("isDoubleRecharge") ? Q.ActiveModel.doubleEndTime = e.isDoubleRecharge : Q.ActiveModel.doubleEndTime = 0;
O.StealModel.inPrison = e.stealState;
O.StealModel.canSteal = e.stealFlag;
m.InventoryDB.setTransfer(e.OnhookObj);
X.TESDKHelper.onLogin(P.RoleOtherInfo.welfareCode);
this.setChatWebsoketIp();
cc.sys.isNative && "mycard" != r.platfStr || H.LoginMgr.reportLogin();
};
e.prototype.checkName = function(t, e, o) {
this.roleAttribute = e;
this.roleAttribute._attributeValue = [];
this.roleAttribute._attributeValue = o;
S.NetMgr.loginHttp.sendRequest(t, e);
};
e.prototype.setChatWebsoketIp = function() {
S.NetMgr.http.sendRequest(d.HttpConst.USER_GETCHATADDRESS, {
roleID: E.RoleBaseInfo.roleID
}, function() {}.bind(this), !1);
};
e.prototype.chatServerSuccess = function(e) {
if (1 == e.eRet) {
E.RoleBaseInfo.luckNum = e.Luck;
W.UserModel.entity.luck = e.Luck;
M.NonBattleBuffModel.setBufferTotalTime(e.hanyusuiTime);
var o = S.NetMgr.loginHttp.port;
if (Number.isNaN(Number(o))) {
var i = Z.sListModel.svrUrl;
if (i && i.svrList[0]) {
var n = i.svrList[0];
i.svrList[0].indexOf("//") >= 0 && (n = i.svrList[0].split("//")[1]);
var r = (new RegExp("[0-9]+.[0-9]+.[0-9]+.[0-9]+").test(n) ? "ws" : "wss") + "://";
_.Net.setUrlAndPort(r + n, e.ChatServerPort);
}
} else {
var a = e.domain;
r = (new RegExp("[0-9]+.[0-9]+.[0-9]+.[0-9]+").test(a) ? "ws" : "wss") + "://";
_.Net.setUrlAndPort(cc.sys.isNative ? "ws://" + e.ChatServerIP : r + e.domain, e.ChatServerPort);
}
if (e.hasOwnProperty("bloodEndTime")) {
7 != W.UserModel.entity.getEquippedSkill(2) && (W.UserModel.moveMode = 1);
P.RoleOtherInfo.setBloodEndTime(e.bloodEndTime);
}
this.enterGame();
if (e.hasOwnProperty("AnnouncementDomain")) {
var s = e.AnnouncementDomain, l = (new RegExp("[0-9]+.[0-9]+.[0-9]+.[0-9]+").test(s) ? "ws" : "wss") + "://";
Promise.resolve().then(function() {
return t("../../scripts3/net3/MessNet");
}).then(function(t) {
null === e.AnnouncementServerPort ? cc.log("没有跑马灯怎么说？") : Number.isNaN(Number(e.AnnouncementServerPort)) ? t.MessNet.setUrlAndPort(l + s, e.AnnouncementServerPort) : t.MessNet.setUrlAndPort(cc.sys.isNative ? "ws://" + e.AnnouncementIP : l + e.AnnouncementDomain, e.AnnouncementServerPort);
});
}
}
};
e.prototype.loadActiveConfig = function() {
var t = R.default.autoActiveBundle, e = this, o = [], i = P.RoleOtherInfo.activeResData;
for (var n in i) o.push(this.getLangPromise(n, i[n]));
var r = new Promise(function() {
for (var o = e.getAutoActiveConfigArr(), i = [], n = 0; n < o.length; ++n) {
var r = o[n];
i.push({
bundle: t,
path: r.path,
type: r.ctor
});
}
J.ResMgr.loadGroup(i, function() {}, function(t) {
a.init(t);
for (var e = 0; e < t.length; ++e) cc.assetManager.releaseAsset(t[e]);
});
});
o.push(r);
return Promise.all(o).then(function() {
e.enterGame();
});
};
e.prototype.getLangPromise = function(t, e) {
var o = R.default.autoActiveBundle, i = {
25: "mono",
6: "passcard"
};
return new Promise(function() {
o.load(t.toString() + "/" + i[t].toString() + e[0] + "/lang/lantab_" + r.lang, cc.JsonAsset, function(t, e) {
if (!t) {
s.setDic(e.json);
cc.assetManager.releaseAsset(e);
}
});
});
};
e.prototype.getAutoActiveConfigArr = function() {
var t = R.default.autoActiveBundle, e = P.RoleOtherInfo.activeResData, o = [];
for (var i in e) if (e[i][0].length > 0) {
var n = t.getDirWithPath("config/" + i.toString() + "/" + e[i][0].toString());
o = o.concat(n);
}
return o;
};
e.prototype.enterGame = function() {
var t = this;
this.idleData && f.HangUpModel.setSchoolTitle(this.idleData);
if (x.RebirthModel.birthID <= 0 && u.GSceneMgr.scene) {
u.GSceneMgr.mode = 0;
l.CrossServiceModel.checkLoginEnterState() && this.checkSceneState();
} else {
u.GSceneMgr.clearPlayer();
u.GSceneMgr.destroy();
cc.director.loadScene("gamescene", function() {
var e;
R.default.loadFrom(R.default.prefabs, "BulletCurtainUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
e.addComponent("BulletCurtainUI");
D.LayerMgr.bulletCurtainLayer.addChild(e, 1, "gundongdanmu");
});
if (O.StealModel.inPrison) t.gotoMap(2092); else if (l.CrossServiceModel.checkLoginEnterState()) if (C.SServerFightModel.teamServerData && C.SServerFightModel.teamServerData.length) {
l.CrossServiceModel.oldUID = E.RoleBaseInfo.roleID;
l.CrossServiceModel.oldAccount = E.RoleBaseInfo.userAccount;
null === (e = u.GSceneMgr.go2Scene(h.GameStates.getSavedMapID())) || void 0 === e || e.then(function() {
C.SServerFightModel.reqLoginCrossServer(C.SServerFightModel.teamServerData);
});
} else t.onEnterScene();
});
}
};
e.prototype.BackToLogin = function() {
S.NetMgr.http.getSelectedHttpUrl() && S.NetMgr.http.sendRequest(d.HttpConst.BACKTOLOGIN, {
account: E.RoleBaseInfo.userAccount
});
};
e.prototype.checkSceneState = function() {
C.SServerFightModel.teamServerData && C.SServerFightModel.teamServerData.length ? C.SServerFightModel.reqLoginCrossServer(C.SServerFightModel.teamServerData) : this.onEnterScene();
};
e.prototype.onEnterScene = function() {
var t, e, o = this;
l.CrossServiceModel.oldUID = E.RoleBaseInfo.roleID;
l.CrossServiceModel.oldAccount = E.RoleBaseInfo.userAccount;
var i = B.MarryModel.weddingType, n = B.MarryModel.getMarryNpcId(), s = q.SchoolSquareModel.intoSchool;
if (n > 0 && i > 0) this.gotoMap(i > 1 ? 3002 : 3001); else if (this.idleData && 15 == this.idleData.operate) {
p.FishingModel.timeElapsed = .001 * (this.idleData.serverTime - this.idleData.beginTime);
p.FishingModel.pondID = this.idleData.fishpondID;
this.idleData.hasOwnProperty("maxTime") && (p.FishingModel.maxTime = this.idleData.maxTime);
p.FishingModel.limitHungState = !0;
var c = a.getConst(178);
null === (t = u.GSceneMgr.go2Scene(c)) || void 0 === t || t.then(function() {
o.enterHungScene();
});
} else if (s) null === (e = u.GSceneMgr.go2Scene(h.GameStates.getSavedMapID())) || void 0 === e || e.then(function() {
q.SchoolSquareModel.intoSchool > 0 && o.idleData && o.onHookScene();
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
w.WebSocketModel.openSocketNet("schoolSquare");
});
}); else {
var f = h.GameStates.getSavedMapID();
1004 == f ? this.checkMarryOrOrigin(f) : this.gotoMap(this.getSpawnMap(f));
}
2 == r.platformID && 28 == parseInt(r.platfStr) && 1 != parseInt(cc.sys.localStorage.getItem("huaweiPhone" + E.RoleBaseInfo.roleID)) && cc.assetManager.getBundle("accountTransferBundle").load("HuaweiPhonePanel", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
o.addComponent("HuaweiPhonePanel");
});
var d = y.LocalStorageMgr.getItem("transKey");
if (P.RoleOtherInfo.transferCode.length > 0 && 1 != d) {
y.LocalStorageMgr.setItem("transKey", 1);
cc.assetManager.getBundle("accountTransferBundle").load("AccountTransferUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("AccountTransferUI");
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer, 1, !0);
});
}
K.talkDataModel.reqTalkData(K.TalkDataEnum.Getinto_Game);
};
e.prototype.checkMarryOrOrigin = function(t) {
var e = F.MarryHouseModel.getCurHouseId();
if (e > 0 && B.MarryModel.houseMap.hasOwnProperty(e)) {
var o = e.toString() + B.MarryModel.houseMap[e].toString();
this.gotoMap(o);
} else if (E.RoleBaseInfo.storyId > 1) this.gotoMap(P.RoleOtherInfo.getBirthPlace()); else if (P.RoleOtherInfo.birthID > 1 && 0 == F.MarryHouseModel.getCurHouseId()) {
var i = a.getCfItem(P.RoleOtherInfo.birthID, "Origin").birthplace;
this.gotoMap(i[0], cc.v3(i[1], i[2]));
} else this.gotoMap(t);
};
e.prototype.getSpawnMap = function(t) {
var e = a.getItem(t, "map");
if (t > 0 && (2 == parseInt(e.type1) || 3 == parseInt(e.type1) || 4 == parseInt(e.type1) || 5 == parseInt(e.type1)) || 7 == parseInt(e.type1) || 8 == parseInt(e.type1)) {
var o = "1004", i = F.MarryHouseModel.getCurHouseId();
i > 0 && B.MarryModel.houseMap.hasOwnProperty(i) && (o = i.toString() + B.MarryModel.houseMap[i].toString());
return o;
}
return t;
};
e.prototype.gotoMap = function(t, e) {
var o, i = this;
void 0 === e && (e = null);
null === (o = u.GSceneMgr.go2Scene(t, e)) || void 0 === o || o.then(function() {
P.RoleOtherInfo.isStayState ? w.WebSocketModel.openSocketNet("school") : i.idleData && i.onHookScene();
f.HangUpModel.isIdle || L.GuideMgr.judgeGuideState() && (P.RoleOtherInfo.isOpenNotice = !1);
z.TaskModel.loginCheckTrack();
});
};
e.prototype.onHookScene = function(e) {
void 0 === e && (e = !1);
this.idleData && f.HangUpModel.onCheckIdle(this.idleData);
this.idleData = null;
var o = null, i = {};
if (f.HangUpModel.isIdle) {
switch (f.HangUpModel.status) {
case 3:
case 4:
i = {
pathName: "comUI/ONHookUI",
scriptName: "BreakUI",
wife: !1
};
o = "BreakBgUI";
break;

case 5:
if (2 == a.getItem(p.FishingModel.pondID, "fishpond").type) {
i = {
id: p.FishingModel.pondID
};
R.default.prefabs.load("comUI/MiningIngUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
var n = o.addComponent("MiningIngUI");
n.setData(i);
n.setLabelTitle(s.getText(263));
});
} else {
i = {
id: p.FishingModel.pondID
};
R.default.prefabs.load("comUI/FishingIngUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
var n = o.addComponent("FishingIngUI");
n.setData(i);
n.setLabelTitle(s.getText(263));
});
}
break;

case 6:
R.default.prefabs.load("comUI/MZONHookUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
o.addComponent("MuzhuangIngUI").setLabelTitle(s.getText(263));
});
break;

case 7:
if (q.SchoolSquareModel.isCollective) {
B.MarryModel.bedLevel > 0 ? g.IceBedModel.setIceBed(1) : g.IceBedModel.setIceBed(0);
R.default.prefabs.load("menpai/MenpaiSquareXiulian", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popDownLayer, 0);
o.addComponent("SchoolLiangongUI").setData({
_isTrainingMp: !0
});
});
} else {
i = {
_isTrainingMp: !0
};
R.default.prefabs.load("comUI/LiangongUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
var n = o.addComponent("LiangongUI");
n.setData(i);
n.setLabelTitle(s.getText(263));
});
}
break;

case 8:
i = {
pathName: "comUI/ONHookUI",
scriptName: "DazuoUI",
_isTrainingMp: !0
};
o = "DazuoBgUI";
break;

case 9:
i = {
pathName: "skillsUI/HealingNpcUI",
scriptName: "HealingNpcUI",
id: U.NpcDeadModel.currentNpcId,
beginTime: U.NpcDeadModel.startTime,
endTime: U.NpcDeadModel.endTime
};
o = "DazuoBgUI";
break;

case 10:
if (q.SchoolSquareModel.isCollective) {
B.MarryModel.bedLevel > 0 ? g.IceBedModel.setIceBed(1) : g.IceBedModel.setIceBed(0);
R.default.prefabs.load("menpai/MenpaiSquareXiulian", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popDownLayer, 0);
o.addComponent("SchoolLiangongUI").setData({
_isTrainingMp: !0
});
});
} else {
g.IceBedModel.setIceBed(1);
i = {
_isTrainingMp: !0
};
R.default.prefabs.load("comUI/LiangongUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.popUpLayer);
var n = o.addComponent("LiangongUI");
n.setData(i);
n.setLabelTitle(s.getText(263));
});
}
break;

case 11:
g.IceBedModel.setIceBed(1);
i = {
pathName: "comUI/ONHookUI",
scriptName: "DazuoUI",
_isTrainingMp: !0
};
o = "DazuoBgUI";
break;

case 12:
i = {
pathName: "comUI/ONHookUI",
scriptName: "BreakUI",
wife: !0
};
o = "BreakBgUI";
break;

case 13:
i = {
pathName: "comUI/ONHookUI",
scriptName: "ChildrenHangUpUI"
};
o = "ChildrenHangUpBgUI";
break;

case 16:
i = {
pathName: "comUI/ONHookUI",
scriptName: "BreakQueueUI",
wife: 1 != G.SkillUpgradeModel.breakType
};
o = "BreakBgUI";
}
o && R.default.loadFrom(R.default.prefabs, "comUI/ONhookBgUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
I.PopUpMgr.addPopUp(e, D.LayerMgr.popUpLayer);
var n = e.addComponent(o);
n.setData(i);
n.setLabelTitle(s.getText(263));
});
} else e || Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.isEnterConnect();
});
if (!e) {
P.RoleOtherInfo.teamFlag > 0 && l.CrossServiceModel.setCrossServerClose(0);
Promise.resolve().then(function() {
return t("./ChatVSFightModel");
}).then(function(t) {
t.ChatVSFightModel.isEnterConnect();
});
}
if (this.delItemObj) {
N.default.showReward(this.delItemObj, 0, {}, {}, null, null, "6000572");
this.delItemObj = null;
}
};
e.prototype.enterHungScene = function() {};
e.prototype.platSuccessCreateInfo = function(t) {
E.RoleBaseInfo.userAccount = t.account;
E.RoleBaseInfo.roleID = t.roleID;
E.RoleBaseInfo.chipNum = t.curJetton;
E.RoleBaseInfo.gold = t.userGold;
E.RoleBaseInfo.yuanbao = t.userYuanbao;
y.LocalStorageMgr.setItem("madHeroFlag", t.loginFlag);
if (0 == t.userName.length) {
v.MessageCenter.dispatch(c.EvName.START_CREATE_ROLE);
R.default.prefabs.load("Login/StartDialogueUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, D.LayerMgr.topLayer, 0);
});
} else this.reqLoadGameServer();
};
e.prototype.reqLoadGameServer = function() {
return i(this, void 0, void 0, function() {
var t, e, o, i, r;
return n(this, function(n) {
switch (n.label) {
case 0:
t = {
roleID: E.RoleBaseInfo.roleID,
taskFlag: 0,
finishTaskFlag: 0
};
e = y.LocalStorageMgr.getItem(E.RoleBaseInfo.roleID + "$#&A");
(o = y.LocalStorageMgr.getItem(E.RoleBaseInfo.roleID + "$#&T")) && "undefined" != o && (i = JSON.parse(o)).length && (t.taskFlag = i.length);
e && "undefined" != o && (r = JSON.parse(e)) && (t.finishTaskFlag = Object.keys(r).length);
return [ 4, X.TESDKHelper.loginSet(t) ];

case 1:
n.sent();
S.NetMgr.http.sendRequest(d.HttpConst.USER_LOADGAME, t);
return [ 2 ];
}
});
});
};
e.prototype.reqHuaweiPhone = function(t) {
S.NetMgr.http.sendRequest(d.HttpConst.RECORD_PHONE, {
phone: t
});
};
e.prototype.reqCheckOnHook = function() {
S.NetMgr.http.sendRequest(d.HttpConst.CHECK_ON_HOOK, {});
};
e.prototype.roleAttributeInit = function() {
return i(this, void 0, void 0, function() {
var t, e;
return n(this, function(o) {
switch (o.label) {
case 0:
E.RoleBaseInfo.setBaseHpAndMp();
(t = []).push(E.RoleBaseInfo.userAccount);
t.push(E.RoleBaseInfo.userName);
t.push(E.RoleBaseInfo.birthPlaceId);
t.push(E.RoleBaseInfo.sexId);
t.push(E.RoleBaseInfo.birthIdId);
t.push(E.RoleBaseInfo.appearId);
t.push(E.RoleBaseInfo.talentId);
t.push(E.RoleBaseInfo.armStrong);
t.push(E.RoleBaseInfo.shenFa);
t.push(E.RoleBaseInfo.bone);
t.push(E.RoleBaseInfo.understanding);
t.push(E.RoleBaseInfo.hpBase);
t.push(E.RoleBaseInfo.mpBase);
t.push(E.RoleBaseInfo.hitChBase);
t.push(E.RoleBaseInfo.dodgeBase);
t.push(E.RoleBaseInfo.atkBase);
t.push(E.RoleBaseInfo.defenseBase);
t.push(E.RoleBaseInfo.luckBase);
t.push(E.RoleBaseInfo.exp);
t.push(E.RoleBaseInfo.escapeChBase);
t.push(E.RoleBaseInfo.ageBase);
t.push(E.RoleBaseInfo.appearBase);
t.push(E.RoleBaseInfo.evilness);
t.push(E.RoleBaseInfo.school);
t.push(E.RoleBaseInfo.hungerBase);
t.push(E.RoleBaseInfo.thirstBase);
t.push(E.RoleBaseInfo.nsResistBase);
t.push(E.RoleBaseInfo.hpRemaining);
t.push(E.RoleBaseInfo.hpLimit);
t.push(E.RoleBaseInfo.mpRemaining);
t.push(E.RoleBaseInfo.thirstRemaining);
t.push(E.RoleBaseInfo.hungerRemaining);
t.push(E.RoleBaseInfo.mpTrained);
t.push(b.SkillTable.skillEvaluation());
t.push(E.RoleBaseInfo.potentials);
t.push(E.RoleBaseInfo.coins);
t.push(E.RoleBaseInfo.totalGameTime);
t.push(E.RoleBaseInfo.baseArmStrong);
t.push(E.RoleBaseInfo.baseShenFa);
t.push(E.RoleBaseInfo.baseBone);
t.push(E.RoleBaseInfo.baseUnderstanding);
t.push(E.RoleBaseInfo.numDeaths);
t.push(E.RoleBaseInfo.numStuffed);
t.push(E.RoleBaseInfo.thirst0Time);
e = {
baseValueAy: t
};
return [ 4, X.TESDKHelper.loginSet(e) ];

case 1:
o.sent();
S.NetMgr.http.sendRequest(d.HttpConst.USER_CREATE, e, function() {});
return [ 2 ];
}
});
});
};
e.prototype.sendAnnouncePhpHttp = function(t) {
if (null != t.data && "" != t.data) {
this.tStr = t.data;
N.default.show(t.data);
}
};
e.prototype.requestBulletin = function() {
var t = r.platformID > 0 ? r.platfStr : "meple", e = P.RoleOtherInfo.serverName;
S.NetMgr.http.sendPHPHttpMsg(d.HttpConst.ANNOUNCEMENT_ID, "channel=" + t.toString() + "&servername=" + e, function() {}.bind(this));
};
return e;
}();
o.loginModel = new $();
cc._RF.pop();
}, {
"../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../scripts3/model3/AdvancedTaskModel": void 0,
"../../scripts3/model3/DelegateModel": void 0,
"../../scripts3/model3/EquipSplitModel": void 0,
"../../scripts3/model3/LevelBonusModel": void 0,
"../../scripts3/model3/PopGiftModel": void 0,
"../../scripts3/model3/TrickLotteryModel": void 0,
"../../scripts3/net3/MessNet": void 0,
"../../splashscreen/TESDKHelper": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/resmgr/ResMgr": "ResMgr",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/guidUI/GuideMgr": "GuideMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/SaveDataMgr": "SaveDataMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../mgrs/UIMgr": "UIMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./ChatVSFightModel": "ChatVSFightModel",
"./CrossServiceModel": "CrossServiceModel",
"./FishingModel": "FishingModel",
"./GameStates": "GameStates",
"./HangUpModel": "HangUpModel",
"./IceBedModel": "IceBedModel",
"./InventoryDB": "InventoryDB",
"./MarryHouseModel": "MarryHouseModel",
"./MarryModel": "MarryModel",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./NpcDeadModel": "NpcDeadModel",
"./PartnerModel": "PartnerModel",
"./RebirthModel": "RebirthModel",
"./RecastModel": "RecastModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SServerFightModel": "SServerFightModel",
"./SchoolSquareModel": "SchoolSquareModel",
"./ServerListModel": "ServerListModel",
"./SkillTable": "SkillTable",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./StealModel": "StealModel",
"./StoreModel": "StoreModel",
"./TalkDataModel": "TalkDataModel",
"./TaskModel": "TaskModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],