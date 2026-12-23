ConvstnBoard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "40fbb5QKm1PIbDjJZtq0lFp", "ConvstnBoard");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ConvstnBoard = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/mgrs/BattleMgr"), d = t("../../../scripts/models/NpcDeadModel"), u = t("../../../scripts/models/MasterModel"), g = t("../../../scripts/models/TaskSystemMgr"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/models/SkillTable"), v = t("../../../scripts/models/ActiveModel"), y = t("../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../scripts/mgrs/LogOutMgr"), b = t("../../../scripts/models/StealModel"), C = t("../../../scripts/models/DriverModel"), _ = t("../../../scripts/models/MarryModel"), M = t("../../../scripts/models/FindGirlModel"), B = t("../../../scripts/models/wSocket/WebSocketModel"), N = t("../../../scripts/models/TowerModel"), S = t("../../../scripts/mgrs/GSceneMgr"), T = t("../../../scripts/utils/EvName"), L = t("../../../scripts/models/PackageModel"), P = t("../../../scripts/models/ChiefDiscipleModel"), U = t("../../../scripts/gui/uicomponents/Alert"), k = t("../../../scripts/mgrs/BundleMgr"), E = t("../../../scripts/models/RoleOtherInfo"), R = t("../../../scripts/models/IntimacyModel"), O = t("../../../scripts/models/RumorModel"), w = t("../../../scripts/models/UserModel"), x = t("../../../scripts/models/EntrustModel"), D = t("../../../scripts/models/WifeUpdateModel"), A = t("../../../scripts/models/SkillUpgradeModel"), j = t("../../../scripts/models/GuestModel"), F = t("../../../scripts/models/ChildrenModel"), q = t("../../../scripts/models/TaskModel"), H = t("../../../scripts/models/ExaminationModel"), G = t("../../../scripts/models/SchoolModel"), V = t("../../../scripts/mgrs/TimeMgr"), W = t("../../../scripts/models/WorldBossModel"), K = t("../../../scripts/mgrs/StoryDialogMgr"), Q = t("../../../scripts/models/MakeUpModel"), z = t("../../../scripts/models/CopyTeamModel"), Y = t("../../../scripts/models/TeamLvFightModel"), J = t("../../../scripts/models/CrossServiceModel"), X = t("../../../scripts/mgrs/LayerMgr"), Z = t("../../../scripts/models/SpecialAdventureModel"), $ = t("../../../scripts/models/RankModel"), tt = t("../../../scripts/utils/MadUtilsTS"), et = t("../../../scripts/models/RebirthModel"), ot = t("../../../scripts/mgrs/UIMgr"), it = t("../../../scripts/gui/guidUI/GuideMgr"), st = t("../../../scripts/models/HalloweenShopModel"), nt = cc._decorator.ccclass, rt = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.npcData = {};
t.fightData = {};
t.npcID = 0;
t.btnArray = [];
t.doubleBtn = [];
t.arrayBtn = [];
t.moreArrayBtn = [];
t.twoNode = null;
t.threeNode = null;
t.fourNode = null;
t.sprite_handSprite = null;
t.sprite_button = null;
t.sprite_spriteHat = null;
t.sprite_Node12_layout1 = null;
t.sprite_Node12_layout2 = null;
t.sprite_Node123_layout1 = null;
t.sprite_Node123_layout2 = null;
t.sprite_Node123_layout3 = null;
t.sprite_Node1234_layout1 = null;
t.sprite_Node1234_layout2 = null;
t.sprite_Node1234_layout3 = null;
t.sprite_Node1234_layout4 = null;
t.sprite_Node1234_layout5 = null;
t.sprite_Node1234_layout6 = null;
t.sprite_Node1234_layout7 = null;
t.sprite_Node1234_layout8 = null;
t.sprite_label = null;
t.sprite_label_handSprite = null;
t.sprite_bgsprite_1_desLabel = null;
t.checkBtnJs = null;
t._btnScList = [];
t.nameStr = "";
return t;
}
o.prototype.initBaseData = function() {
this.npcData = {};
this.fightData = {};
this.npcID = 0;
this.btnArray = [ 87, 88, 89 ];
};
o.prototype.addButtonArray = function() {
this.btnArray = [ 87, 88, 89 ];
};
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
it.GuideMgr.addGuidePage(this);
this.arrayBtn = [];
this.moreArrayBtn = [];
this.checkBtnJs = this.getPathByNode("checkBtn");
this.sprite_bgsprite_1_desLabel = this.getPathByNode("sprite/bgsprite_1/desLabel");
this.sprite_label_handSprite = this.getPathByNode("sprite/label/handSprite");
this.sprite_label = this.getPathByNode("sprite/label");
this.twoNode = this.getPathByNode("sprite/Node12");
this.threeNode = this.getPathByNode("sprite/Node123");
this.fourNode = this.getPathByNode("sprite/Node1234");
this.sprite_Node12_layout1 = this.getPathByNode("sprite/Node12/layout1");
this.sprite_Node12_layout2 = this.getPathByNode("sprite/Node12/layout2");
this.sprite_Node123_layout1 = this.getPathByNode("sprite/Node123/layout1");
this.sprite_Node123_layout2 = this.getPathByNode("sprite/Node123/layout2");
this.sprite_Node123_layout3 = this.getPathByNode("sprite/Node123/layout3");
this.sprite_Node1234_layout1 = this.getPathByNode("sprite/Node1234/layout1");
this.sprite_Node1234_layout2 = this.getPathByNode("sprite/Node1234/layout2");
this.sprite_Node1234_layout3 = this.getPathByNode("sprite/Node1234/layout3");
this.sprite_Node1234_layout4 = this.getPathByNode("sprite/Node1234/layout4");
this.sprite_Node1234_layout5 = this.getPathByNode("sprite/Node1234/layout5");
this.sprite_Node1234_layout6 = this.getPathByNode("sprite/Node1234/layout6");
this.sprite_Node1234_layout7 = this.getPathByNode("sprite/Node1234/layout7");
this.sprite_Node1234_layout8 = this.getPathByNode("sprite/Node1234/layout8");
this.sprite_spriteHat = this.getPathByNode("sprite/spriteHat");
this.sprite_handSprite = this.getPathByNode("sprite/label/handSprite");
this.sprite_button = this.getPathByNode("sprite/button");
this.addButtonListen(this.sprite_handSprite, this, this.onClickEnterSteal);
this.addButtonListen(this.sprite_button, this, this.onClickEvent);
this.addButtonListen(this.sprite_spriteHat, this, this.onHatClickEvent);
this.sprite_spriteHat.active = !1;
this.doubleBtn.push(this.sprite_Node12_layout1);
this.doubleBtn.push(this.sprite_Node12_layout2);
this.arrayBtn.push(this.sprite_Node123_layout1);
this.arrayBtn.push(this.sprite_Node123_layout2);
this.arrayBtn.push(this.sprite_Node123_layout3);
this.moreArrayBtn.push(this.sprite_Node1234_layout1);
this.moreArrayBtn.push(this.sprite_Node1234_layout2);
this.moreArrayBtn.push(this.sprite_Node1234_layout3);
this.moreArrayBtn.push(this.sprite_Node1234_layout4);
this.moreArrayBtn.push(this.sprite_Node1234_layout5);
this.moreArrayBtn.push(this.sprite_Node1234_layout6);
this.moreArrayBtn.push(this.sprite_Node1234_layout7);
this.moreArrayBtn.push(this.sprite_Node1234_layout8);
};
o.prototype.addEventListeners = function() {
p.MessageCenter.on(T.EvName.CHECK_NPC_BTN_TYPE, this.selectCheckBtnCall, this);
p.MessageCenter.on(T.EvName.CHECK_NPC_CLOSE_EVENT, this.closeCallBack, this);
p.MessageCenter.on(T.EvName.CHANGE_CV_STATE, this.onChangeConvstnBoard, this);
p.MessageCenter.on(T.EvName.ON_SENTENCE_END, this.onOutPrison, this);
};
o.prototype.removeEventListeners = function() {
p.MessageCenter.off(T.EvName.CHECK_NPC_BTN_TYPE, this.selectCheckBtnCall, this);
p.MessageCenter.off(T.EvName.CHECK_NPC_CLOSE_EVENT, this.closeCallBack, this);
p.MessageCenter.off(T.EvName.CHANGE_CV_STATE, this.onChangeConvstnBoard, this);
p.MessageCenter.off(T.EvName.ON_SENTENCE_END, this.onOutPrison, this);
};
o.prototype.start = function() {
(46 == this.npcData.Type || 85 == this.npcData.Type && this.npcData.age > 0) && (this.nameStr = E.RoleOtherInfo.changeInputWordStr(this.nameStr));
this.sprite_label.getComponent(cc.Label).string = this.nameStr;
this.sprite_label.getComponent(cc.Label)._forceUpdateRenderData();
I.default.log("width === " + this.sprite_label.width);
this.sprite_label_handSprite.x = this.sprite_label.width;
if (46 == this.npcData.Type) {
var t = Math.floor(_.MarryModel.childData.sex);
this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = a.getText(t > 0 ? 7275 : 7276);
} else if (44 == this.npcData.Type) this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = _.MarryModel.getWifeDes(); else if (85 == this.npcData.Type) if (12661 == this.npcData.NpcID) {
var e = r.getItem(12661, "npc").Dialog, o = Math.floor(Math.random() * e.length);
this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = a.getText(e[o]);
} else {
var i = P.ChiefDiscipleModel.firstRoleData.school, s = r.getItem(i, "chiefdisciple");
(o = Math.floor(3 * Math.random()) + 1) > 3 && (o = 3);
this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = a.getText(s["word" + o]);
} else this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = a.getText(this.npcData.Description);
if (85 != this.npcData.Type && 104 != this.npcData.Type) {
var n = 0;
f.RoleBaseInfo.intimacyMap.hasOwnProperty(this.npcData.NpcID) && (n = f.RoleBaseInfo.intimacyMap[this.npcData.NpcID]);
(n < 0 || d.NpcDeadModel.judgeNpcIntimacy(this.npcData.NpcID)) && (this.sprite_spriteHat.active = !0);
}
};
o.prototype.onHatClickEvent = function() {
var t = this;
U.default.show(a.getText("1099"), [ {
flag: 0,
name: a.getText("10839")
}, {
flag: 1,
name: a.getText("10840")
} ], function(e) {
if (0 == e) {
u.MasterModel.addNpcIntimacy(t.npcData.NpcID);
y.PopUpMgr.removePopUp(t.node);
p.MessageCenter.dispatch(T.EvName.PARTNER_CONTROL, {
act: !1
});
}
}.bind(this));
};
o.prototype.onClickEnterSteal = function() {
b.StealModel.reqNpcInfo(this.npcData.NpcID);
b.StealModel.npcSceneID = this.fightData.npcSceneID;
b.StealModel.npcData = this.npcData;
this.closeConvstnBoard();
};
o.prototype.setNpcData = function(t, e) {
this.initBaseData();
this.sprite_handSprite.active = b.StealModel.canSteal && e.steal;
this.npcData = e;
this.fightData = t;
this.npcID = this.npcData.NpcID;
cc.sys.platform == cc.sys.BYTEDANCE_GAME && 0 == S.GSceneMgr.mode && 9128 == this.npcData.Age && (this.btnArray = [ 87, 88 ]);
if (46 == e.Type) this.nameStr = _.MarryModel.getChildName(); else if (44 == e.Type) this.nameStr = _.MarryModel.getWifeNpcName(); else {
19 != e.Type && 64 != e.Type || (this.sprite_handSprite.active = !1);
var o = r.getItem(this.npcID, "npc"), i = r.getItem(e.AttributeType, "npc_type");
i && o.AttributeType != e.AttributeType && 0 != i.prefix ? this.nameStr = a.getText(i.prefix) + a.getText(this.npcData.NpcName) : this.nameStr = a.getText(this.npcData.NpcName);
}
this.setCurrentSelectBtn(e.Type);
this.addBtnDatas();
};
o.prototype.showGoodEvilChiefBtn = function(t) {
this.btnArray.splice(2, 1);
if (t.id == f.RoleBaseInfo.goodCamp && f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp || t.id == f.RoleBaseInfo.evilCamp && f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.evilCamp) {
var e = !1;
if (12661 != this.npcData.NpcID) e = !0; else {
var o = P.ChiefDiscipleModel.chiefDiscpleRole;
o.hasOwnProperty("ohterInfo") && o.ohterInfo.id == f.RoleBaseInfo.roleID && (e = !0);
}
e && this.btnArray.push(6000990);
this.btnArray.push(6000991);
}
};
o.prototype.setCurrentSelectBtn = function(t) {
switch (t) {
case 2:
case 3:
case 26:
this.btnArray.push(90);
break;

case 4:
this.btnArray.push(f.RoleBaseInfo.masters.indexOf(this.npcData.NpcID) >= 0 ? 244 : 91);
15619 == this.npcData.NpcID && f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp || 15691 == this.npcData.NpcID && f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.evilCamp ? this.btnArray.push(6000523) : f.RoleBaseInfo.masters.indexOf(this.npcData.NpcID) >= 0 && u.MasterModel.judgeChuMasterBtn(this.npcData.NpcID) && this.btnArray.push(1215);
0 != this.npcData.menpai && 9 != this.npcData.menpai && this.btnArray.push("6001774");
break;

case 9:
break;

case 12:
this.btnArray.push(f.RoleBaseInfo.masters.indexOf(this.npcData.NpcID) >= 0 ? 244 : 91);
this.btnArray.push(6401);
break;

case 19:
break;

case 20:
this.btnArray.push(90);
this.btnArray.push(884);
if (f.RoleBaseInfo.finishTaskObj.hasOwnProperty(101070)) return;
if (E.RoleOtherInfo.killNum > 0 || E.RoleOtherInfo.reBirthTime > 0) return;
f.RoleBaseInfo.armStrong, f.RoleBaseInfo.shenFa, f.RoleBaseInfo.bone, f.RoleBaseInfo.understanding;
break;

case 27:
this.btnArray.push(958);
break;

case 28:
this.btnArray.push(90);
this.btnArray.push(3882);
break;

case 30:
this.btnArray.push(990);
break;

case 31:
0 == f.RoleBaseInfo.sexState && 0 == M.FindGirlModel.getCurrentState() && ("meple1402" == c.platfStr || "meple1401" == c.platfStr ? this.btnArray.push(992) : ("tw" == c.lang || "zh" == c.lang && R.default.getIntimacy(1263) >= 30) && this.btnArray.push(992));
break;

case 33:
this.btnArray.push(90);
break;

case 35:
this.btnArray = [ 87, 88, 90 ];
break;

case 36:
this.btnArray.push(90);
this.btnArray.push(1065);
break;

case 38:
this.btnArray.push(90);
this.btnArray.push(1095);
break;

case 40:
this.btnArray.push(4890);
this.btnArray.push("jh48");
break;

case 41:
case 42:
this.btnArray.push("jh6");
break;

case 43:
this.btnArray.push("jh20");
this.btnArray.push("3192");
break;

case 44:
this.btnArray = [ 87, 88, "jh64", 3626 ];
break;

case 46:
this.btnArray = [ 87, 88, 2103, "jh50", 1381 ];
break;

case 50:
this.btnArray.push(1518);
this.btnArray.push(1126);
break;

case 51:
this.btnArray.push(90);
this.btnArray.push(1256);
this.btnArray.push(9680);
this.btnArray.push(6016272);
break;

case 52:
this.btnArray.push(818);
break;

case 53:
this.npcData.hasOwnProperty("Task") && this.npcData.Task.length && this.npcData.Task[1] > 0 && this.btnArray.push(this.npcData.Task[1]);
break;

case 54:
this.btnArray.push(1456);
this.btnArray.push(3508);
break;

case 55:
this.btnArray.push(90);
this.btnArray.push(1532);
break;

case 57:
this.btnArray.push(1599);
break;

case 64:
break;

case 67:
this.btnArray.push(3585);
break;

case 68:
this.btnArray.push(818);
break;

case 70:
this.btnArray.push(90);
this.btnArray.push(3763);
this.btnArray.push(4675);
break;

case 73:
this.btnArray.push(4258);
break;

case 78:
this.btnArray.push(4878);
break;

case 81:
this.btnArray.push(818);
break;

case 84:
this.btnArray.push(6049);
break;

case 85:
var e = r.getChiefDiscipleData(S.GSceneMgr.curSceneID);
if (e.id == f.RoleBaseInfo.goodCamp || e.id == f.RoleBaseInfo.evilCamp) this.showGoodEvilChiefBtn(e); else {
this.btnArray.splice(2, 1, 90);
this.btnArray.push(496);
9 == f.RoleBaseInfo.school && this.btnArray.push(5996);
1 == G.SchoolModel.schoolTaskData.openSchoolFunction && this.btnArray.push(6131);
}
break;

case 104:
this.btnArray = [ 87, 88 ];
break;

case 107:
f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp && (this.btnArray = this.btnArray.concat([ 6000743, 29 ]));
break;

case 108:
f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp && this.btnArray.push(90);
break;

case 109:
f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.evilCamp && (this.btnArray = this.btnArray.concat([ 6000743, 29 ]));
break;

case 110:
f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.evilCamp && this.btnArray.push(90);
break;

case 112:
this.btnArray = [ 87, 88, 884 ];
break;

case 116:
this.btnArray = [ 87, 4675 ];
break;

case 117:
this.btnArray = [ 87, 90, 6002720, 6003456, 6003678 ];
break;

case 121:
this.btnArray = [ 87, 88 ];
break;

case 122:
this.btnArray = [ 87, 88, 90 ];
break;

case 123:
this.btnArray = [ 6003684, 6003685 ];
break;

case 128:
this.btnArray.push(6013316);
this.btnArray.push(6013317);
this.btnArray.push(6013318);
this.btnArray.push(6015373);
break;

case 129:
this.btnArray.push(6013348);
}
_.MarryModel.judgeIsShowProposeBtn(this.npcData.NpcID) ? this.btnArray.push("jh1") : _.MarryModel.judgeWelcomeState(this.npcData.NpcID) && this.btnArray.push("jh54");
var o = r.getConstByID(538);
16033 == this.npcData.NpcID && 2240 == S.GSceneMgr.curSceneID && R.default.getIntimacy(16033) < Math.ceil(o) && f.RoleBaseInfo.finishTaskObj.hasOwnProperty(407500) && this.btnArray.push("6003559");
E.RoleOtherInfo.activityList.indexOf(75) >= 0 && 10828 == this.npcData.NpcID && this.btnArray.push("6000488");
};
o.prototype.addBtnDatas = function() {
this.showArrayBtnList();
};
o.prototype.showArrayBtnList = function() {
var t = this.btnArray.length;
this.twoNode.active = t <= 2;
this.threeNode.active = 3 == t;
this.fourNode.active = t > 3;
this.showAllBtns(t);
};
o.prototype.showAllBtns = function(t) {
this._btnScList.length = 0;
if (2 == t) for (var e = 0; e < t; e++) {
(o = (s = cc.instantiate(this.checkBtnJs)).addComponent("checkBtn")).setNameTitle(this.btnArray[e]);
s.active = !0;
this.doubleBtn[e].addChild(s);
this.doubleBtn[e].active = !0;
this._btnScList.push(o);
}
if (3 == t) for (e = 0; e < t; e++) {
var o;
(o = (s = cc.instantiate(this.checkBtnJs)).addComponent("checkBtn")).setNameTitle(this.btnArray[e]);
s.active = !0;
this.arrayBtn[e].addChild(s);
this._btnScList.push(o);
} else for (var i = 0; i < t; i++) {
var s, n = (s = cc.instantiate(this.checkBtnJs)).addComponent("checkBtn");
n.setNameTitle(this.btnArray[i]);
s.active = !0;
this.moreArrayBtn[i].addChild(s);
this.moreArrayBtn[i].active = !0;
this._btnScList.push(n);
}
};
o.prototype.getCheckBtn = function(t) {
var e = this.btnArray.indexOf(t);
return e >= 0 ? this._btnScList[e] : null;
};
o.prototype.onClickEvent = function() {
this.closeConvstnBoard();
};
o.prototype.selectCheckBtnCall = function(e, o) {
var i = this, s = o, n = this.npcData.NpcID;
switch (s.toString()) {
case "29":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.getRankData(f.RoleBaseInfo.goodEvilCamp);
});
break;

case "87":
this.showTalkFunc();
break;

case "88":
if (44 == this.npcData.Type) this.talkNpcPopUI(n, 1); else if (46 == this.npcData.Type) {
this.closeConvstnBoard();
k.default.prefabs.load("marrySystem/ChildAttributeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 2, !0);
o.addComponent("CheckChildUI");
});
} else if (85 == this.npcData.Type) if (12661 == n) {
var c = r.getItem(n, "npc").Description;
this.showTalkContent(a.getText(c));
} else {
$.RankModel.reqRankLook(n, 1);
this.closeConvstnBoard();
} else this.talkNpcPopUI(n, 88);
break;

case "89":
this.onBattleCallBack();
break;

case "90":
var l = this.npcData.Type, p = this.npcData.Shop;
if (3 == l) k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("SaleShopBg").showSaleShop();
}); else if (2 == l || 20 == l || 36 == l || 38 == l || 51 == l || 55 == l || 70 == l) k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("NormalShopBgUI").showNormalShop(p);
}); else if (26 == l) k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("NormalShopBgUI").showNormalShop(l, n);
}); else if (28 == l) Q.MakeUpModel.reqGetFashionList(); else if (33 == l || 35 == l) 4 == O.RumorModel.spType || 9 == O.RumorModel.spType || 7 == O.RumorModel.spType ? v.ActiveModel.reqRandomShop(n) : U.default.show(a.getText(1e3)); else if (85 == l) {
var h = r.getSectShopData(G.SchoolModel.othenSchool);
k.default.prefabs.load("menpai/MenpaiShopUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("SchoolShopUI").setData(h);
});
} else 108 == l || 110 == l ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.getShopData();
}) : 117 == l ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.getShopData();
}) : 122 == l && Promise.resolve().then(function() {
return t("../../../scripts3/utils3/RogueUtil");
}).then(function(t) {
t.RogueUtil.showGoldEx();
});
this.closeConvstnBoard();
break;

case "91":
case "244":
this.onLearnCallBack();
break;

case "818":
13856 == n ? st.HalloweenShopModel.reqExchangeItemDatas(n) : k.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("ExchangeMainUI").setShopType(0, n);
});
this.closeConvstnBoard();
break;

case "884":
this.closeConvstnBoard();
k.default.prefabs.load("shopUI/BeforeXisuiUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
});
break;

case "958":
if (2 == f.RoleBaseInfo.sexState) U.default.show(a.getText(4722)); else {
var d = Q.MakeUpModel.getRoleMakeInfo();
if (d.hasOwnProperty(5) && d[5] > 0) U.default.show(a.getText(6017283)); else {
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("MakeUpBgUI").showMakeupShop();
});
}
}
break;

case "990":
var g = Q.MakeUpModel.getRoleMakeInfo();
if (g.hasOwnProperty(5) && g[5] > 0) U.default.show(a.getText("6017778")); else {
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("SurgeryFaceBgUI").showSurgeryShop();
});
}
break;

case "992":
if (parseInt(w.UserModel.entity.hunger.remaining) > 0) if (w.UserModel.entity.age.finalValue >= 16) {
this.closeConvstnBoard();
M.FindGirlModel.reqGirlAllData(n);
} else U.default.show(a.getText("746")); else U.default.show(a.getText(993));
break;

case "1065":
var I = this.npcData.Type;
k.default.prefabs.load("shopUI/PharmacyReformUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
o.addComponent("UpgradeLayerUI").setBuyType(20 == I ? 1 : 0);
});
this.closeConvstnBoard();
break;

case "1095":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("EquipDecomposeMain").showEquipUI();
});
break;

case "1518":
k.default.prefabs.load("worldBoss/DamageRank", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "1215":
this.onLeaveMasterCallBack();
break;

case "1126":
W.WorldBossModel.reqBossReward();
break;

case "1256":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("EquipWashBgUI").showEquipWashShop();
});
break;

case "9680":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("EquipSplitSelectBgUI");
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "6013316":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("EquipDemonBgUI");
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "6013317":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("CrystalInlayBgUI");
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "6013318":
this.closeConvstnBoard();
k.default.prefabs.load("shopUI/demon/MateriaFusionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MateriaFusionUI");
y.PopUpMgr.addPopUp(o);
});
break;

case "6015373":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("EquipRestoreBgUI");
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "1381":
this.closeConvstnBoard();
if (F.ChildrenModel.getChildAgeNum() >= 8) k.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
var i = o.addComponent("PromptUI");
i.setData(a.getText("1382"), !1, null, function() {
K.default.addDialogEvent(360, 1312, function() {
var t = _.MarryModel.childData, e = parseInt(t.sex) > 0 ? "sz4" : "sz3", o = [];
o.push(e);
K.default.CartoonPlayerPic(o, function() {
_.MarryModel.reqDeleteChild(0);
});
});
});
i.setClickTime(5);
}); else {
var N = r.getConstByID(201), S = a.getText(4564).replace(/\[1\]/, N);
k.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
var i = o.addComponent("PromptUI");
i.setData(S, !1, null, function() {
_.MarryModel.reqDeleteChild(1);
});
i.setClickTime(5);
});
}
break;

case "1456":
this.closeConvstnBoard();
B.WebSocketModel.openSocketNet("mount");
break;

case "1532":
this.closeConvstnBoard();
C.DriverModel.reqDriverList();
break;

case "1599":
var T = r.getItem(1, "entrust_open");
if (w.UserModel.entity.exp < parseInt(T.limit)) U.default.show(a.getText(1600).replace(/\[1\]/, T.limit)); else {
this.closeConvstnBoard();
x.EntrustModel.reqCircleHangTask();
}
break;

case "2103":
this.closeConvstnBoard();
k.default.prefabs.load("marrySystem/ChildPlayUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
o.addComponent("ChildPlayMenu");
});
break;

case "3192":
var L = _.MarryModel.marryHouseMap;
if (tt.MadUtilsTS.isNullObj(L)) U.default.show(a.getText(3226)); else {
var P = r.getTable("house"), R = _.MarryModel.marryHouseMap, j = E.RoleOtherInfo.homeFarmId, q = [];
for (var V in P) {
var Y = P[V].mapid;
R.hasOwnProperty(Y) && (0 == j || j > 0 && j != Y) && q.push(P[V]);
}
if (q.length) {
this.closeConvstnBoard();
k.default.prefabs.load("marrySystem/HouseBuilde", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
o.getComponent("BuildHouseUI").setGradenData(q);
});
} else U.default.show(a.getText(3269));
}
break;

case "3626":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShowWifeRoleUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("ShowWifeRoleUI").setLabelTitle(a.getText(3627));
});
break;

case "3763":
this.closeConvstnBoard();
k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("EquipInhertBgUI").setDatas();
});
break;

case "4675":
this.closeConvstnBoard();
116 == this.npcData.Type ? Promise.resolve().then(function() {
return t("../../../scripts3/utils3/RogueUtil");
}).then(function(t) {
t.RogueUtil.showSelect();
}) : k.default.prefabs.load("shopUI/UpgradeEntrance", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
o.addComponent("UpgradeEntrance");
});
break;

case "3882":
this.closeConvstnBoard();
_.MarryModel.getWifeNpcId() > 0 ? D.WifeUpdateModel.reqGetFashionShop() : U.default.show(a.getText(3883));
break;

case "4878":
this.closeConvstnBoard();
var Z = 0, ot = r.getCopyConstData(3), it = m.SkillTable.getMySkEvalLv();
if (parseInt(ot.level) <= 0 && ot.level2.length > 0) {
for (var nt = ot.level2.split("|"), rt = -1, at = 0, ct = 0, lt = 0; lt < nt.length; lt++) {
var pt = nt[lt].split(",");
if (parseInt(pt[0]) > rt && E.RoleOtherInfo.reBirthTime >= parseInt(pt[0])) {
at = parseInt(pt[1]);
rt = parseInt(pt[0]);
ct = lt;
}
}
it < at && (Z = ot.tips2.split("|")[ct]);
} else it < parseInt(ot.level) && (Z = ot.tips);
if (Z > 0) {
var ht = r.getItem(it, "level"), dt = a.getText(6002315).replace(/\[1\]/g, a.getText(ht.SkillEvaluate));
U.default.show(a.getText(Z) + "\n\n" + dt);
} else z.CopyTeamModel.enterTeamCopy(3);
break;

case "5023":
this.closeConvstnBoard();
k.default.prefabs.load("uispineAct/TaskAutoActionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("TaskAutoActionUI").setPlayFinishState(!1);
y.PopUpMgr.addPopUp(o);
});
break;

case "4890":
this.closeConvstnBoard();
w.UserModel.entity.age.finalValue - E.RoleOtherInfo.buyAgeTime < 18 ? U.default.show(a.getText("4901")) : _.MarryModel.getMarryNpcId() > 0 ? U.default.show(a.getText("4902")) : k.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
o.addComponent("MandarinDuckBg");
});
break;

case "6401":
this.closeConvstnBoard();
H.ExamModel.getBankList();
break;

case "jh64":
this.closeConvstnBoard();
A.SkillUpgradeModel.popUpWifeBreakList();
break;

case "jh50":
if (E.RoleOtherInfo.isUntie) U.default.show(a.getText(6372)); else if (F.ChildrenModel.getChildAgeNum() >= 8) if (0 == _.MarryModel.childData.foster_point) {
this.closeConvstnBoard();
et.RebirthModel.isCycleLife();
} else U.default.show(a.getText(4571)); else U.default.show(a.getText(2116));
break;

case "jh48":
_.MarryModel.judgeWelcomeTeam(n, 1);
break;

case "jh20":
if (f.RoleBaseInfo.finishTaskObj.hasOwnProperty("L1000")) {
this.closeConvstnBoard();
k.default.prefabs.load("marrySystem/HouseBuilde", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 1, !0);
o.getComponent("BuildHouseUI").setData(0);
});
} else U.default.show(a.getText("1226"));
break;

case "496":
this.onTaskCallBack();
break;

case "5996":
this.onAffiliationSchoolCallBack();
break;

case "6049":
this.closeConvstnBoard();
F.ChildrenModel.reqGainChildData();
break;

case "6131":
this.onRunForCallBack();
break;

case "6188":
this.onAppointCallBack();
break;

case "jh1":
this.closeConvstnBoard();
_.MarryModel.isCanNpcPropose(n);
break;

case "jh54":
_.MarryModel.startWelcomeTeam(n);
break;

case "jh6":
_.MarryModel.judgeWelcomeTeam(n, 2);
break;

case "3585":
b.StealModel.reqRelease(2);
break;

case "3508":
var ut = r.getConstByID(142);
if ((it = m.SkillTable.getMaxSkillLv()) >= Math.floor(ut)) {
this.closeConvstnBoard();
J.CrossServiceModel.reqCrossService(0);
} else U.default.show(a.getText(3529));
break;

case "6000522":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
var e = 107 == i.npcData.Type ? f.RoleBaseInfo.goodCamp : f.RoleBaseInfo.evilCamp;
t.GoodEvilModel.join(e);
});
this.closeConvstnBoard();
break;

case "6000523":
var gt = f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp ? 6000744 : 6000745;
U.default.showPrompt(a.getText(gt), function() {
u.MasterModel.checkChuMasterState(n);
});
this.closeConvstnBoard();
break;

case "6000743":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.isSeekingHelp = !1;
t.GoodEvilModel.getPlayerData();
});
this.closeConvstnBoard();
break;

case "6000990":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.getHelpInfo();
});
this.closeConvstnBoard();
break;

case "6000991":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.getData();
});
break;

case "6001774":
k.default.prefabs.load("menpai/SkillTreeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("SkillTreeUI").setData(i.npcData.menpai);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer);
});
break;

case "6002720":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.openRogueGlory();
});
break;

case "6002382":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/SkinModel");
}).then(function(t) {
t.SkinModel.getShopData();
});
break;

case "6003559":
this.closeConvstnBoard();
M.FindGirlModel.reqInviteLeave(n);
break;

case "6003456":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.openRankList();
});
break;

case "6003678":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.reqGetTalentData();
});
break;

case "6003684":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.getSellData();
});
break;

case "6003685":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.getCastData();
});
break;

case "6000488":
this.closeConvstnBoard();
st.HalloweenShopModel.reqExchangeItemDatas(n);
break;

case "6013348":
break;

case "6016272":
cc.log("武器外观");
this.closeConvstnBoard();
Promise.resolve().then(function() {
return t("../../../scripts3/model3/WeaponSkinModel");
}).then(function(t) {
t.WeaponSkinModel.reqGetWeaponSkin();
});
}
};
o.prototype.getCurTaskDes = function(t) {
var e = t.npcState, o = t.taskObj.TaskID, i = a.getText(o);
1 == e ? i = i.toString() + "[" + a.getText(1433) + "]" : 2 == e ? i = i.toString() + "[" + a.getText(1434) + "]" : 3 == e && (i = i.toString() + "[" + a.getText(1435) + "]");
return i;
};
o.prototype.showTalkFunc = function() {
var t = this.npcData, e = this.npcData.NpcID;
if (85 != t.Type && d.NpcDeadModel.judgeNpcIntimacy(e)) if (f.RoleBaseInfo.masters.indexOf(e) >= 0) {
this.closeConvstnBoard();
u.MasterModel.betrayMasterMsg(e);
} else {
var o = g.default.judgeNpcTaskData(e);
if (1 == o.length) if (t && t.jineng[1] > m.SkillTable.skillEvaluation()) {
this.closeConvstnBoard();
h.BattleMgr.startNpcFight({
npcSceneID: 1e5,
npcID: e,
npcData: t
});
} else {
i = (i = a.getText("835").replace(/1/, a.getText(t.NpcName))) + "\n【" + this.getCurTaskDes(o[0]) + "】";
this.talkShowPopUI(i);
} else if (o.length > 1) {
this.closeConvstnBoard();
k.default.prefabs.load("taskUI/MissonUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
y.PopUpMgr.addPopUp(s, X.LayerMgr.popUpLayer, 2, !0, 1);
s.addComponent("NpcTaskListUI").setData(o, e);
});
} else {
var i = a.getText("835").replace(/1/, a.getText(t.NpcName));
this.talkShowPopUI(i);
}
} else switch (parseInt(t.Type)) {
case 11:
case 15:
break;

case 9:
var s = g.default.suicideNpcDialog(t);
this.talkShowPopUI(s[0]);
break;

case 7:
this.closeConvstnBoard();
var n = g.default.boxTaskNpcFunc(t);
this.talkShowPopUI(n.dialogueStr);
break;

case 14:
this.closeConvstnBoard();
this.talkShowPopUI(a.getText(t.Dialog[0]));
break;

case 34:
if (10154 == e) if (v.ActiveModel.getTaskSelectState()) this.talkNpcPopUI(e, 87); else {
this.closeConvstnBoard();
v.ActiveModel.talkToTownDialog();
} else this.npcTalkShowUI(e, 87);
break;

case 35:
var c = this;
Z.SpecialAdventureModel.reqSpecialAdventure(3, function() {
c.npcTalkShowUI(e, 87);
});
break;

case 44:
this.closeConvstnBoard();
j.GuestModel.enterTalkNpc(e);
break;

case 46:
var l = F.ChildrenModel.getChildData(), p = f.RoleBaseInfo.sexId > 0 ? l.dialog[1] : l.dialog[0];
this.talkShowPopUI(a.getText(p), 46);
break;

case 67:
this.closeConvstnBoard();
K.default.addDialogEvent("1500208", this.npcID, null, function() {
b.StealModel.reqRelease(1);
});
break;

case 85:
var I = "";
if (12661 == this.npcData.NpcID) {
var C = r.getItem(12661, "npc").Dialog, _ = Math.floor(Math.random() * C.length);
I = a.getText(C[_]);
} else {
var M = P.ChiefDiscipleModel.firstRoleData.school, B = r.getItem(M, "chiefdisciple");
(_ = Math.floor(3 * Math.random()) + 1) > 3 && (_ = 3);
I = a.getText(B["word" + _]);
}
this.talkShowPopUI(I, 85);
break;

default:
this.npcTalkShowUI(e, 87);
}
};
o.prototype.talkNotTaskPopUI = function(t, e) {
k.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
y.PopUpMgr.addPopUp(s, X.LayerMgr.popUpLayer, 2, !0, 1);
s.addComponent("ChatOrCheckNpc").setNotFinishTask(t, e);
});
};
o.prototype.talkShowPopUI = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = !0);
k.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
y.PopUpMgr.addPopUp(n, X.LayerMgr.popUpLayer, 2, !0, 1);
n.addComponent("ChatOrCheckNpc").setShowStringFun(t, e, o);
});
};
o.prototype.talkNpcPopUI = function(t, e) {
var o = this;
k.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
y.PopUpMgr.addPopUp(s, X.LayerMgr.popUpLayer, 2, !0, 1);
s.addComponent("ChatOrCheckNpc").setNpcID(o.npcData, e);
});
};
o.prototype.npcTalkShowUI = function(t, e) {
if (1 == (u = g.default.judgeNpcTaskData(t)).length) {
var o = u[0];
if (1 == o.npcState) {
if (5 == o.taskObj.Type) {
this.showTaskInfo(a.getText(o.taskObj.FinishDialog), 5, o);
return;
}
this.closeConvstnBoard();
this.checkTaskPlay(o, 1);
} else if (2 == o.npcState) {
var i = o.taskObj;
this.closeConvstnBoard();
5 == i.Type || 6 == i.Type || 7 == i.Type || 8 == i.Type ? q.TaskModel.reqCircleGetTaskData(i.TaskID) : 9 == i.Type || 10 == i.Type || 11 == i.Type || 12 == i.Type || 13 == i.Type ? q.TaskModel.reqCircleGetTaskData(i.TaskID) : this.checkTaskPlay(o, 0);
} else if (3 == o.npcState) {
var s = o.taskObj;
if (3 == s.Type && s.Fight > 0 && s.Fight == parseInt(s.SpRequire)) {
this.closeConvstnBoard();
var n = o.taskObj.Fight, r = {
npcSceneID: this.fightData.npcSceneID,
npcID: n,
npcData: f.RoleBaseInfo.setCurrentNpcData(n),
showbubble: !1
};
h.BattleMgr.startNpcFight(r);
f.RoleBaseInfo.autoFightTaskId = s.TaskID;
return;
}
var c = {}, l = a.getText(o.taskObj.UnfinishDialog);
if (5 == o.taskObj.Type || 6 == o.taskObj.Type || 7 == o.taskObj.Type || 8 == o.taskObj.Type) {
var p = f.RoleBaseInfo.requireTaskObj, d = p[o.taskObj.TaskID].circleTaskObj;
l = 8 == o.taskObj.Type ? l.replace(/1/, d.collectName) : (l = l.replace(/1/, d.visitMap)).replace(/2/, d.visitName);
c = p[o.taskObj.TaskID];
}
this.talkNotTaskPopUI(l, c);
}
} else if (u.length > 1) {
this.closeConvstnBoard();
var u = g.default.judgeNpcTaskData(t);
k.default.prefabs.load("taskUI/MissonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, X.LayerMgr.popUpLayer, 2, !0, 1);
o.addComponent("NpcTaskListUI").setData(u);
});
} else this.talkNpcPopUI(t, e);
};
o.prototype.showTalkContent = function(t) {
k.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, X.LayerMgr.popUpLayer, 2, !0, 1);
i.addComponent("ChatOrCheckNpc").setShowStringFun(t);
});
};
o.prototype.showTaskInfo = function(t, e, o) {
k.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
y.PopUpMgr.addPopUp(n, X.LayerMgr.popUpLayer, 2, !0, 1);
n.addComponent("ChatOrCheckNpc").setShowStringFun(t, e, o);
});
};
o.prototype.closeCallBack = function() {
this.closeConvstnBoard();
};
o.prototype.onChangeConvstnBoard = function(t, e) {
this.addButtonArray();
this.setCurrentSelectBtn(e);
this.addBtnDatas();
};
o.prototype.onOutPrison = function() {
this.closeConvstnBoard();
K.default.addDialogEvent("1500207", this.npcID, function() {
S.GSceneMgr.go2Scene(1130);
}, null, null);
};
o.prototype.onBattleCallBack = function() {
var t = r.getItem(this.npcID, "npc");
if (64 != t.Type) if (34 == t.Type && v.ActiveModel.judgeFightNpcType(this.npcID)) {
this.closeConvstnBoard();
v.ActiveModel.startFightMonster(this.npcID, this.fightData);
} else if (116 != t.Type) if (w.UserModel.entity.hunger.remaining <= 0) U.default.show(a.getText(386)); else if (19 != Number(t.Type)) {
var e = N.TowerModel.getCurMonsterObj().id, o = N.TowerModel.elitMasterData;
if (2 == S.GSceneMgr.mode && e > 0) {
if (this.npcID == e) {
if (N.TowerModel.getStrengthNum() > 0) {
N.TowerModel.curStrengthNum--;
this.closeConvstnBoard();
h.BattleMgr.startLangHFight(this.fightData).then(function(t) {
t || N.TowerModel.reqForceLeaveTower();
});
} else U.default.show(a.getText(1628));
return;
}
if (o.length > 0 && this.npcID == o[0]) {
this.closeConvstnBoard();
var i = {
npcSceneID: 1,
npcID: this.fightData.npcID,
npcData: this.fightData.npcData
};
h.BattleMgr.startLangHFight(i).then(function() {});
return;
}
}
if (!this.judgeNpcLevel()) {
if (P.ChiefDiscipleModel.startNpcFight(this.npcID)) {
if (L.PackageModel.fightJudgePackageLimit(this.fightData.npcSceneID, this.npcID, this.npcData)) return;
s = {
npcSceneID: this.fightData.npcSceneID,
npcID: this.npcID,
npcData: this.npcData
};
this.npcData.hasOwnProperty("BeforeBattle") && this.npcData.BeforeBattle ? p.MessageCenter.dispatch(T.EvName.BATTLE_DIALOG_EVENT, s) : h.BattleMgr.startNpcFight(s);
}
this.closeConvstnBoard();
}
} else {
this.closeConvstnBoard();
var s = {
npcSceneID: this.fightData.npcSceneID,
npcID: this.npcID,
npcData: this.npcData
};
h.BattleMgr.startBossFight(s);
} else {
this.closeConvstnBoard();
h.BattleMgr.startRoguePVEFight({
npcID: this.npcID
});
} else {
if (!r.getItem(this.npcID, "elite_npc").alone && z.CopyTeamModel.teamBrief.TeamLeaderId != f.RoleBaseInfo.roleID) {
U.default.show(a.getText(3347));
return;
}
this.closeConvstnBoard();
Y.TeamLvFightModel.reqBattle(this.npcID);
}
};
o.prototype.judgeNpcLevel = function() {
var t = this.npcData.jineng[1];
this.npcData.qinggong[1] > t && (t = this.npcData.qinggong[1]);
this.npcData.neigong[1] > t && (t = this.npcData.neigong[1]);
if (m.SkillTable.getMySkEvalLv() < 30 && t > 100) {
U.default.show(a.getText(4112));
return !0;
}
return !1;
};
o.prototype.onLearnCallBack = function() {
var t = this;
if (f.RoleBaseInfo.masters.indexOf(this.npcID) >= 0) {
this.closeConvstnBoard();
d.NpcDeadModel.judgeNpcIntimacy(this.npcID) ? u.MasterModel.betrayMasterMsg(this.npcID) : k.default.prefabs.load("skillsUI/ConsultUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, X.LayerMgr.popUpLayer);
i.addComponent("ConsultUI").setNpcID(t.npcID);
});
} else {
var e = r.getItem(this.npcID, "master"), o = r.getItem(this.npcID, "npc");
if (d.NpcDeadModel.judgeNpcIntimacy(this.npcID)) {
var i = a.getText("835").replace(/1/, a.getText(o.NpcName));
this.talkShowPopUI(i, -1);
return;
}
if (g.default.judgeMasterTaskCondition(e)) g.default.saveMasterTask(this.npcID); else if (e.hasOwnProperty("text") && e.text > 0) this.talkShowPopUI(a.getText(e.text), 0); else {
var s = g.default.ApprenticeMasterCheck(e, 0);
this.talkShowPopUI(s, 0);
}
}
};
o.prototype.onLeaveMasterCallBack = function() {
this.closeConvstnBoard();
E.RoleOtherInfo.isUntie ? U.default.show(a.getText(6372)) : u.MasterModel.checkChuMasterState(this.npcID);
};
o.prototype.onTaskCallBack = function() {
var t = this, e = G.SchoolModel.schoolTaskData;
if (1 == e.eRet) {
ot.uiMgr.networkUI && ot.uiMgr.showNetworkUI();
k.default.prefabs.load("menpai/MenpaiMissionUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, X.LayerMgr.popUpLayer);
i.addComponent("SchoolTaskUI");
ot.uiMgr.networkUI && ot.uiMgr.hideNetworkUI();
t.closeConvstnBoard();
});
} else if (3 == e.eRet) if (0 == f.RoleBaseInfo.school) {
U.default.show(a.getText(6128));
this.closeConvstnBoard();
} else {
U.default.show(a.getText(6129));
this.closeConvstnBoard();
}
};
o.prototype.onAffiliationSchoolCallBack = function() {
var t = G.SchoolModel.schoolTaskData;
1 == t.eRet && (G.SchoolModel.othenSchool == t.affiliationSchool ? G.SchoolModel.reqAffiliationSchool() : t.offeringState > 0 ? U.default.show(a.getText(6254), [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(t) {
0 == t && G.SchoolModel.reqAffiliationSchool();
}) : G.SchoolModel.reqAffiliationSchool());
this.closeConvstnBoard();
};
o.prototype.onRunForCallBack = function() {
var t = G.SchoolModel.schoolTaskData;
if (0 == t.affiliationSchool) if (9 == f.RoleBaseInfo.school) {
U.default.show(a.getText(6179));
this.closeConvstnBoard();
} else this.onPromotionAction(); else if (G.SchoolModel.othenSchool == t.affiliationSchool) this.onPromotionAction(); else {
this.closeConvstnBoard();
U.default.show(a.getText(6179));
}
};
o.prototype.onPromotionAction = function() {
var t = G.SchoolModel.schoolTaskData;
if (1 == t.eRet) {
var e = null, o = new Date(V.TimeMgr.getSTimestamp());
if (t.isSundayOpen) {
if (1 == t.schoolActivityFirstOpen) {
e = a.getText(7033);
1 == t.isDeputyMaster && (e = a.getText(7110));
} else if (1 == t.isCompleteSchoolActivity) {
e = a.getText(6445);
1 == t.isDeputyMaster && (e = a.getText(7110));
} else e = a.getText(6159);
var i = o.getHours(), s = o.getMinutes();
if (i >= 21) if (21 == i) s > 10 && (e = a.getText(7043)); else {
e = a.getText(7043);
i >= 23 && (e = a.getText(7033));
}
if (1 == t.isOpenSchoolActivity && 0 == t.isOpenSchoolArena) {
e = null;
cc.sys.localStorage.removeItem(f.RoleBaseInfo.roleID + "skillIdList");
cc.sys.localStorage.removeItem(f.RoleBaseInfo.roleID + "skillId");
G.SchoolModel.reqSchoolFirstTry();
}
if (0 == t.isOpenSchoolActivity && 1 == t.isOpenSchoolArena) {
e = null;
B.WebSocketModel.openSocketNet("school");
}
} else e = a.getText(7033);
if (e) {
cc.sys.localStorage.removeItem(f.RoleBaseInfo.roleID + "skillIdList");
cc.sys.localStorage.removeItem(f.RoleBaseInfo.roleID + "skillId");
U.default.show(e);
}
}
this.closeConvstnBoard();
};
o.prototype.getWeek = function() {
var t = new Date(V.TimeMgr.getSTimestamp()), e = t.getFullYear(), o = t.getMonth(), i = (new Date(e, o, 1), 
7 - t.getDay() % 7);
cc.log("星期", t.getDay(), t);
return 7 == i;
};
o.prototype.onAppointCallBack = function() {
9 == f.RoleBaseInfo.school ? U.default.show(a.getText(7032)) : f.RoleBaseInfo.school == G.SchoolModel.othenSchool ? this.onAppointAction() : U.default.show(a.getText(7034));
this.closeConvstnBoard();
};
o.prototype.onAppointAction = function() {
var t = P.ChiefDiscipleModel.chiefDiscpleRole.ohterInfo, e = G.SchoolModel.schoolTaskData.schoolTask[G.SchoolModel.othenSchool].popularity, o = r.getSectLevelData(G.SchoolModel.othenSchool, 4), i = r.getSectLevelData(G.SchoolModel.othenSchool, 5);
if (G.SchoolModel.doorMianData.hasOwnProperty("id")) if (G.SchoolModel.doorMianData.id != f.RoleBaseInfo.roleID) if (e >= o.need_pre) {
var s = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ][G.SchoolModel.othenSchool - 1];
n = (n = a.getText(6181)).replace(/\[1\]/, e);
e < i.need_pre ? n = n.replace(/\[2\]/, a.getText(s)) : e >= i.need_pre && (n = n.replace(/\[2\]/, a.getText(i.name)));
U.default.show(n, [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(t) {
0 == t && G.SchoolModel.reqSchoolTakeOfficeApply();
});
} else G.SchoolModel.reqSchoolTakeOfficeApply(); else G.SchoolModel.reqGetSchoolAppoint(1); else if (null != t && t.hasOwnProperty("id")) if (t.id != f.RoleBaseInfo.roleID) if (e >= o.need_pre) {
var n;
s = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ][G.SchoolModel.othenSchool - 1];
n = (n = a.getText(6181)).replace(/\[1\]/, e);
e < i.need_pre ? n = n.replace(/\[2\]/, a.getText(s)) : e >= i.need_pre && (n = n.replace(/\[2\]/, a.getText(i.name)));
U.default.show(n, [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(t) {
0 == t && G.SchoolModel.reqSchoolTakeOfficeApply();
});
} else G.SchoolModel.reqSchoolTakeOfficeApply(); else G.SchoolModel.reqGetSchoolAppoint(1); else U.default.show(a.getText(7005));
};
o.prototype.checkTaskPlay = function(t, e) {
0 == e ? g.default.reqTaskCheckUI(t) : 1 == e && g.default.finishTaskCheckUI(t);
};
o.prototype.closeConvstnBoard = function() {
p.MessageCenter.dispatch(T.EvName.PARTNER_CONTROL, {
act: !1
});
y.PopUpMgr.removePopUp(this.node);
it.GuideMgr.deleteGuidePage(this.node.name);
};
return n([ nt ], o);
}(l.UIComponent);
o.ConvstnBoard = rt;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/mgrs/UIMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/ChiefDiscipleModel": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/EntrustModel": void 0,
"../../../scripts/models/ExaminationModel": void 0,
"../../../scripts/models/FindGirlModel": void 0,
"../../../scripts/models/GuestModel": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/models/IntimacyModel": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/MasterModel": void 0,
"../../../scripts/models/NpcDeadModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/RankModel": void 0,
"../../../scripts/models/RebirthModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/models/SpecialAdventureModel": void 0,
"../../../scripts/models/StealModel": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/TeamLvFightModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/WifeUpdateModel": void 0,
"../../../scripts/models/WorldBossModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/models/wSocket/WebSocketModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../../scripts3/model3/GoodEvilModel": void 0,
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/SkinModel": void 0,
"../../../scripts3/model3/WeaponSkinModel": void 0,
"../../../scripts3/utils3/RogueUtil": void 0
} ],