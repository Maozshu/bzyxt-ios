RoleDressUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3e8b3PA02FJiq9J+w7PoJKj", "RoleDressUI");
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
o.RoleDressUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/utils/MadUtils"), c = t("../../../scripts/models/InhertEquipModel"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/MakeUpModel"), h = t("../../../scripts/models/UserModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/models/ColorVerModel"), m = t("../../../scripts/mgrs/TimeMgr"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.roleInfo = null;
e.imageArray = [];
e.makeUpImgAy = [];
e.roleType = 0;
e.roleSex = 0;
e.roleFaceValue = 0;
e.roleBodyValue = 0;
e.roleHeadValue = -1;
e.roleCoatId = -1;
e.roleEquipId = -1;
e.weaponskinId = -1;
e.roleAge = 0;
e.roleFashion = -1;
e.roleWig = -1;
e.expressId = 0;
e.schoolId = 0;
e.makeInfo = {};
e.hairStr = "";
e.sexState = 0;
e.curFaceValue = null;
e.headOne = null;
e.headTwo = null;
e.headImage = null;
e.experssImage = null;
e.fashionCoatImg = null;
e.weapImage = null;
e.makeUpOneImg = null;
e.makeUpTwoImg = null;
e.makeUpThreeImg = null;
e.makeUpFourImg = null;
e.colorValue = !1;
e.weapSkinId = 0;
e.ypState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.imageArray = [];
this.makeUpImgAy = [];
this.roleFaceValue = 0;
this.roleBodyValue = 0;
this.roleHeadValue = -1;
this.roleCoatId = -1;
this.roleEquipId = -1;
this.roleAge = 0;
this.roleFashion = -1;
this.roleWig = -1;
this.schoolId = 0;
this.makeInfo = {};
this.hairStr = "";
this.sexState = 0;
this.headOne = this.getPathByNode("headOne");
this.headTwo = this.getPathByNode("headTwo");
this.headImage = this.getPathByNode("headImage");
this.experssImage = this.getPathByNode("experssImage");
this.fashionCoatImg = this.getPathByNode("fashionCoatImg");
this.weapImage = this.getPathByNode("weapImage");
this.makeUpOneImg = this.getPathByNode("makeUpOneImg");
this.makeUpTwoImg = this.getPathByNode("makeUpTwoImg");
this.makeUpThreeImg = this.getPathByNode("makeUpThreeImg");
this.makeUpFourImg = this.getPathByNode("makeUpFourImg");
this.getRoleBaseValue();
this.showRoleDressUI(this.roleSex, this.roleBodyValue);
this.setRoleCoat();
this.showModelUI();
};
e.prototype.start = function() {};
e.prototype.setDressData = function(t, e, o, i) {
void 0 === i && (i = 0);
this.roleType = e;
this.roleInfo = t;
this.expressId = parseInt(o);
t && t.hasOwnProperty("colorvalue") ? this.colorValue = !0 : this.colorValue = !1;
this.weapSkinId = i;
};
e.prototype.showModelUI = function() {
var t = "toushi/" + this.hairStr + "_hair";
this.setFashionSpriteFrameName(this.headOne, t, this.imageArray[0]);
this.setFashionSpriteFrameName(this.headTwo, t, this.imageArray[4]);
this.setFashionSpriteFrame(this.fashionCoatImg, "yifu/" + this.imageArray[3]);
this.setFashionSpriteFrame(this.weapImage, "wuqi/" + this.imageArray[5]);
this.setMakeUpSpriteFrame(this.makeUpOneImg, 0, "makeup1/");
this.setMakeUpSpriteFrame(this.makeUpTwoImg, 1, "makeup2/");
this.setMakeUpSpriteFrame(this.makeUpThreeImg, 2, "makeup3/");
this.setMakeUpSpriteFrame(this.makeUpFourImg, 3, "makeup4/");
if (this.makeInfo.hasOwnProperty(5) && this.makeInfo[5] > 0) {
this.setFaceState(!1);
this.setFashionSpriteFrame(this.headImage, "tou/yp" + this.makeInfo[5].toString() + "/" + this.imageArray[1]);
this.setFashionSpriteFrameName(this.experssImage, "lian/expression", "14006_0_0");
this.ypState = !0;
} else {
this.setFaceState(!0);
this.setFashionSpriteFrame(this.headImage, "tou/" + this.imageArray[1]);
this.setFashionSpriteFrameName(this.experssImage, "lian/expression", this.imageArray[2]);
this.ypState = !1;
}
};
e.prototype.setFashionSpriteFrameName = function(t, e, o) {
var i = cc.assetManager.getBundle("fashion");
if (t) {
var s = this;
this.setSpriteFrameName(t, e, o, function() {
t.active = !0;
s.checkModelUI();
s.setGraySpriteFrameFunc(t);
}, i);
}
};
e.prototype.setFashionSpriteFrame = function(t, e) {
var o = cc.assetManager.getBundle("fashion");
if (t) {
var i = this;
this.setSpriteFrame(t, e, !0, function() {
t.active = !0;
i.checkModelUI();
i.setGraySpriteFrameFunc(t);
}, o);
}
};
e.prototype.setMakeUpSpriteFrame = function(t, e, o) {
var i = cc.assetManager.getBundle("fashion");
if (this.makeUpImgAy[e].length) {
var s = o + this.makeUpImgAy[e], n = this;
if (t) {
this.setSpriteFrame(t, s, !(this.expressId > 1), function() {
n.ypState && (t.active = !1);
}, i);
this.setGraySpriteFrameFunc(t);
}
}
};
e.prototype.checkModelUI = function() {
this.headOne.active && this.headTwo.active && this.headImage.active && this.experssImage.active && this.fashionCoatImg.active && this.weapImage.active && (this.node.active = !0);
};
e.prototype.setRoleCoat = function() {
var t = this.roleSex;
if (this.roleWig > 0) {
if ((i = r.getItem(this.roleWig, "item")) && i.equip > 0) {
var e = 1 == t ? i.equip : i.equip1, o = "1_0_" + e + "_" + t;
this.imageArray.splice(0, 1, o);
this.hairStr = e + "_" + t;
}
} else if (this.roleHeadValue > 0) {
var i, s = this.roleHeadValue;
if ((i = r.getItem(s, "item")) && i.equip > 0) if (8 == this.schoolId) {
var n = "1_8_" + i.equip1;
this.imageArray.splice(0, 1, n);
this.hairStr = i.equip1 + "_8";
} else {
var a = 1 == t ? i.equip : i.equip1;
o = "1_0_" + a + "_" + t;
this.imageArray.splice(0, 1, o);
this.hairStr = a + "_" + t;
}
}
var c = r.getTable("body")[this.roleBodyValue], l = "2_" + c.body + "_" + c.head + "_" + this.sexState;
this.imageArray.splice(1, 1, l);
if (0 == this.expressId) {
var p = r.getTable("face")[this.roleFaceValue], h = this.getRoleFaceImageStr(p.face);
this.imageArray.splice(2, 1, h);
} else if (this.expressId > 1) {
var d = "3_0_b" + this.expressId + "_" + t;
this.imageArray.splice(2, 1, d);
} else {
var u = r.getTable("face")[this.roleFaceValue], g = this.getRoleFaceImageStr(u.face);
this.imageArray.splice(2, 1, g);
}
if (this.roleFashion > 0) {
c = r.getTable("body")[this.roleBodyValue];
var f = r.getItem(this.roleFashion, "item");
if (f && f.equip > 0) {
var m = "4_" + c.body + "_" + f.equip + "_" + t;
this.imageArray.splice(3, 1, m);
}
} else if (this.roleCoatId > 0) {
c = r.getTable("body")[this.roleBodyValue];
var v = this.roleCoatId, y = r.getItem(v, "item");
if (y && y.equip > 0) {
m = "4_" + c.body + "_" + y.equip + "_" + t;
this.imageArray.splice(3, 1, m);
}
}
if (this.roleWig > 0) {
if ((b = r.getItem(this.roleWig, "item")) && b.equip > 0) {
var I = "5_0_" + (_ = 1 == t ? b.equip : b.equip1) + "_" + t;
this.imageArray.splice(4, 1, I);
}
} else if (this.roleHeadValue > 0) {
var b, C = this.roleHeadValue;
if ((b = r.getItem(C, "item")) && b.equip > 0) {
var _ = 1 == t ? b.equip : b.equip1;
if (8 == this.schoolId) {
var M = "5_8_" + _;
this.imageArray.splice(4, 1, M);
} else {
I = "5_0_" + _ + "_" + t;
this.imageArray.splice(4, 1, I);
}
}
}
if (this.roleEquipId > 0) {
var B = this.roleEquipId, N = r.getItem(B, "item");
if (N && N.equip > 0) {
var S = "6_0_" + N.equip + "_" + t;
this.imageArray.splice(5, 1, S);
}
}
if (this.weaponskinId) {
var T = r.getItem(this.weaponskinId, "weaponskin");
if (T) {
S = "6_0_" + T.equip + "_" + t;
this.imageArray.splice(5, 1, S);
}
}
for (var L = r.getTable("face")[this.roleFaceValue], P = 1; P < 5; P++) {
var U = P + "_" + L.face + "_" + this.makeInfo[P] + "_" + t;
1 == P && (U = P + "_0_" + this.makeInfo[P] + "_" + t);
this.makeUpImgAy.push(parseInt(this.makeInfo[P]) > 0 ? U : "");
}
};
e.prototype.showRoleDressUI = function(t, e) {
this.imageArray = [];
var o = r.getItem(this.schoolId + 1, "schooluniform"), i = 1 == t ? o.uniform1 : o.uniform0;
this.imageArray.push("1_0_" + i + "_" + t);
this.hairStr = i + "_" + t;
this.imageArray.push("2_2_2_" + t);
this.imageArray.push("3_0_f3_" + this.sexState);
var s = r.getTable("body")[e];
this.imageArray.push("4_" + s.body + "_" + o.uniform2 + "_" + t);
this.imageArray.push("5_0_" + i + "_" + t);
this.imageArray.push("6_0_1000_" + t);
};
e.prototype.getRoleBaseValue = function() {
if (this.roleType > 0) {
var t = m.TimeMgr.getSTimestamp();
this.roleAge = a.calAge(this.roleInfo.ohterInfo.age, this.roleInfo.ohterInfo.totalGameTime) - parseInt(this.roleInfo.ohterInfo.youngTimes);
this.schoolId = this.roleInfo.ohterInfo.school;
this.roleSex = parseInt(this.roleInfo.ohterInfo.sex) > 1 ? 0 : this.roleInfo.ohterInfo.sex;
this.roleBodyValue = this.roleInfo.bValue;
this.roleFaceValue = this.roleInfo.fValue;
this.roleInfo.hasOwnProperty("readAgeNum") && this.roleInfo.readAgeNum > 0 && (this.roleAge = this.roleInfo.readAgeNum);
if (this.roleInfo.hasOwnProperty("avatarInfo") && this.roleInfo.avatarInfo.length > 0 && t <= this.roleInfo.avatarInfo[2]) {
this.roleBodyValue = this.roleInfo.avatarInfo[1];
this.roleFaceValue = this.roleInfo.avatarInfo[0];
}
var e = this.roleInfo.equipments, o = this.roleInfo.equips;
this.sexState = this.roleInfo.ohterInfo.sex;
if (e.hasOwnProperty(3) && e[3]) {
var i = e[3];
this.roleHeadValue = l.InventoryModel.parseEq(i, o[i]).itemID;
this.roleInfo.ohterInfo.inherit && this.roleInfo.ohterInfo.inherit.hasOwnProperty(i) && (this.roleHeadValue = this.roleInfo.ohterInfo.inherit[i]);
}
if (e.hasOwnProperty(2) && e[2]) {
var s = e[2];
this.roleCoatId = l.InventoryModel.parseEq(s, o[s]).itemID;
this.roleInfo.ohterInfo.inherit && this.roleInfo.ohterInfo.inherit.hasOwnProperty(s) && (this.roleCoatId = this.roleInfo.ohterInfo.inherit[s]);
}
if (e.hasOwnProperty(1) && e[1]) {
var n = e[1], r = l.InventoryModel.parseEq(n, o[n]);
this.roleEquipId = r.itemID;
this.roleInfo.ohterInfo.inherit && this.roleInfo.ohterInfo.inherit.hasOwnProperty(n) && (this.roleEquipId = this.roleInfo.ohterInfo.inherit[n]);
r.hasOwnProperty("weaponSkinId") && r.weaponSkinId > 0 && (this.weaponskinId = r.weaponSkinId);
}
if (e.hasOwnProperty(8) && e[8]) {
var g = e[8];
this.roleWig = l.InventoryModel.parseEq(g, o[g]).itemID;
}
if (e.hasOwnProperty(9) && e[9]) {
var f = e[9];
this.roleFashion = l.InventoryModel.parseEq(f, o[f]).itemID;
}
this.roleInfo.ohterInfo.hasOwnProperty("titivateObj") ? this.makeInfo = this.roleInfo.ohterInfo.titivateObj : this.makeInfo = {};
} else if (this.roleType < 0) {
this.roleAge = 13;
this.schoolId = 0;
this.roleSex = d.RoleBaseInfo.sexId;
this.roleBodyValue = this.roleInfo.bValue;
this.roleFaceValue = this.roleInfo.fValue;
this.sexState = d.RoleBaseInfo.sexState;
this.makeInfo = {};
} else {
this.roleAge = u.RoleOtherInfo.getRealAgeNum();
this.schoolId = h.UserModel.entity.school;
this.roleSex = d.RoleBaseInfo.sexId;
this.roleBodyValue = u.RoleOtherInfo.getRealBodyNum();
this.roleFaceValue = u.RoleOtherInfo.getRealFaceNum();
this.sexState = d.RoleBaseInfo.sexState;
if (h.UserModel.entity.getEquipment(3)) {
var v = h.UserModel.entity.getEquipment(3).id;
this.roleHeadValue = l.InventoryModel.getEquipmentInfo(v).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(v) && (this.roleHeadValue = c.InhertEquipModel.allInhertEquips[v]);
}
if (h.UserModel.entity.getEquipment(2)) {
var y = h.UserModel.entity.getEquipment(2).id;
this.roleCoatId = l.InventoryModel.getEquipmentInfo(y).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(y) && (this.roleCoatId = c.InhertEquipModel.allInhertEquips[y]);
}
if (h.UserModel.entity.getEquipment(1)) {
var I = h.UserModel.entity.getEquipment(1).id, b = l.InventoryModel.getEquipmentInfo(I);
this.roleEquipId = b.itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(I) && (this.roleEquipId = c.InhertEquipModel.allInhertEquips[I]);
b.hasOwnProperty("weaponSkinId") && b.weaponSkinId > 0 && (this.weaponskinId = b.weaponSkinId);
}
if (h.UserModel.entity.getEquipment(8)) {
var C = h.UserModel.entity.getEquipment(8).id;
this.roleWig = l.InventoryModel.getEquipmentInfo(C).itemID;
}
if (h.UserModel.entity.getEquipment(9)) {
var _ = h.UserModel.entity.getEquipment(9).id;
this.roleFashion = l.InventoryModel.getEquipmentInfo(_).itemID;
}
this.weapSkinId > 0 && (this.weaponskinId = this.weapSkinId);
this.makeInfo = p.MakeUpModel.getRoleMakeInfo();
}
};
e.prototype.changeRoleExpress = function(t) {
var e = this, o = this.roleSex, i = "";
if (!this.ypState) {
if (parseInt(t) > 1) {
i = "3_0_b" + t + "_" + o;
this.setFaceState(!1);
} else {
var s = r.getTable("face")[this.roleFaceValue];
i = this.getRoleFaceImageStr(s.face);
this.setFaceState(!0);
}
if (this.experssImage) {
var n = cc.assetManager.getBundle("fashion");
this.setSpriteFrameName(this.experssImage, "lian/expression", i, function() {
e.experssImage.active = !0;
e.setGraySpriteFrameFunc(e.experssImage);
}, n);
}
}
};
e.prototype.changeRoleCoat = function(t, e) {
var o = this;
if (9 == t) {
var i = 0, s = r.getTable("body")[this.roleBodyValue], n = "";
if (0 == e) {
var a = h.UserModel.entity.getEquipment(2);
if (a) {
var p = a.id;
i = l.InventoryModel.getEquipmentInfo(p).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(p) && (i = c.InhertEquipModel.allInhertEquips[p]);
} else i = 0;
} else i = e;
var u = r.getItem(i, "item");
if (u && u.equip > 0) n = "4_" + s.body + "_" + u.equip + "_" + d.RoleBaseInfo.sexId; else {
var g = r.getItem(this.schoolId + 1, "schooluniform");
n = "4_" + s.body + "_" + g.uniform2 + "_" + d.RoleBaseInfo.sexId;
}
var f = "yifu/" + n;
this.fashionCoatImg && this.setSpriteFrame(this.fashionCoatImg, f, !0, null, cc.assetManager.getBundle("fashion"));
} else if (8 == t) {
var m = 0;
if (0 == e) {
var v = h.UserModel.entity.getEquipment(3);
if (v) {
var y = v.id;
m = l.InventoryModel.getEquipmentInfo(y).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(y) && (m = c.InhertEquipModel.allInhertEquips[y]);
} else m = 0;
} else m = e;
var I = r.getItem(m, "item"), b = d.RoleBaseInfo.sexId, C = "", _ = "";
if (I && I.equip > 0) {
var M = 1 == b ? I.equip : I.equip1;
if (8 == this.schoolId && 0 == e) {
C = "1_8_" + M;
_ = M + "_8";
} else {
C = "1_0_" + M + "_" + b;
_ = M + "_" + b;
}
} else {
var B = r.getItem(this.schoolId + 1, "schooluniform"), N = 1 == b ? B.uniform1 : B.uniform0;
C = "1_0_" + N + "_" + b;
_ = N + "_" + b;
}
var S = r.getItem(m, "item"), T = "";
if (S && S.equip > 0) {
var L = 1 == b ? S.equip : S.equip1;
T = 8 == this.schoolId && 0 == e ? "5_8_" + L : "5_0_" + L + "_" + b;
} else {
var P = r.getItem(this.schoolId + 1, "schooluniform");
T = "5_0_" + (1 == b ? P.uniform1 : P.uniform0) + "_" + b;
}
this.hairStr;
_ += "_hair";
this.hairStr = _;
f = "toushi/" + _;
var U = cc.assetManager.getBundle("fashion");
this.headOne && this.setSpriteFrameName(this.headOne, f, C, function() {
o.headOne.active = !0;
}, U);
this.headTwo && this.setSpriteFrameName(this.headTwo, f, T, function() {
o.headTwo.active = !0;
}, U);
}
};
e.prototype.setFaceState = function(t) {
if (!this.makeInfo.hasOwnProperty(0)) {
this.makeUpOneImg && this.makeInfo[1] > 0 && (this.makeUpOneImg.active = t);
this.makeUpTwoImg && this.makeInfo[2] > 0 && (this.makeUpTwoImg.active = t);
this.makeUpThreeImg && this.makeInfo[3] > 0 && (this.makeUpThreeImg.active = t);
this.makeUpFourImg && this.makeInfo[4] > 0 && (this.makeUpFourImg.active = t);
}
};
e.prototype.setMakeUp = function(t, e) {
var o = t + "_" + r.getTable("face")[this.roleFaceValue].face + "_" + e + "_" + d.RoleBaseInfo.sexId;
if (1 == t) {
var i = "makeup1/" + (o = t + "_0_" + e + "_" + d.RoleBaseInfo.sexId);
this.changeMakeImage(this.makeUpOneImg, e, i);
} else if (2 == t) {
var s = "makeup2/" + o;
this.changeMakeImage(this.makeUpTwoImg, e, s);
} else if (3 == t) {
var n = "makeup3/" + o;
this.changeMakeImage(this.makeUpThreeImg, e, n);
} else if (4 == t) {
var a = "makeup4/" + o;
this.changeMakeImage(this.makeUpFourImg, e, a);
} else if (5 == t) if (e > 0) {
this.setFashionSpriteFrame(this.headImage, "tou/yp" + e.toString() + "/" + this.imageArray[1]);
this.setFashionSpriteFrameName(this.experssImage, "lian/expression", "14006_0_0");
this.ypState = !0;
this.setFaceState(!1);
} else if (this.ypState) {
this.setFashionSpriteFrame(this.headImage, "tou/" + this.imageArray[1]);
this.setFashionSpriteFrameName(this.experssImage, "lian/expression", this.imageArray[2]);
this.setFaceState(!0);
this.ypState = !1;
}
};
e.prototype.changeMakeImage = function(t, e, o) {
var i = cc.assetManager.getBundle("fashion");
0 == e ? t && (t.active = !1) : t && this.setSpriteFrame(t, o, !0, null, i);
};
e.prototype.updateRoleFace = function(t) {
var e = this, o = r.getTable("face")[a.calAppearance(h.UserModel.entity.baseGengu, h.UserModel.entity.numDeaths, t)], i = this.getRoleFaceImageStr(o.face);
this.experssImage && this.setSpriteFrameName(this.experssImage, "lian/expression", i, function() {
e.experssImage.active = !0;
e.setGraySpriteFrameFunc(e.experssImage);
}, cc.assetManager.getBundle("fashion"));
};
e.prototype.getRoleFaceImageStr = function(t) {
var e = this.sexState, o = "3_0_f" + t + "_" + e, i = this.roleAge;
i >= 40 && i < 60 ? o = "3_0_fm" + t + "_" + e : i >= 60 && (o = "3_0_fo" + t + "_" + e);
return o;
};
e.prototype.changePreviewFace = function(t, e) {
var o = this;
void 0 === e && (e = 10);
var i = r.getTable("face"), s = a.calAppearance(e, 0, t);
if (s != this.curFaceValue) {
this.curFaceValue = s;
var n = i[s], c = this.getRoleFaceImageStr(n.face);
this.experssImage && this.setSpriteFrameName(this.experssImage, "lian/expression", c, function() {
o.experssImage.active = !0;
o.setGraySpriteFrameFunc(o.experssImage);
}, cc.assetManager.getBundle("fashion"));
}
};
e.prototype.setGraySpriteFrameFunc = function(t) {
if (f.ColorVerModel.colorState > 0 && this.colorValue) {
var e = cc.Material.getBuiltinMaterial("2d-gray-sprite");
t.getComponent(cc.Sprite).setMaterial(0, e);
}
};
e.prototype.changWeapons = function(t) {
var e = this, o = this.roleSex, i = r.getItem(t, "weaponskin");
if (i) {
var s = "6_0_" + i.equip + "_" + o;
this.imageArray.splice(5, 1, s);
var n = "wuqi/" + this.imageArray[5];
this.weapImage && this.setSpriteFrame(this.weapImage, n, !0, function() {
e.weapImage.active = !0;
e.checkModelUI();
e.setGraySpriteFrameFunc(e.weapImage);
}, cc.assetManager.getBundle("fashion"));
}
};
return n([ v ], e);
}(g.UIComponent);
o.RoleDressUI = y;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/MadUtils": void 0
} ],