PropertyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e637Ik6qpKLZ2wvn50cwwv", "PropertyUI");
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
o.PropertyUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/battlesystem/EquipmentType"), c = t("../../../scripts/utils/MadUtils"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/models/InventoryModel"), f = t("../../../scripts/models/MarryModel"), m = t("../../../scripts/models/ChildrenModel"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/models/AchieveModel"), I = t("../../../scripts/core/ui/mgrs/PopUpMgr"), b = t("../../../scripts/mgrs/BundleMgr"), C = t("../../../scripts/models/UserModel"), _ = t("../../../scripts/gui/uicomponents/Alert"), M = t("../../../scripts/mgrs/LayerMgr"), B = t("../../../scripts/core/events/MessageCenter"), N = t("../../../scripts/utils/EvName"), S = t("../../../scripts/mgrs/GSceneMgr"), T = t("../../../scripts/mgrs/TimeMgr"), L = t("../../../scripts/models/RumorModel"), P = t("../../../scripts/gui/guidUI/GuideMgr"), U = t("../../../scripts/mgrs/LoginMgr"), k = t("../../../scripts/net/NetMgr"), E = cc._decorator.ccclass, R = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.tipsBtn = null;
t.jmBtn = null;
t.goldLabel = null;
t.coinsLabel = null;
t.expLabel = null;
t.potentialLabel = null;
t.evilnessLabel = null;
t.strengthLabel = null;
t.shenFaLabel = null;
t.genguLabel = null;
t.perceptionLabel = null;
t.luckNumLable = null;
t.attackLabel = null;
t.defenseLabel = null;
t.hitChanceLabel = null;
t.dodgeLabel = null;
t.titleBtn = null;
t.infoRichText = null;
t.infoText = null;
t.prestigeBtn = null;
t.roleDressUI = null;
t.roleSprite = null;
t.JinMaiUI = null;
t.AchieveBgUI = null;
t.ShowHurtUI = null;
t.pandaUI = null;
t.HPLabel = null;
t.MPLabel = null;
t.btnDegree = null;
t.DegreeLabel = null;
t.HungerLabel = null;
t.buff1btn = null;
t.buff2btn = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
P.GuideMgr.addGuidePage(this);
this.tipsBtn = this.getPathByNode("Bg/BaseInfoBg/TipsButton");
this.addButtonListen(this.tipsBtn, this, this.onShowTips);
this.jmBtn = this.getPathByNode("Bg/BaseInfoBg/JmButton");
this.addButtonListen(this.jmBtn, this, this.onShowJinmaiUI);
this.goldLabel = this.getPathByNode("Bg/BaseInfoBg/GoldLabel");
this.coinsLabel = this.getPathByNode("Bg/BaseInfoBg/CoinsLabel");
this.expLabel = this.getPathByNode("Bg/BaseInfoBg/ExpLabel");
this.potentialLabel = this.getPathByNode("Bg/BaseInfoBg/PotentialLabel");
this.evilnessLabel = this.getPathByNode("Bg/BaseInfoBg/EvilnessLabel");
this.prestigeBtn = this.getPathByNode("Bg/BaseInfoBg/prestige");
this.prestigeBtn.active = !1;
this.addButtonListen(this.prestigeBtn, this, this.onMyReputationUI);
this.strengthLabel = this.getPathByNode("Bg/SkillInfoBg/StrengthLabel");
this.shenFaLabel = this.getPathByNode("Bg/SkillInfoBg/ShenFaLabel");
this.genguLabel = this.getPathByNode("Bg/SkillInfoBg/GenguLabel");
this.perceptionLabel = this.getPathByNode("Bg/SkillInfoBg/PerceptionLabel");
this.luckNumLable = this.getPathByNode("Bg/SkillInfoBg/LuckNumLabel");
this.attackLabel = this.getPathByNode("Bg/SkillInfoBg/AttackLabel");
this.defenseLabel = this.getPathByNode("Bg/SkillInfoBg/DefenseLabel");
this.hitChanceLabel = this.getPathByNode("Bg/SkillInfoBg/HitChanceLabel");
this.dodgeLabel = this.getPathByNode("Bg/SkillInfoBg/DodgeLabel");
this.roleDressUI = this.getPathByNode("Bg/InfoBg/RoleSprite/RoleDressUI");
this.roleSprite = this.getPathByNode("Bg/InfoBg/RoleSprite");
this.titleBtn = this.getPathByNode("Bg/InfoBg/TitleButton");
this.addButtonListen(this.titleBtn, this, this.onCheckCallBack);
this.infoRichText = this.getPathByNode("Bg/InfoBg/roleTitle");
this.infoText = this.getPathByNode("Bg/InfoBg/ScrollView/view/content/roleDes");
this.pandaUI = this.getPathByNode("Bg/InfoBg/RoleSprite/PandaDressUI");
this.HPLabel = this.getPathByNode("Bg/BaseInfoBg/HPLabel");
this.MPLabel = this.getPathByNode("Bg/BaseInfoBg/layout/MPLabel");
this.btnDegree = this.getPathByNode("Bg/BaseInfoBg/layout/btnDegree");
this.addButtonListen(this.btnDegree, this, this.onClickBtnDegree, 1);
this.DegreeLabel = this.getPathByNode("Bg/BaseInfoBg/layout/btnDegree/DegreeLabel");
this.HungerLabel = this.getPathByNode("Bg/BaseInfoBg/HungerLabel");
this.buff1btn = this.getPathByNode("Bg/InfoBg/buffNode/buff1");
this.buff2btn = this.getPathByNode("Bg/InfoBg/buffNode/buff2");
this.addButtonListen(this.buff1btn, this, this.onShowBuff, 1);
this.addButtonListen(this.buff2btn, this, this.onShowBuff, 2);
this.infoRichText.parent.getComponent(cc.Widget).updateAlignment();
this.setBaseInfo();
if (this.birthdayTaskCheck()) {
this.pandaUI.active = !0;
this.pandaUI.addComponent("PandaRoleUI").setDressData(0);
this.roleDressUI.active = !1;
} else this.roleDressUI.getComponent("RoleDressUI").setDressData({}, 0, 0);
this.addButtonListen(this.roleSprite, this, this.onShowHurtUI);
if (U.LoginMgr.checkMiniGame() || U.LoginMgr.checkMiniH5()) {
this.tipsBtn.getComponent(cc.Widget).top += 60;
this.jmBtn.getComponent(cc.Widget).top += 60;
this.prestigeBtn.getComponent(cc.Widget).top += 60;
}
var t = this.getPathByNode("Bg/InfoBg/RoleSprite/rogueRank");
if (u.RoleOtherInfo.rogueRank > 0) {
var o = r.getItem(u.RoleOtherInfo.rogueRank, "rogue_reputation");
this.setSpriteFrame(t, "ui/rogue/" + o.icon);
this.addButtonListen(t, this, this.onClickRank);
} else t.active = !1;
this.checkAchievement();
this._CTSRoleData();
};
o.prototype.checkAchievement = function() {
var t = this.getPathByNode("Bg/InfoBg/achiBtn");
if (t) {
var e = u.RoleOtherInfo.achiRId;
if (e > 0) {
var o = r.getItem(e, "achieve_rate");
this.setSpriteFrameName(t, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), o.pic);
this.addButtonListen(t, this, this.onClickAchi, e);
}
}
};
o.prototype.onClickAchi = function(t) {
var e = t.node.tag1;
b.default.prefabs.load("network/achievement/checkRate", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("AchieveCheckRate");
I.PopUpMgr.addPopUp(i, M.LayerMgr.topLayer, void 0, !0);
s.setData(e);
});
};
o.prototype.onClickRank = function() {
var t = r.getItem(u.RoleOtherInfo.rogueRank, "rogue_reputation");
_.default.show(l.getText(6003770).replace(/\[1\]/, l.getText(t.name)));
};
o.prototype.onClickBtnDegree = function() {
b.default.prefabs.load("home/DegreeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, M.LayerMgr.popUpLayer, I.Modal.Translucent, !0);
});
};
o.prototype.addEventListeners = function() {
B.MessageCenter.on(N.EvName.CHANGE_ROLE_INFO, this.setBaseInfo, this);
B.MessageCenter.on(N.EvName.UPDATA_TITLE_NAME, this.setBaseInfo, this);
};
o.prototype.removeEventListeners = function() {
B.MessageCenter.off(N.EvName.CHANGE_ROLE_INFO, this.setBaseInfo, this);
B.MessageCenter.off(N.EvName.UPDATA_TITLE_NAME, this.setBaseInfo, this);
};
o.prototype.start = function() {};
o.prototype.setBaseInfo = function() {
var t = C.UserModel.entity, e = "", o = " :  ";
e = l.getText(506) + o + v.RoleBaseInfo.gold;
this.goldLabel.getComponent(cc.Label).string = e;
e = l.getText(35) + o + v.RoleBaseInfo.coins;
this.coinsLabel.getComponent(cc.Label).string = e;
e = l.getText(36) + o + C.UserModel.entity.exp;
this.expLabel.getComponent(cc.Label).string = e;
e = l.getText(37) + o + v.RoleBaseInfo.potentials;
this.potentialLabel.getComponent(cc.Label).string = e;
var i = r.getItmcData(C.UserModel.entity.evilness), s = l.getText(40) + o + l.getText(i.Description) + "（" + C.UserModel.entity.evilness + "）";
this.evilnessLabel.getComponent(cc.Label).string = s;
e = l.getText(41) + o + C.UserModel.entity.strength.finalValue + "/" + v.RoleBaseInfo.baseArmStrong;
this.strengthLabel.getComponent(cc.Label).string = e;
e = l.getText(42) + o + C.UserModel.entity.shenfa.finalValue + "/" + v.RoleBaseInfo.baseShenFa;
this.shenFaLabel.getComponent(cc.Label).string = e;
e = l.getText(44) + o + C.UserModel.entity.gengu.finalValue + "/" + v.RoleBaseInfo.baseBone;
this.genguLabel.getComponent(cc.Label).string = e;
e = l.getText(43) + o + C.UserModel.entity.perception.finalValue + "/" + v.RoleBaseInfo.baseUnderstanding;
this.perceptionLabel.getComponent(cc.Label).string = e;
e = l.getText(45) + o + C.UserModel.entity.luckValue;
this.luckNumLable.getComponent(cc.Label).string = e;
e = l.getText(48) + o + Math.floor(C.UserModel.entity.attack.finalValue);
this.attackLabel.getComponent(cc.Label).string = e;
e = l.getText(49) + o + Math.floor(C.UserModel.entity.defense.finalValue);
this.defenseLabel.getComponent(cc.Label).string = e;
e = l.getText(46) + o + Math.floor(C.UserModel.entity.hitChance.finalValue);
this.hitChanceLabel.getComponent(cc.Label).string = e;
e = l.getText(47) + o + Math.floor(C.UserModel.entity.dodge.finalValue);
this.dodgeLabel.getComponent(cc.Label).string = e;
e = "";
var n = "", p = v.RoleBaseInfo.sexState, h = u.RoleOtherInfo.changeInputWordStr(v.RoleBaseInfo.userName), I = u.RoleOtherInfo.getRealAgeNum(), b = v.RoleBaseInfo.goodEvilCamp > 0 ? "|" + l.getSchool(v.RoleBaseInfo.goodEvilCamp) : "";
if (u.RoleOtherInfo.buyAgeTime > 0 || u.RoleOtherInfo.checkRealAgeState()) {
var _ = this.getCurBuyAgeDes();
n = l.getText(6001311).replace(/\[37\]/g, l.getSchool(t.school) + b).replace(/\[38\]/g, "<size=26>" + h + "</size>");
e = l.getText(6001312).replace(/\[39\]/g, t.name).replace(/\[53\]/g, l.getText(_)).replace(/\[54\]/g, I.toString()).replace(/\[41\]/g, u.RoleOtherInfo.getSexNameStrFunc(p)) + "\n";
} else if (cc.sys.platform == cc.sys.BYTEDANCE_GAME && t.age.finalValue < 18) {
n = l.getText(6001311).replace(/\[37\]/g, l.getSchool(t.school) + b).replace(/\[38\]/g, "" + h);
e = l.getText(6001314).replace(/\[39\]/g, t.name).replace(/\[40\]岁的/g, "").replace(/\[41\]/g, u.RoleOtherInfo.getSexNameStrFunc(p)) + "\n";
} else {
n = l.getText(6001311).replace(/\[37\]/g, l.getSchool(t.school) + b).replace(/\[38\]/g, "" + h);
e = l.getText(6001314).replace(/\[39\]/g, t.name).replace(/\[40\]/g, I.toString()).replace(/\[41\]/g, u.RoleOtherInfo.getSexNameStrFunc(p)) + "\n";
}
this.infoRichText.getComponent(cc.RichText).string = n;
e += l.getText(481).replace(/\[39\]/, t.name) + "\n";
var M = u.RoleOtherInfo.getFaceDesFunc(t.getAppearance(), p, I);
e = e.replace(/\[42\]/, l.getText(M));
var B = u.RoleOtherInfo.getBodyDesFunc(t.getBodyType(), p);
e = e.replace(/\[43\]/, l.getText(B));
var N = u.RoleOtherInfo.getBasefaceDesFunc(t.getTotalLook(), p, I);
e = e.replace(/\[44\]/, l.getText(N));
var S = d.SkillTable.getMyRoleArtLv(), L = r.getItem(S < 1 ? 1 : S, "level");
e += l.getText(925).replace(/\[45\]/, l.getText(L.SkillEvaluate));
var P = t.getEquipment(a.WEAPON), U = 0;
P && g.InventoryModel.getEquipmentInfo(P.id) && (U = g.InventoryModel.getEquipmentInfo(P.id).itemID);
var k = c.getChushouDes(U);
e = e.replace(/\[46\]/, k);
if (f.MarryModel.getMarryNpcId() > 0) {
var E = f.MarryModel.getMarryNpcId(), R = r.getItem(E, "propose"), O = l.getText(1 == t.sex ? "392" : "390").replace(/\[39\]/, t.name);
e = e + "\n" + (O = O.replace(/\[47\]/, l.getText(R.married_name)));
} else e = e + "\n" + l.getText(1 == t.sex ? "391" : "389").replace(/\[39\]/, t.name);
if (u.RoleOtherInfo.reBirthTime > 0) {
var w = f.MarryModel.cycleData[2], x = l.getText(393).replace(/\[48\]/, w[0]);
e = e + "\n" + (x = x.replace(/\[49\]/, u.RoleOtherInfo.reBirthTime));
}
1 == t.sex && 2 == f.MarryModel.loveState && (e = e + "\n" + m.ChildrenModel.getChildrenAgeDes());
this.infoText.getComponent(cc.Label).string = e;
for (var D = this.infoRichText.getComponent(cc.RichText)._labelSegments, A = 0; A < D.length; A++) ;
var j = y.AchieveModel.getAchieveData(), F = l.getText(1445);
if (j.hasOwnProperty("e") && parseInt(j.e) > 0) {
var q = r.getItem(j.e, "player_title");
F = l.getText(q.name);
this.titleBtn.getComponent(cc.Label).string = "【" + F + "】";
q.color.length ? this.titleBtn.color = cc.color(q.color[0], q.color[1], q.color[2], 255) : this.titleBtn.color = cc.color(0, 0, 0, 255);
} else {
this.titleBtn.color = cc.color(0, 0, 0, 255);
this.titleBtn.getComponent(cc.Label).string = "【" + F + "】";
}
this.HPLabel.getComponent(cc.Label).string = l.getText(2) + o + Math.floor(t.hp.remaining) + "/" + Math.floor(t.hp.limit) + "(" + Math.floor(t.hp.limit / t.hp.finalValue * 100) + "%)";
this.MPLabel.getComponent(cc.Label).string = l.getText(3) + o + Math.floor(t.mp.remaining) + "/" + Math.floor(t.mp.limit);
var H = u.RoleOtherInfo.getDegreeLv();
this.DegreeLabel.getComponent(cc.Label).string = H <= 0 ? "" : "（" + l.getText(r.getItem(H, "degree").name) + "）";
this.HungerLabel.getComponent(cc.Label).string = l.getText(38) + o + Math.floor(t.hunger.remaining) + "/" + Math.floor(t.hunger.finalValue);
if (u.RoleOtherInfo.wineData.hasOwnProperty(7911) && u.RoleOtherInfo.wineData[7911] > T.TimeMgr.getSTimestamp()) {
this.buff1btn.getChildByName("Label").getComponent(cc.Label).string = l.getText(2103134);
this.buff1btn.active = !0;
}
if (u.RoleOtherInfo.avatarInfo.length > 0 && u.RoleOtherInfo.avatarInfo[2] > T.TimeMgr.getSTimestamp()) {
this.buff2btn.getChildByName("Label").getComponent(cc.Label).string = l.getText(2103005);
this.buff2btn.active = !0;
}
};
o.prototype.getCurBuyAgeDes = function() {
var t = u.RoleOtherInfo.getRealAgeNum(), e = 1176;
t <= 25 ? e = 1179 : t > 25 && t <= 30 ? e = 1178 : t > 30 && t <= 40 ? e = 1177 : t > 40 && (e = 1176);
return e;
};
o.prototype.birthdayTaskCheck = function() {
var t = v.RoleBaseInfo.finishTaskObj, e = S.GSceneMgr.getCurSceneID();
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(Math.floor(e)) || !t.hasOwnProperty(212320) || t.hasOwnProperty(212650));
};
o.prototype.onShowTips = function() {
_.default.show(l.getText("754"));
};
o.prototype.onMyReputationUI = function() {};
o.prototype.onShowJinmaiUI = function() {
var t = this;
I.PopUpMgr.removePopUp(this.JinMaiUI);
this.JinMaiUI = null;
b.default.prefabs.load("zhenyuanUI/JinMaiUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("JinMaiUI").setData({
callBack: function() {
t.node.active = !0;
}
});
I.PopUpMgr.addPopUp(i, M.LayerMgr.popUpLayer);
t.node.active = !1;
t.JinMaiUI = i;
});
};
o.prototype.onCheckCallBack = function() {
var t = this;
I.PopUpMgr.removePopUp(this.AchieveBgUI);
this.AchieveBgUI = null;
b.default.promiseLoad("comUI/ComBgUI", {
pathName: "achieveUI/AchieveUI"
}, function(e) {
var o = cc.instantiate(e);
o.addComponent("AchieveBgUI");
I.PopUpMgr.addPopUp(o, M.LayerMgr.popUpLayer);
t.AchieveBgUI = o;
});
};
o.prototype.onShowBuff = function(t) {
var e = 1 == t.node.tag1 ? 7911 : 7782;
if (7911 == e && u.RoleOtherInfo.wineData.hasOwnProperty(7911) && u.RoleOtherInfo.wineData[7911] > T.TimeMgr.getSTimestamp()) {
var o = u.RoleOtherInfo.wineData[7911] - T.TimeMgr.getSTimestamp();
_.default.show(l.getText(7577) + L.RumorModel.showSecondTime(.001 * o));
} else if (7782 == e && u.RoleOtherInfo.avatarInfo.length > 0 && u.RoleOtherInfo.avatarInfo[2] > T.TimeMgr.getSTimestamp()) {
o = u.RoleOtherInfo.avatarInfo[2] - T.TimeMgr.getSTimestamp();
_.default.show(l.getText(7139).replace(/\[1\]/, l.getText(2103005)) + L.RumorModel.showSecondTime(.001 * o));
} else 7911 == e ? this.buff1btn.active = !1 : 7782 == e && (this.buff2btn.active = !1);
};
o.prototype.onShowHurtUI = function() {
I.PopUpMgr.removePopUp(this.ShowHurtUI);
this.ShowHurtUI = null;
b.default.prefabs.load("home/ShowHurtUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
I.PopUpMgr.addPopUp(o, M.LayerMgr.topLayer, 1, !0);
o.addComponent("ShowHurtUI");
});
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
P.GuideMgr.deleteGuidePage(this.node.name);
};
o.prototype._CTSRoleData = function() {
if (!(u.RoleOtherInfo.getActivityData("sendProperty") > 0)) {
u.RoleOtherInfo.setActivityData("sendProperty", 1);
var e, o = C.UserModel.entity, i = o.id2AttributeDic, s = 6, n = o.getEquipment(1);
n && (s = r.getItem(n.data.itemID, "item").WeaponType);
switch (s) {
case 1:
e = o.swordCo;
break;

case 2:
e = o.bladeCo;
break;

case 3:
e = o.stickCo;
break;

case 4:
e = o.whipCo;
break;

case 5:
e = o.hiddenWpCo;
break;

default:
e = o.fistCo;
}
var a = [ i[1].finalValue, i[2].finalValue, i[3].finalValue, i[4].finalValue, i[5].finalValue, i[6].finalValue, i[7].finalValue, i[8].finalValue, i[9].finalValue, i[10].finalValue, i[12].finalValue, i[21].finalValue, i[22].finalValue, i[33].finalValue, i[49].finalValue, s, e.finalValue, o.attackSkillEquipped, o.getSkillLv(o.attackSkillEquipped), o.neigongSkillID, o.getSkillLv(o.neigongSkillID), o.qingongSkillID, o.getSkillLv(o.qingongSkillID) ];
Promise.resolve().then(function() {
return t("../../../scripts3/net3/HttpConst3");
}).then(function(t) {
k.NetMgr.http.sendRequest(t.HttpConst3.RECORD_ATTRIBUTES, {
attrs: a
}, void 0, !1);
});
}
};
return n([ E ], o);
}(h.UIComponent);
o.PropertyUI = R;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/EquipmentType": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/AchieveModel": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtils": void 0,
"../../../scripts3/net3/HttpConst3": void 0
} ],