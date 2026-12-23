RoleInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f0982zyGq9Jlri5PApz3QaB", "RoleInfoUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
}, a = this && this.__awaiter || function(t, e, o, i) {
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
}, s = this && this.__generator || function(t, e) {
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
}, l = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RoleInfoUI = void 0;
var c = t("../../battlesystem/EquipmentType"), p = t("../../core/ui/mgrs/PopUpMgr"), h = t("../../gameconfigs/CFMgr"), u = t("../../gameconfigs/LangMgr"), f = t("../../utils/MadUtils"), d = t("../../mgrs/BundleMgr"), g = t("../../mgrs/LayerMgr"), m = t("../../models/InventoryModel"), y = t("../../models/PackageModel"), v = t("../../models/RoleOtherInfo"), _ = t("../../models/SkillTable"), S = t("../../models/UserModel"), M = t("../../models/vos/RoleBaseInfo"), I = t("../uicomponents/UIComponent"), E = t("../uicomponents/Alert"), T = t("../../core/events/MessageCenter"), b = t("../../utils/EvName"), C = t("../../models/SwornModel"), A = t("../../gamescenes/maputils/MapUtils"), k = t("../../gameconfigs/AppData"), N = t("../../utils/MadUtilsTS"), R = t("../../models/CrossServiceModel"), D = t("../../models/wSocket/WebSocketFactory"), P = t("../../utils/LayerMask"), O = cc._decorator.ccclass, B = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.titleBg = null;
t.title = null;
t.mount = null;
t.playerPic = null;
t.changeMountBtn = null;
t.bodyTypeBtn = null;
t.desLabel_0 = null;
t.desLabel_1 = null;
t.desLabel_2 = null;
t.playerFace = null;
t.desLabel_4 = null;
t.skill = null;
t.backBtn = null;
t.detailBtn = null;
t.tripleBtn = null;
t.container = null;
t.bg = null;
t.achievementBtn = null;
t.lbTips = null;
t.btnArr = [];
t.titleArr = [];
t.btn_0 = null;
t.btn_1 = null;
t.btn_2 = null;
t.type = null;
t.roleInfo = null;
t.bodyValue = null;
t.faceValue = null;
t.showPower = !1;
t.readAgeValue = 0;
t.bodyType = 0;
t._prefab = null;
t.wifeHalfSp = null;
t.wifeAllSp = null;
t.partnerBtn = null;
t.mountInitPos = null;
t.infoBtn = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("Bg/BackBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.detailBtn = this.getPathByNode("Bg/frame1/CheckBtn");
this.addButtonListen(this.detailBtn, this, this.onCheckDetail);
this.infoBtn = this.getPathByNode("Bg/frame1/checkInfoBtn");
this.addButtonListen(this.infoBtn, this, this.onClickInfoSetting);
this.infoBtn.active = !1;
this.container = this.getPathByNode("Bg/frame1/container");
this.mount = this.getPathByNode("Bg/mount");
this.mountInitPos = this.mount.getPosition();
this.playerPic = this.getPathByNode("Bg/playerPic");
this.changeMountBtn = this.getPathByNode("Bg/changeMountBtn");
this.addButtonListen(this.changeMountBtn, this, this.onChangeMount);
this.bodyTypeBtn = this.getPathByNode("Bg/bodyTypeBtn");
this.addButtonListen(this.bodyTypeBtn, this, this.onBodyType);
this.desLabel_0 = this.getPathByNode("Bg/frame1/container/DesLabel_0");
this.desLabel_1 = this.getPathByNode("Bg/frame1/DesLabel_1");
this.desLabel_2 = this.getPathByNode("Bg/frame1/DesLabel_2");
this.titleBg = this.getPathByNode("Bg/titleBg");
this.title = this.getPathByNode("Bg/titleBg/title");
this.desLabel_4 = this.getPathByNode("Bg/frame1/container/DesLabel_4");
this.skill = this.getPathByNode("Bg/frame1/skill");
this.playerFace = this.getPathByNode("Bg/PlayerFace");
this.tripleBtn = this.getPathByNode("Bg/TripleBtn");
this.lbTips = this.getPathByNode("Bg/TripleBtn/Label");
this.bg = this.getPathByNode("Bg");
this.btn_0 = this.tripleBtn.getChildByName("Btn_0");
this.addButtonListen(this.btn_0, this, this.onBtn0);
this.btnArr.push(this.btn_0);
this.btn_1 = this.tripleBtn.getChildByName("Btn_1");
this.addButtonListen(this.btn_1, this, this.onBtn1);
this.btnArr.push(this.btn_1);
this.btn_2 = this.tripleBtn.getChildByName("Btn_2");
this.addButtonListen(this.btn_2, this, this.onBtn2);
this.btnArr.push(this.btn_2);
for (var t = 0; t < this.btnArr.length; t++) {
var o = this.btnArr[t].getChildByName("Label").getComponent(cc.Label);
this.titleArr.push(o);
}
this._prefab = d.default.prefabs.get("comUI/RoleInfoUI");
this._prefab.addRef();
this.wifeHalfSp = this.getPathByNode("Bg/partnerPic");
this.wifeAllSp = this.getPathByNode("Bg/PartnerFace");
this.partnerBtn = this.getPathByNode("Bg/PartnerBtn");
this.addButtonListen(this.partnerBtn, this, this.onPartnerBtn);
};
o.prototype.addEventListeners = function() {
T.MessageCenter.on(b.EvName.SET_ROLEINFO_MOUNT, this.onSetMount, this);
T.MessageCenter.on(b.EvName.SET_ROLEINFO_BODYTYPE, this.onSetBodyType, this);
T.MessageCenter.on(b.EvName.SET_ROLE_INFO_MOUNT_SYNC, this.setMountSync, this);
};
o.prototype.removeEventListeners = function() {
T.MessageCenter.off(b.EvName.SET_ROLEINFO_MOUNT, this.onSetMount, this);
T.MessageCenter.off(b.EvName.SET_ROLEINFO_BODYTYPE, this.onSetBodyType, this);
T.MessageCenter.off(b.EvName.SET_ROLE_INFO_MOUNT_SYNC, this.setMountSync, this);
};
o.prototype.setMountSync = function() {
this.setMount();
};
o.prototype.onSetMount = function() {
this.setMount();
};
o.prototype.onSetBodyType = function(t, e) {
this.bodyType = e.type;
this.setBodyType();
this.showWifeState();
};
o.prototype.setData = function(t, e) {
void 0 === e && (e = []);
this.roleInfo = t;
v.RoleOtherInfo.showMountObj = this.roleInfo.mountsObj;
v.RoleOtherInfo.isSyncMount = 1 == this.roleInfo.sycnType;
this.bodyType = this.roleInfo.bodyType;
this.SetBaseInfo(this.roleInfo);
this.roleInfo.bValue = this.bodyValue;
this.roleInfo.fValue = this.faceValue;
this.roleInfo.readAgeNum = this.readAgeValue;
this.setBodyType();
this.setBtnsTitle(e);
this.showPartnerNode();
};
o.prototype.setMount = function() {
var t = v.RoleOtherInfo.showMountObj;
if (t && t.hasOwnProperty("e") && t.e > 0) {
var e = h.getItem(t.e, "mount");
this.mount.active = !0;
var o, i = "newActionRes/mount_" + t.e, n = e.qi_stand_F.split(",");
o = n.length > 1 && this.roleInfo.ohterInfo.sex ? n[1] : n[0];
var r = .4 * e.pagescale[0] / 100;
this.mount.y = 176 + e.pagescale[1];
var a = this.mountInitPos.clone();
(e.pagescale[2] > 0 || e.pagescale[2] < 0) && (a.x += e.pagescale[2]);
this.mount.setPosition(a);
this.setSkeletonData(this.mount, i, o, r, 0, null, !0, !0, d.default.colorAvatars);
} else this.mount.active = !1;
};
o.prototype.setBodyType = function() {
var e = this;
this.playerPic.active = 0 == this.bodyType;
this.playerFace.active = 1 == this.bodyType;
this.playerPic.removeAllChildren();
this.playerPic.addChild(N.MadUtilsTS.getUIAvatarNoTitle(this.roleInfo, !0));
this.playerFace.removeAllChildren();
var o = this;
d.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(i, n) {
Promise.resolve().then(function() {
return t("../../../scripts2/ui/homeSystem/RoleDressUI");
}).then(function(t) {
if (cc.isValid(e.node, !0)) {
var i = t.RoleDressUI, r = cc.instantiate(n);
r.addComponent(i).setDressData(o.roleInfo, 1, 0);
o.playerFace.addChild(r);
}
});
});
var i = 0 == this.bodyType ? "B_all" : "B_half";
this.setSpriteFrame(this.bodyTypeBtn, "ui/roleinfo/" + i, this.bodyTypeBtn.active);
};
o.prototype.setTitle = function() {
var t = Math.pow(10, this.roleInfo.equipTitle.toString().length + 1), e = this.roleInfo.equipTitle + t, o = A.MapUtils.getSchoolTitleData(e, this.roleInfo.ohterInfo.school);
if (o.title && o.title.length > 0) if (3 == o.type) {
var i = "tw" == k.lang ? "_tw" : "en" == k.lang ? "_en" : "";
this.setSpriteFrame(this.titleBg, "ui/playerTitle/" + o.path + i, !0);
this.title.active = !1;
} else {
this.title.active = !0;
this.title.getComponent(cc.Label).string = "[" + o.title + "]";
o.color.length ? this.title.color = cc.color(o.color[0], o.color[1], o.color[2], 255) : this.title.color = cc.color(0, 0, 0, 255);
} else this.title.active = !1;
};
o.prototype.SetBaseInfo = function(t) {
var e;
e = D.WebSocketFactory.isCrossChat() ? t.ohterInfo.id == R.CrossServiceModel.oldUID : t.ohterInfo.id == M.RoleBaseInfo.roleID;
this.changeMountBtn.active = e;
this.bodyTypeBtn.active = this.changeMountBtn.active;
this.infoBtn.active = e && t.hasOwnProperty("isSetMasterShow");
this.setMount();
this.setTitle();
var o = f.calAge(t.ohterInfo.age, t.ohterInfo.totalGameTime), i = "", n = "", r = parseInt(t.ohterInfo.youngTimes), a = "";
this.showPower && parseInt(t.ohterInfo.power) < 10 && (a = "[" + u.getText(3839 + parseInt(t.ohterInfo.power)) + "]");
var s = v.RoleOtherInfo.changeInputWordStr(t.ohterInfo.name), l = t.seniorSchool > 0 ? "|" + u.getSchool(t.seniorSchool) : "", p = this.getRealAgeNum(t, o, r);
this.readAgeValue = p;
if (r > 0 || this.checkRealAgeState(t, o, r)) {
var d = this.getCurRealAgeDes(p);
n = u.getText(6001311).replace(/\[37\]/g, u.getSchool(t.ohterInfo.school) + l).replace(/\[38\]/g, s + a);
i = u.getText(6001312).replace(/\[39\]/g, s).replace(/\[53\]/g, u.getText(d)).replace(/\[54\]/g, p.toString()).replace(/\[41\]/g, v.RoleOtherInfo.getSexNameStrFunc(t.ohterInfo.sex)) + "\n";
} else if (cc.sys.platform == cc.sys.BYTEDANCE_GAME && o < 18) {
n = u.getText(6001311).replace(/\[37\]/g, u.getSchool(t.ohterInfo.school) + l).replace(/\[38\]/g, "" + s + a);
i = u.getText(6001314).replace(/\[39\]/g, s).replace(/\[40\]岁的/g, "").replace(/\[41\]/g, v.RoleOtherInfo.getSexNameStrFunc(t.ohterInfo.sex)) + "\n";
} else {
n = u.getText(6001311).replace(/\[37\]/g, u.getSchool(t.ohterInfo.school) + l).replace(/\[38\]/g, "" + s + a);
i = u.getText(6001314).replace(/\[39\]/g, s).replace(/\[40\]/g, p.toString()).replace(/\[41\]/g, v.RoleOtherInfo.getSexNameStrFunc(t.ohterInfo.sex)) + "\n";
}
this.desLabel_4.getComponent(cc.Label).string = n;
i += u.getText(481).replace(/\[39\]/, s) + "\n";
var g = f.calAppearance(t.ohterInfo.baseGengu, t.ohterInfo.numDeaths, t.ohterInfo.appearBase), I = f.calBody(t.ohterInfo.numStuffed);
this.bodyValue = I;
this.faceValue = g;
var E = v.RoleOtherInfo.getFaceDesFunc(g, t.ohterInfo.sex, p);
i = i.replace(/\[42\]/, u.getText(E));
E = v.RoleOtherInfo.getBodyDesFunc(I, t.ohterInfo.sex);
i = i.replace(/\[43\]/, u.getText(E));
E = v.RoleOtherInfo.getBasefaceDesFunc(g + I, t.ohterInfo.sex, p);
i = i.replace(/\[44\]/, u.getText(E));
var T = t.ohterInfo.artLevel;
t.ohterInfo.id == M.RoleBaseInfo.roleID && (T = _.SkillTable.getMyRoleArtLv());
T <= 0 && (T = 1);
var b = h.getSkillLvData(T), C = _.SkillTable.getSkillLevel(S.UserModel.entity.attackSkillEquipped), A = h.getConstByID("1") + h.getConstByID("47") * Math.pow(C, h.getConstByID("48")), k = (t.ohterInfo.exp - S.UserModel.entity.exp) / A;
k > 50 && (k = 50);
k < -50 && (k = -50);
for (var N = 61083, P = h.getTable("experience"), O = 1; P[O]; ++O) {
var B = P[O];
if (k <= B.TopLimit) {
N = B.Description;
break;
}
}
i += u.getText(482).replace(/\[45\]/, u.getText(b.SkillEvaluate)).replace(/\[1\]/, u.getText(N));
var w = 0;
t.hasOwnProperty("equipments") && t.equipments && (w = t.equipments.hasOwnProperty(c.WEAPON) ? t.equipments[c.WEAPON] : 0);
var L = 0;
w && (L = m.InventoryModel.parseEq(w, t.equips[w]).itemID);
var U = f.getChushouDes(L);
if (t.hasOwnProperty("cycleObj") && t.cycleObj.length) {
var x = u.getText(393).replace(/\[48\]/, t.cycleObj[1]);
x = x.replace(/\[49\]/, t.cycleObj[0]);
i = i.replace(/\[46\]/, U) + "\n【" + x + "】\n";
} else i = i.replace(/\[46\]/, U) + "\n";
t.ohterInfo.hasOwnProperty("masterName") && !t.isSetMasterShow && (i += u.getText(8832).replace(/\[1\]/, t.ohterInfo.masterName));
this.desLabel_0.getComponent(cc.Label).string = i;
var F = "", H = "", j = "";
if (t.hasOwnProperty("WeapToSkill") && t.WeapToSkill) {
for (var G in t.WeapToSkill) {
if (t.hasOwnProperty("equipments") && t.equipments) for (var q in t.equipments) if (null != t.equipments[q] && 0 != t.equipments[q]) {
var V = m.InventoryModel.parseEq(t.equipments[q], t.equips[t.equipments[q]]).itemID;
if ((X = h.getItem(V, "item")) && parseInt(G) == this.changeToSkill(X.WeaponType)) {
var W = h.getItem(t.WeapToSkill[G], "skill");
F = u.getText(W.Name);
break;
}
}
if (3 == parseInt(G)) {
W = h.getItem(t.WeapToSkill[G], "skill");
H = u.getText(W.Name);
} else if (2 == parseInt(G)) {
var K = h.getItem(t.WeapToSkill[G], "skill");
j = u.getText(K.Name);
}
}
if ("" == F && t.WeapToSkill.hasOwnProperty(4)) {
W = h.getItem(t.WeapToSkill[4], "skill");
F = u.getText(W.Name);
}
}
this.skill.getComponent(cc.Label).string = F + "      " + H + "      " + j;
var Y = "<color=#000000>", Q = "";
if (t.hasOwnProperty("equipments") && t.equipments) for (var J in t.equipments) {
var z = t.equipments[J];
if (z) {
var X, Z = m.InventoryModel.parseEq(z, t.equips[z]);
(X = h.getItem(Z.itemID, "item")) && (Q += y.PackageModel.showEquipName(Z, t.ohterInfo.inherit) + "  ");
}
}
"" == Q && (Q = u.getText("363"));
Y += Q;
this.desLabel_1.getComponent(cc.RichText).string = Y + "</color>";
var $ = "";
if (t.hasOwnProperty("declaration")) {
var tt = h.filterWords(t.declaration);
$ += tt = v.RoleOtherInfo.changeInputWordStr(tt);
}
this.desLabel_2.getComponent(cc.Label).string = $;
var et = this.getPathByNode("Bg/rogueRank");
if (t.reputationLevelId > 0) {
var ot = h.getItem(t.reputationLevelId, "rogue_reputation");
this.setSpriteFrame(et, "ui/rogue/" + ot.icon);
this.addButtonListen(et, this, this.onClickRank, t.reputationLevelId);
} else et.active = !1;
t.hasOwnProperty("achieveData") && this.checkAchievement(t.achieveData.achieveRateId);
};
o.prototype.checkAchievement = function(t) {
var e = this.getPathByNode("Bg/achiBg/achiBtn");
if (e && t > 0) {
var o = h.getItem(t, "achieve_rate");
this.setSpriteFrameName(e, "ui/achievements/achievements" + ("en" == k.lang ? "_en" : ""), o.pic);
this.addButtonListen(e, this, this.onClickAchi, t);
}
};
o.prototype.onClickAchi = function(t) {
var e = t.node.tag1;
d.default.prefabs.load("network/achievement/checkRate", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), n = i.addComponent("AchieveCheckRate");
p.PopUpMgr.addPopUp(i, g.LayerMgr.topLayer, void 0, !0);
n.setData(e);
});
};
o.prototype.changeToSkill = function(t) {
var e = 0;
1 == t ? e = 7 : 2 == t ? e = 5 : 3 == t ? e = 6 : 4 == t ? e = 8 : 5 == t && (e = 9);
return e;
};
o.prototype.getCurBuyAgeDes = function(t, e) {
var o = parseInt(t) - e, i = 1176;
o <= 25 ? i = 1179 : o > 25 && o <= 30 ? i = 1178 : o > 30 && o <= 40 ? i = 1177 : o > 40 && (i = 1176);
return i;
};
o.prototype.getCurRealAgeDes = function(t) {
var e = 1176;
t <= 25 ? e = 1179 : t > 25 && t <= 30 ? e = 1178 : t > 30 && t <= 40 ? e = 1177 : t > 40 && (e = 1176);
return e;
};
o.prototype.onCheckDetail = function() {
var t = this;
d.default.prefabs.load("network/CheckRoleEquipUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("CheckRoleEquipUI").setData(t.roleInfo);
p.PopUpMgr.addPopUp(i, g.LayerMgr.topLayer, 1, !0);
});
};
o.prototype.setBtnsTitle = function(t) {
for (var e = this.detailBtn.getParent().width, o = 0; o < t.length; o++) {
this.btnArr[o].active = !0;
this.titleArr[o].string = u.getText(t[o]);
var i = (o + 1) * e / (t.length + 1) - e / 2;
this.btnArr[o].setPosition(cc.v3(i, this.btnArr[o].getPosition().y));
}
};
o.prototype.onBtn0 = function() {};
o.prototype.onBtn1 = function() {};
o.prototype.onBtn2 = function() {};
o.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
o.prototype.onChangeMount = function() {
var t = [], e = v.RoleOtherInfo.showMountObj;
for (var o in e) if ("e" != o && parseInt(o) > 0) {
var i = h.getItem(o, "mount");
t.push(o);
if (0 != i.replace) for (var n = 0; n < t.length; n++) t[n] == i.replace && t.splice(n, 1);
}
var r = new Promise(function(t) {
d.default.prefabs.load("home/stable", cc.Prefab, function(e, o) {
t(o);
});
}), a = new Promise(function(t) {
d.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ r, a ]).then(function(e) {
var o = l(e, 2), i = (o[0], o[1]), n = cc.instantiate(i);
p.PopUpMgr.addPopUp(n, g.LayerMgr.popUpLayer1);
n.addComponent("DriverShopBg").setData(t, 2);
});
};
o.prototype.onBodyType = function() {
var t = 0 == this.bodyType ? 1 : 0;
R.CrossServiceModel.needLocalUrlAndPort(function() {
C.SwornModel.setPlayerCardType(t);
});
};
o.prototype.onClickRank = function(t) {
var e = t.node.tag1, o = h.getItem(e, "rogue_reputation");
E.default.show(u.getText(6003770).replace(/\[1\]/, u.getText(o.name)));
};
o.prototype.getRealAgeNum = function(t, e, o) {
var i = e - o, n = t.equipments, r = t.equips, a = 0;
if (t.skillMap.hasOwnProperty(1124)) {
a = t.skillMap[1124][0];
for (var s in n) if (n[s]) {
var l = n[s];
r.hasOwnProperty(l) && 2 == r[l][0] && r[l][2].hasOwnProperty(19) && 1124 == r[l][2][19][0] && (a += r[l][2][19][1]);
}
if (a > 0) {
var c = h.getItem(a, "level_sever");
c && c.hanyugong && (i = Math.min(parseInt(c.hanyugong), i));
}
}
return i;
};
o.prototype.checkRealAgeState = function(t, e, o) {
var i = e - o, n = t.equipments, r = t.equips, a = 0;
if (t.skillMap.hasOwnProperty(1124)) {
a = t.skillMap[1124][0];
for (var s in n) if (n[s]) {
var l = n[s];
r.hasOwnProperty(l) && 2 == r[l][0] && r[l][2].hasOwnProperty(19) && 1124 == r[l][2][19][0] && (a += r[l][2][19][1]);
}
if (a > 0) {
var c = h.getItem(a, "level_sever");
if (c && c.hanyugong && parseInt(c.hanyugong) < i) return !0;
}
}
return !1;
};
o.prototype.onPartnerBtn = function() {
cc.log("onPartnerBtn");
this.roleInfo.fps = 1 == this.roleInfo.fps ? 0 : 1;
var e = 1 == this.roleInfo.fps;
0 == this.bodyType ? this.wifeAllSp.active = e : this.wifeHalfSp.active = e;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PartnerNewModel");
}).then(function(t) {
t.PartnerNewModel.reqChangeState();
});
};
o.prototype.showPartnerNode = function() {
return a(this, void 0, void 0, function() {
var t, e, o, i, n, r, a;
return s(this, function(s) {
switch (s.label) {
case 0:
t = this;
!1;
if (!this.roleInfo.hasOwnProperty("friendPartners")) return [ 2 ];
if (0 == (o = this.roleInfo.friendPartners).length) {
this.partnerBtn.active = !1;
return [ 2 ];
}
e = D.WebSocketFactory.isCrossChat() ? this.roleInfo.ohterInfo.id == R.CrossServiceModel.oldUID : this.roleInfo.ohterInfo.id == M.RoleBaseInfo.roleID;
this.partnerBtn.active = e;
i = o[0];
n = 0;
r = h.getItem(i, "Friend");
this.roleInfo.hasOwnProperty("eid") && (n = this.roleInfo.eid);
d.default.prefabs.load("home/WifeRoleUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
N.MadUtilsTS.changeLayerFor(i, P.LayerMask.default);
i.addComponent("WifeRoleUI").setFashionData(n, r.content);
t.wifeHalfSp.addChild(i);
t.showWifeState();
});
return [ 4, S.UserModel.getPartnerBaseNode(i) ];

case 1:
a = s.sent();
this.wifeAllSp.addChild(a);
this.showWifeState();
return [ 2 ];
}
});
});
};
o.prototype.onClickInfoSetting = function() {
var t = this;
d.default.prefabs.load("comUI/RoleInfoUISetting", cc.Prefab, function(e, o) {
if (e) cc.error(e); else {
var i = cc.instantiate(o), n = i.addComponent("RoleInfoUISetting");
p.PopUpMgr.addPopUp(i, g.LayerMgr.topLayer, void 0, !0);
n.setData(t.roleInfo.isSetMasterShow, t);
}
});
};
o.prototype.refreshInfo = function(t) {
this.roleInfo.isSetMasterShow = t;
this.SetBaseInfo(this.roleInfo);
};
o.prototype.showWifeState = function() {
this.wifeAllSp.active = 0 == this.bodyType;
this.wifeHalfSp.active = 1 == this.bodyType;
var t = 1 == this.roleInfo.fps;
0 == this.bodyType ? this.wifeAllSp.active = t : this.wifeHalfSp.active = t;
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this._prefab && this._prefab.decRef();
};
return r([ O ], o);
}(I.UIComponent);
o.RoleInfoUI = B;
cc._RF.pop();
}, {
"../../../scripts2/ui/homeSystem/RoleDressUI": void 0,
"../../../scripts3/model3/PartnerNewModel": void 0,
"../../battlesystem/EquipmentType": "EquipmentType",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gamescenes/maputils/MapUtils": "MapUtils",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/CrossServiceModel": "CrossServiceModel",
"../../models/InventoryModel": "InventoryModel",
"../../models/PackageModel": "PackageModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SkillTable": "SkillTable",
"../../models/SwornModel": "SwornModel",
"../../models/UserModel": "UserModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../models/wSocket/WebSocketFactory": "WebSocketFactory",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtils": "MadUtils",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../uicomponents/Alert": "Alert",
"../uicomponents/UIComponent": "UIComponent"
} ],