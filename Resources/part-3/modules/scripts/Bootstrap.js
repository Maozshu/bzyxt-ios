Bootstrap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fe818x+yhVDkIRcdM+HcQVo", "Bootstrap");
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
o.setup = void 0;
var r = t("./gameconfigs/AppData"), a = t("./gameconfigs/LangMgr"), s = t("./gameconfigs/CFMgr"), l = t("./battlesystem/Flags"), c = t("./core/resmgr/ResMgr"), p = t("./models/ServerListModel"), h = t("./mgrs/UIMgr"), u = (t("./models/vos/RoleBaseInfo"), 
t("./mgrs/BundleMgr")), f = t("./mgrs/LogOutMgr"), d = t("./models/LoginModel"), g = t("./net/NetMgr"), m = t("./mgrs/MsgPack"), y = t("./core/libs/lz-string");
o.setup = function(t) {
return i(this, void 0, void 0, function() {
var e, o, i, f, d, g, _, S, M, I;
return n(this, function(n) {
switch (n.label) {
case 0:
l.debug = !1;
l.recordEnabled = !0;
e = cc.assetManager.getBundle("donttouchme");
o = e.get("gameconfigs", cc.JsonAsset).json;
i = cc.assetManager.downloader._downloaders[".bin"];
cc.assetManager.downloader.register({
".mbin": i
});
cc.assetManager.parser.register(".mbin", function(t, e, o) {
new Promise(function(e, o) {
"string" == typeof t ? fsUtils.readArrayBuffer(t, function(t, i) {
t ? o(t) : e(i);
}) : e(t);
}).then(function(t) {
o(null, {
data: m.msgpack.decode(t)
});
});
});
Kt.bulletTitleMgr.layer = Wt.LayerMgr.topLayer = t.popUpLayer;
u.default.commonRes = u.default.common = cc.assetManager.getBundle("common");
return [ 4, Promise.all([ v("item"), v("sevendaySign"), v("active"), v("active_black"), v("illustrate"), v("cultivation"), v("fashion"), v("plants") ]) ];

case 1:
n.sent();
return oe.LoginMgr.checkMiniGame() ? [ 4, v("common_s") ] : [ 3, 3 ];

case 2:
n.sent();
n.label = 3;

case 3:
_t.ColorVerModel.initColorState();
f = u.default;
return [ 4, v(_t.ColorVerModel.colorState > 0 ? "blackRes" : "colorRes") ];

case 4:
f.colorBd = n.sent();
d = u.default;
return [ 4, v(_t.ColorVerModel.colorState > 0 ? "blackavatars" : "coloravatars") ];

case 5:
d.avatars = n.sent();
g = u.default;
return _t.ColorVerModel.colorState > 0 ? [ 4, v("colorRes") ] : [ 3, 7 ];

case 6:
_ = n.sent();
return [ 3, 8 ];

case 7:
_ = u.default.colorBd;
n.label = 8;

case 8:
g.constCBd = _;
S = u.default;
return _t.ColorVerModel.colorState > 0 ? [ 4, v("coloravatars") ] : [ 3, 10 ];

case 9:
M = n.sent();
return [ 3, 11 ];

case 10:
M = u.default.avatars;
n.label = 11;

case 11:
S.colorAvatars = M;
return [ 4, v("store") ];

case 12:
n.sent();
return [ 4, v("maps") ];

case 13:
n.sent();
return [ 4, v("sfx") ];

case 14:
n.sent();
return [ 4, v("prefabs") ];

case 15:
n.sent();
return [ 4, v("menpai") ];

case 16:
n.sent();
return [ 4, v("dollBundle") ];

case 17:
n.sent();
return [ 4, v("accountTransferBundle") ];

case 18:
n.sent();
return [ 4, v("monolopBundle") ];

case 19:
n.sent();
return [ 4, v("wulinAssemblyBundle") ];

case 20:
n.sent();
return [ 4, v("popLimitGift") ];

case 21:
n.sent();
return [ 4, v("skillGrasp") ];

case 22:
n.sent();
return [ 4, v("plantTree") ];

case 23:
n.sent();
return [ 4, v("delegateBundle") ];

case 24:
n.sent();
return [ 4, v("autoActiveSys") ];

case 25:
n.sent();
return !cc.sys.isNative || cc.sys.os != cc.sys.OS_ANDROID && "OpenHarmony" != cc.sys.os ? [ 3, 27 ] : [ 4, new Promise(function(t, e) {
u.default.common.load("ssls/cacert-2023-08-22", cc.Asset, function(o, i) {
if (o) e(); else {
cc.log("OK--Akasaka");
ne.Net.pemUrl = i.nativeUrl;
t();
}
});
}) ];

case 26:
n.sent();
n.label = 27;

case 27:
I = cc.assetManager.getBundle("prefabs");
u.default.prefabs = I;
u.default.monolopBundle = cc.assetManager.getBundle("monolopBundle");
u.default.wulinBundle = cc.assetManager.getBundle("wulinAssemblyBundle");
u.default.autoActiveBundle = cc.assetManager.getBundle("autoActiveSys");
return [ 2, new Promise(function(t) {
cc.assetManager.loadBundle("startres", function(e, i) {
r.pkgVersion = o.pkgv;
r.lang = o.lang;
oe.LoginMgr.WXIosVer = o.WXIosVer ? o.WXIosVer : "";
t(i);
});
}).then(function(e) {
var i = [ new Promise(function(o) {
e.load("langs/lantab_" + r.lang, cc.Asset, function(i, n) {
var r = JSON.parse(y.decompressFromBase64(n._nativeAsset.data));
a.setDic(r);
cc.assetManager.releaseAsset(n);
for (var l = Date.now(), p = e.getDirWithPath("configs"), h = [], f = 0; f < p.length; ++f) {
var d = p[f];
h.push({
bundle: e,
path: d.path,
type: d.ctor
});
}
c.ResMgr.loadGroup(h, function(e, o) {
t.percentage.string = "initializing..." + Math.floor(e / o * 100) + "%";
}, function(t) {
s.init(t);
for (var i = 0; i < t.length; ++i) cc.assetManager.releaseAsset(t[i]);
var n = [ "Player", "MontPlayer", "DoublePlayer", "home/HomeMainUI", "taskUI/TaskFrameWork", "FightDialogueUI", "checkNpc/ConvstnBoard", "checkNpc/ChatOrCheckNpc", "home/PropertyUI", "itemsUI/ItemSystemUI", "skillsUI/SkillSystemUI", "forgingUI/ForgingSystemUI", "comUI/ComBgUI" ];
h = [];
for (i = 0; i < n.length; ++i) h.push({
bundle: u.default.prefabs,
path: n[i],
type: cc.Prefab
});
var r = new Promise(function(t) {
c.ResMgr.loadGroup(h, null, function(e) {
for (var o = 0; o < e.length; ++o) e[o].addRef();
t();
});
}), a = new Promise(function(t) {
e.load("uires/commonui", cc.SpriteAtlas, function(e, o) {
o.addRef();
c.ResMgr.commonAtlas = o;
t();
});
});
Promise.all([ r, a ]).then(function() {
o();
});
console.log("config loading time:" + (Date.now() - l));
});
});
}), p.sListModel.init(o.svrsettings), h.uiMgr.init() ];
return Promise.all(i).then(function() {
pe();
});
}) ];
}
});
});
};
function v(t) {
return u.default.loadBundle(t);
}
var _ = t("./models/SkillTable"), S = t("./models/JinmaiModel"), M = t("./models/UserModel"), I = t("./models/GameSaveModel"), E = t("./models/BattleModel"), T = t("./models/MPBattleModel"), b = t("./models/InventoryModel"), C = t("./models/TowerModel"), A = t("./models/wSocket/WebSocketModel"), k = t("./models/wSocket/WebSocketFactory"), N = t("./models/WorldChatModel"), R = t("./models/RankModel"), D = t("./models/SwornModel"), P = t("./models/NetworkModel"), O = t("./models/DartModel"), B = t("./models/ChatVSFightModel"), w = t("./models/TaskModel"), L = t("./models/MakeUpModel"), U = t("./models/WifeUpdateModel"), x = t("./models/RumorModel"), F = t("./models/EntrustModel"), H = t("./models/StealModel"), j = t("./models/ChiefDiscipleModel"), G = t("./models/EquipWashModel"), q = t("./models/DriverModel"), V = t("./models/ExchangeModel"), W = t("./models/ActiveModel"), K = t("./models/InhertEquipModel"), Y = t("./models/GrowthModel"), Q = t("./models/HomeActiveModel"), J = t("./models/HalloweenModel"), z = t("./models/AchieveModel"), X = t("./models/SkillModel"), Z = t("./models/GamblingModel"), $ = t("./models/FindGirlModel"), tt = t("./models/HangUpModel"), et = t("./models/FishingModel"), ot = t("./models/HomePlantModel"), it = t("./models/HouseAdventModel"), nt = t("./models/IceBedModel"), rt = t("./models/SkillUpgradeModel"), at = t("./models/StoreModel"), st = t("./models/MultiPlayerModel"), lt = t("./models/SpecialAdventureModel"), ct = t("./models/TrainingMpModel"), pt = t("./models/InstDungeonModel"), ht = t("./models/SServerFightModel"), ut = t("./models/CopyTeamModel"), ft = t("./models/CrossServiceModel"), dt = t("./models/CopyFightModel"), gt = t("./models/TreasureModel"), mt = t("./models/NewAdventureModel"), yt = t("./models/GameStates"), vt = t("./models/MuzhuangModel"), _t = t("./models/ColorVerModel"), St = t("./models/WorldBossModel"), Mt = t("./models/SchoolModel"), It = t("./models/GuestModel"), Et = t("./models/AdModel"), Tt = t("./models/RecastModel"), bt = t("./models/NoticeModel"), Ct = t("./models/MasterModel"), At = t("./models/RebirthModel"), kt = t("./models/ExaminationModel"), Nt = t("./models/NpcDeadModel"), Rt = t("./models/SpecialGoodsModel"), Dt = t("./models/NewYearActiveModel"), Pt = t("./models/SnowManModel"), Ot = t("./models/WashModel"), Bt = t("./gui/guidUI/GuideMgr"), wt = t("./models/ChildrenModel"), Lt = t("./models/WMapAdvModel"), Ut = t("./models/TeamModel"), xt = t("./models/CollectItemModel"), Ft = t("./models/CopyCollectModel"), Ht = t("./models/PartnerModel"), jt = t("./models/ExploreEventModel"), Gt = t("./models/CustomAIModel"), qt = t("./models/ChangeBirthModel"), Vt = t("./models/SlotMachModel"), Wt = t("./mgrs/LayerMgr"), Kt = t("./mgrs/BulletTitleMgr"), Yt = t("./models/SchoolSquareModel"), Qt = t("./models/InnManageModel"), Jt = t("./models/HalloweenShopModel"), zt = t("./models/TianJiWuXingModel"), Xt = t("./models/QTEBattleModel"), Zt = t("./models/UpgradeEquipModel"), $t = t("./models/HolidayActiveMoel"), te = t("./models/RecruitModel"), ee = t("./models/BytedanceModel"), oe = t("./mgrs/LoginMgr"), ie = t("./models/WeiXinQQModel"), ne = t("./net/Net"), re = t("./models/RTBattleModel"), ae = t("./models/MarryModel"), se = t("./models/OneUnloadModel"), le = t("./models/TeamLvFightModel"), ce = [ _.SkillTable, d.loginModel, S.JinmaiModel, M.UserModel, I.GameSaveModel, E.BattleModel, T.MPBattleModel, b.InventoryModel, C.TowerModel, A.WebSocketModel, k.WebSocketFactory, N.WorldChatModel, R.RankModel, D.SwornModel, P.NetworkModel, O.DartModel, B.ChatVSFightModel, w.TaskModel, L.MakeUpModel, U.WifeUpdateModel, x.RumorModel, F.EntrustModel, H.StealModel, j.ChiefDiscipleModel, G.EquipWashModel, q.DriverModel, V.ExchangeModel, W.ActiveModel, K.InhertEquipModel, Y.GrowthModel, Q.HomeActiveModel, J.HalloweenModel, z.AchieveModel, X.SkillModel, Z.GamblingModel, $.FindGirlModel, tt.HangUpModel, et.FishingModel, ot.HomePlantModel, it.HouseAdventModel, nt.IceBedModel, rt.SkillUpgradeModel, at.StoreModel, st.MultiPlayerModel, lt.SpecialAdventureModel, ct.TrainingMpModel, pt.InstDungeonModel, ht.SServerFightModel, ut.CopyTeamModel, ft.CrossServiceModel, dt.CopyFightModel, gt.TreasureModel, mt.NewAdventureModel, yt.GameStates, vt.MuzhuangModel, _t.ColorVerModel, St.WorldBossModel, Mt.SchoolModel, It.GuestModel, Et.AdModel, Tt.RecastModel, bt.NoticeModel, Ct.MasterModel, At.RebirthModel, kt.ExamModel, Nt.NpcDeadModel, Rt.SpecialGoodsModel, Dt.NewYearActiveModel, Pt.SnowManModel, Ot.WashModel, Bt.GuideMgr, wt.ChildrenModel, Gt.CustomAIModel, Lt.WMapAdvModel, Ut.TeamModel, xt.CollectItemModel, qt.ChangeBirthModel, Vt.SlotMachModel, Ft.CopyCollectModel, jt.ExploreEventModel, Ht.PartnerModel, Yt.SchoolSquareModel, Qt.InnManageModel, Jt.HalloweenShopModel, zt.TianJiWuXingModel, Xt.QTEBattleModel, Zt.UpgradeEquipModel, $t.HolidayActiveModel, te.RecruitModel, ee.ByteDanceModel, ie.WeiXinQQModel, re.rtBattleModel, ae.MarryModel, se.OneUnloadModel, le.TeamLvFightModel ];
function pe() {
for (var t = 0; t < ce.length; t++) ce[t].init instanceof Function && ce[t].init();
f.default.log("初始化model.init");
g.NetMgr.selectHttp.setUrlAndPort(p.sListModel.getListObj(0), p.sListModel.SelectPort, 0);
}
cc._RF.pop();
}, {
"./battlesystem/Flags": "Flags",
"./core/libs/lz-string": "lz-string",
"./core/resmgr/ResMgr": "ResMgr",
"./gameconfigs/AppData": "AppData",
"./gameconfigs/CFMgr": "CFMgr",
"./gameconfigs/LangMgr": "LangMgr",
"./gui/guidUI/GuideMgr": "GuideMgr",
"./mgrs/BulletTitleMgr": "BulletTitleMgr",
"./mgrs/BundleMgr": "BundleMgr",
"./mgrs/LayerMgr": "LayerMgr",
"./mgrs/LogOutMgr": "LogOutMgr",
"./mgrs/LoginMgr": "LoginMgr",
"./mgrs/MsgPack": "MsgPack",
"./mgrs/UIMgr": "UIMgr",
"./models/AchieveModel": "AchieveModel",
"./models/ActiveModel": "ActiveModel",
"./models/AdModel": "AdModel",
"./models/BattleModel": "BattleModel",
"./models/BytedanceModel": "BytedanceModel",
"./models/ChangeBirthModel": "ChangeBirthModel",
"./models/ChatVSFightModel": "ChatVSFightModel",
"./models/ChiefDiscipleModel": "ChiefDiscipleModel",
"./models/ChildrenModel": "ChildrenModel",
"./models/CollectItemModel": "CollectItemModel",
"./models/ColorVerModel": "ColorVerModel",
"./models/CopyCollectModel": "CopyCollectModel",
"./models/CopyFightModel": "CopyFightModel",
"./models/CopyTeamModel": "CopyTeamModel",
"./models/CrossServiceModel": "CrossServiceModel",
"./models/CustomAIModel": "CustomAIModel",
"./models/DartModel": "DartModel",
"./models/DriverModel": "DriverModel",
"./models/EntrustModel": "EntrustModel",
"./models/EquipWashModel": "EquipWashModel",
"./models/ExaminationModel": "ExaminationModel",
"./models/ExchangeModel": "ExchangeModel",
"./models/ExploreEventModel": "ExploreEventModel",
"./models/FindGirlModel": "FindGirlModel",
"./models/FishingModel": "FishingModel",
"./models/GamblingModel": "GamblingModel",
"./models/GameSaveModel": "GameSaveModel",
"./models/GameStates": "GameStates",
"./models/GrowthModel": "GrowthModel",
"./models/GuestModel": "GuestModel",
"./models/HalloweenModel": "HalloweenModel",
"./models/HalloweenShopModel": "HalloweenShopModel",
"./models/HangUpModel": "HangUpModel",
"./models/HolidayActiveMoel": "HolidayActiveMoel",
"./models/HomeActiveModel": "HomeActiveModel",
"./models/HomePlantModel": "HomePlantModel",
"./models/HouseAdventModel": "HouseAdventModel",
"./models/IceBedModel": "IceBedModel",
"./models/InhertEquipModel": "InhertEquipModel",
"./models/InnManageModel": "InnManageModel",
"./models/InstDungeonModel": "InstDungeonModel",
"./models/InventoryModel": "InventoryModel",
"./models/JinmaiModel": "JinmaiModel",
"./models/LoginModel": "LoginModel",
"./models/MPBattleModel": "MPBattleModel",
"./models/MakeUpModel": "MakeUpModel",
"./models/MarryModel": "MarryModel",
"./models/MasterModel": "MasterModel",
"./models/MultiPlayerModel": "MultiPlayerModel",
"./models/MuzhuangModel": "MuzhuangModel",
"./models/NetworkModel": "NetworkModel",
"./models/NewAdventureModel": "NewAdventureModel",
"./models/NewYearActiveModel": "NewYearActiveModel",
"./models/NoticeModel": "NoticeModel",
"./models/NpcDeadModel": "NpcDeadModel",
"./models/OneUnloadModel": "OneUnloadModel",
"./models/PartnerModel": "PartnerModel",
"./models/QTEBattleModel": "QTEBattleModel",
"./models/RTBattleModel": "RTBattleModel",
"./models/RankModel": "RankModel",
"./models/RebirthModel": "RebirthModel",
"./models/RecastModel": "RecastModel",
"./models/RecruitModel": "RecruitModel",
"./models/RumorModel": "RumorModel",
"./models/SServerFightModel": "SServerFightModel",
"./models/SchoolModel": "SchoolModel",
"./models/SchoolSquareModel": "SchoolSquareModel",
"./models/ServerListModel": "ServerListModel",
"./models/SkillModel": "SkillModel",
"./models/SkillTable": "SkillTable",
"./models/SkillUpgradeModel": "SkillUpgradeModel",
"./models/SlotMachModel": "SlotMachModel",
"./models/SnowManModel": "SnowManModel",
"./models/SpecialAdventureModel": "SpecialAdventureModel",
"./models/SpecialGoodsModel": "SpecialGoodsModel",
"./models/StealModel": "StealModel",
"./models/StoreModel": "StoreModel",
"./models/SwornModel": "SwornModel",
"./models/TaskModel": "TaskModel",
"./models/TeamLvFightModel": "TeamLvFightModel",
"./models/TeamModel": "TeamModel",
"./models/TianJiWuXingModel": "TianJiWuXingModel",
"./models/TowerModel": "TowerModel",
"./models/TrainingMpModel": "TrainingMpModel",
"./models/TreasureModel": "TreasureModel",
"./models/UpgradeEquipModel": "UpgradeEquipModel",
"./models/UserModel": "UserModel",
"./models/WMapAdvModel": "WMapAdvModel",
"./models/WashModel": "WashModel",
"./models/WeiXinQQModel": "WeiXinQQModel",
"./models/WifeUpdateModel": "WifeUpdateModel",
"./models/WorldBossModel": "WorldBossModel",
"./models/WorldChatModel": "WorldChatModel",
"./models/vos/RoleBaseInfo": "RoleBaseInfo",
"./models/wSocket/WebSocketFactory": "WebSocketFactory",
"./models/wSocket/WebSocketModel": "WebSocketModel",
"./net/Net": "Net",
"./net/NetMgr": "NetMgr"
} ],