CheckOtherDressUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6d399IiN1ZI44CUsLgUZZBZ", "CheckOtherDressUI");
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
o.CheckOtherDressUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/utils/MadUtils"), c = t("../../../scripts/models/InhertEquipModel"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/UserModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/battlesystem/MathUtils"), g = cc._decorator.ccclass, f = function(t) {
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
e.roleAge = 0;
e.roleFashion = -1;
e.roleWig = -1;
e.expressId = 0;
e.schoolId = 0;
e.makeInfo = null;
e.hairStr = "";
e.sexState = 0;
e.curFaceValue = null;
e.weaponskinId = 0;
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
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.imageArray = [];
this.makeUpImgAy = [];
this.roleSex = 0;
this.roleFaceValue = 0;
this.roleBodyValue = 0;
this.roleHeadValue = -1;
this.roleCoatId = -1;
this.roleEquipId = -1;
this.roleAge = 0;
this.roleFashion = -1;
this.roleWig = -1;
this.schoolId = 0;
this.makeInfo = null;
this.hairStr = "";
this.sexState = 0;
this.headOne = this.getPathByNode("headOne");
this.headOne.active = !1;
this.headTwo = this.getPathByNode("headTwo");
this.headTwo.active = !1;
this.headImage = this.getPathByNode("headImage");
this.headImage.active = !1;
this.experssImage = this.getPathByNode("experssImage");
this.experssImage.active = !1;
this.fashionCoatImg = this.getPathByNode("fashionCoatImg");
this.fashionCoatImg.active = !1;
this.weapImage = this.getPathByNode("weapImage");
this.weapImage.active = !1;
this.makeUpOneImg = this.getPathByNode("makeUpOneImg");
this.makeUpOneImg.active = !1;
this.makeUpTwoImg = this.getPathByNode("makeUpTwoImg");
this.makeUpTwoImg.active = !1;
this.makeUpThreeImg = this.getPathByNode("makeUpThreeImg");
this.makeUpThreeImg.active = !1;
this.makeUpFourImg = this.getPathByNode("makeUpFourImg");
this.makeUpFourImg.active = !1;
this.node.active = !0;
};
e.prototype.start = function() {};
e.prototype.setDressData = function(t) {
this.roleInfo = t;
this.expressId = 0;
this.getRoleBaseValue();
this.showRoleDressUI(this.roleSex, this.roleBodyValue);
this.setRoleCoat();
this.showModelUI();
};
e.prototype.setForm = function(t) {
var e = r.getItem(t, "formDefine");
this.roleAge = e.age;
this.schoolId = e.sect;
this.roleSex = e.sex;
this.sexState = e.sex;
this.roleWig = e.fashion[0];
this.roleFashion = e.fashion[1];
var o = e.body;
this.roleBodyValue = u.calBody(o);
this.roleFaceValue = e.look;
this.roleEquipId = e.weapon;
this.makeInfo = {};
for (var i = 0; i < e.titivate.length; i++) this.makeInfo[i + 1] = e.titivate[i];
this.showRoleDressUI(this.roleSex, this.roleBodyValue);
this.setRoleCoat();
this.showModelUI();
};
e.prototype.showModelUI = function() {
var t = this, e = cc.assetManager.getBundle("fashion"), o = "toushi/" + this.hairStr + "_hair";
this.headOne && this.setSpriteFrameName(this.headOne, o, this.imageArray[0], function() {
t.headOne.active = !0;
}, e);
this.headTwo && this.setSpriteFrameName(this.headTwo, o, this.imageArray[4], function() {
t.headTwo.active = !0;
}, e);
o = "yifu/" + this.imageArray[3];
this.fashionCoatImg && this.setSpriteFrame(this.fashionCoatImg, o, !0, null, e);
o = "wuqi/" + this.imageArray[5];
this.weapImage && this.setSpriteFrame(this.weapImage, o, !0, null, e);
if (this.makeInfo.hasOwnProperty(5) && this.makeInfo[5] > 0) {
this.experssImage && this.setSpriteFrameName(this.experssImage, "lian/expression", "14006_0_0", function() {
t.experssImage.active = !0;
}, e);
this.headImage && this.setSpriteFrame(this.headImage, "tou/yp" + this.makeInfo[5].toString() + "/" + this.imageArray[1], !0, null, e);
} else {
this.headImage && this.setSpriteFrame(this.headImage, "tou/" + this.imageArray[1], !0, null, e);
this.experssImage && this.setSpriteFrameName(this.experssImage, "lian/expression", this.imageArray[2], function() {
t.experssImage.active = !0;
}, e);
if (this.makeUpImgAy[0].length) {
o = "makeup1/" + this.makeUpImgAy[0];
this.makeUpOneImg && this.setSpriteFrame(this.makeUpOneImg, o, !0, null, e);
}
if (this.makeUpImgAy[1].length) {
o = "makeup2/" + this.makeUpImgAy[1];
this.makeUpTwoImg && this.setSpriteFrame(this.makeUpTwoImg, o, !0, null, e);
}
if (this.makeUpImgAy[2].length) {
o = "makeup3/" + this.makeUpImgAy[2];
this.makeUpThreeImg && this.setSpriteFrame(this.makeUpThreeImg, o, !0, null, e);
}
if (this.makeUpImgAy[3].length) {
o = "makeup4/" + this.makeUpImgAy[3];
this.makeUpFourImg && this.setSpriteFrame(this.makeUpFourImg, o, !0, null, e);
}
}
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
var c = r.getTable("body"), l = this.roleBodyValue, p = l.toString().split(","), h = c[l = p[0]], d = "2_" + h.body + "_" + h.head + "_" + this.sexState;
this.imageArray.splice(1, 1, d);
if (0 == this.expressId) {
var u = r.getTable("face")[this.roleFaceValue], g = this.getRoleFaceImageStr(u.face);
this.imageArray.splice(2, 1, g);
} else if (this.expressId > 1) {
var f = "3_0_b" + this.expressId + "_" + t;
this.imageArray.splice(2, 1, f);
} else {
var m = r.getTable("face")[this.roleFaceValue], v = this.getRoleFaceImageStr(m.face);
this.imageArray.splice(2, 1, v);
}
if (this.roleFashion > 0) {
h = r.getTable("body")[l];
var y = r.getItem(this.roleFashion, "item");
if (y && y.equip > 0) {
var I = "4_" + h.body + "_" + y.equip + "_" + t;
this.imageArray.splice(3, 1, I);
}
} else if (this.roleCoatId > 0) {
h = r.getTable("body")[l];
var b = this.roleCoatId, C = r.getItem(b, "item");
if (C && C.equip > 0) {
I = "4_" + h.body + "_" + C.equip + "_" + t;
this.imageArray.splice(3, 1, I);
}
}
if (this.roleWig > 0) {
if ((M = r.getItem(this.roleWig, "item")) && M.equip > 0) {
var _ = "5_0_" + (N = 1 == t ? M.equip : M.equip1) + "_" + t;
this.imageArray.splice(4, 1, _);
}
} else if (this.roleHeadValue > 0) {
var M, B = this.roleHeadValue;
if ((M = r.getItem(B, "item")) && M.equip > 0) {
var N = 1 == t ? M.equip : M.equip1;
if (8 == this.schoolId) {
var S = "5_8_" + N;
this.imageArray.splice(4, 1, S);
} else {
_ = "5_0_" + N + "_" + t;
this.imageArray.splice(4, 1, _);
}
}
}
if (this.roleEquipId > 0) {
var T = this.roleEquipId, L = r.getItem(T, "item");
if (L && L.equip > 0) {
var P = "6_0_" + L.equip + "_" + t;
this.imageArray.splice(5, 1, P);
}
}
if (this.weaponskinId) {
var U = r.getItem(this.weaponskinId, "weaponskin");
if (U) {
P = "6_0_" + U.equip + "_" + t;
this.imageArray.splice(5, 1, P);
}
}
for (var k = r.getTable("face")[this.roleFaceValue], E = 1; E < 5; E++) {
var R = E + "_" + k.face + "_" + this.makeInfo[E] + "_" + t;
1 == E && (R = E + "_0_" + this.makeInfo[E] + "_" + t);
this.makeUpImgAy.push(parseInt(this.makeInfo[E]) > 0 ? R : "");
}
};
e.prototype.showRoleDressUI = function(t, e) {
var o = e.toString().split(","), i = parseInt(o[0]);
this.imageArray = [];
var s = r.getItem(this.schoolId + 1, "schooluniform"), n = 1 == t ? s.uniform1 : s.uniform0;
this.imageArray.push("1_0_" + n + "_" + t);
this.hairStr = n + "_" + t;
this.imageArray.push("2_2_2_" + t);
this.imageArray.push("3_0_f3_" + this.sexState);
var a = r.getTable("body")[i];
this.imageArray.push("4_" + a.body + "_" + s.uniform2 + "_" + t);
this.imageArray.push("5_0_" + n + "_" + t);
this.imageArray.push("6_0_1000_" + t);
};
e.prototype.getRoleBaseValue = function() {
if (this.roleInfo.hasOwnProperty("bValue")) {
this.roleBodyValue = this.roleInfo.bValue;
this.roleFaceValue = this.roleInfo.fValue;
this.roleHeadValue = this.roleInfo.roleHeadValue;
this.roleEquipId = this.roleInfo.roleEquipId;
this.roleWig = this.roleInfo.roleWig;
this.roleFashion = this.roleInfo.roleFashion;
this.sexState = this.roleInfo.sex;
this.roleCoatId = this.roleInfo.roleCoatId;
} else if (this.roleInfo.hasOwnProperty("body")) {
this.roleBodyValue = this.roleInfo.body;
this.roleFaceValue = this.roleInfo.faceValue;
this.roleHeadValue = 0;
this.roleWig = this.roleInfo.realHair;
this.roleEquipId = this.roleInfo.weapon;
this.roleFashion = this.roleInfo.fashionID;
this.sexState = this.roleInfo.realSex;
this.roleCoatId = 0;
}
this.roleInfo.hasOwnProperty("weaponskinId") && (this.weaponskinId = this.roleInfo.weaponskinId);
this.roleAge = this.roleInfo.age;
this.schoolId = this.roleInfo.school;
this.roleSex = parseInt(this.roleInfo.sex) > 1 ? 0 : this.roleInfo.sex;
this.makeInfo = this.roleInfo.hasOwnProperty("makeInfo") ? this.roleInfo.makeInfo : {};
this.roleInfo.hasOwnProperty("makeUpID") && this.roleInfo.makeUpID > 0 && (this.makeInfo[5] = this.roleInfo.makeUpID);
};
e.prototype.changeRoleExpress = function(t) {
var e = this, o = this.roleSex, i = "";
if (parseInt(t) > 1) {
i = "3_0_b" + t + "_" + o;
this.setFaceState(!1);
} else {
var s = r.getTable("face")[this.roleFaceValue];
i = this.getRoleFaceImageStr(s.face);
this.setFaceState(!0);
}
this.experssImage && this.setSpriteFrameName(this.experssImage, "lian/expression", i, function() {
e.experssImage.active = !0;
}, cc.assetManager.getBundle("fashion"));
};
e.prototype.changeRoleCoat = function(t, e) {
if (9 == t) {
var o = 0, i = r.getTable("body"), s = this.roleBodyValue, n = s.toString().split(","), a = i[s = n[0]], d = "";
if (0 == e) {
var u = p.UserModel.entity.getEquipment(2);
if (u) {
var g = u.id;
o = l.InventoryModel.getEquipmentInfo(g).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(g) && (o = c.InhertEquipModel.allInhertEquips[g]);
} else o = 0;
} else o = e;
var f = r.getItem(o, "item");
if (f && f.equip > 0) d = "4_" + a.body + "_" + f.equip + "_" + h.RoleBaseInfo.sexId; else {
var m = r.getItem(this.schoolId + 1, "schooluniform");
d = "4_" + a.body + "_" + m.uniform2 + "_" + h.RoleBaseInfo.sexId;
}
var v = "yifu/" + d;
this.fashionCoatImg && this.setSpriteFrame(this.fashionCoatImg, v, !0, null, cc.assetManager.getBundle("fashion"));
} else if (8 == t) {
var y = 0;
if (0 == e) {
var I = p.UserModel.entity.getEquipment(3);
if (I) {
var b = I.id;
y = l.InventoryModel.getEquipmentInfo(b).itemID;
c.InhertEquipModel.allInhertEquips.hasOwnProperty(b) && (y = c.InhertEquipModel.allInhertEquips[b]);
} else y = 0;
} else y = e;
var C = r.getItem(y, "item"), _ = h.RoleBaseInfo.sexId, M = "", B = "";
if (C && C.equip > 0) {
var N = 1 == _ ? C.equip : C.equip1;
if (8 == this.schoolId && 0 == e) {
M = "1_8_" + N;
B = N + "_8";
} else {
M = "1_0_" + N + "_" + _;
B = N + "_" + _;
}
} else {
var S = r.getItem(this.schoolId + 1, "schooluniform"), T = 1 == _ ? S.uniform1 : S.uniform0;
M = "1_0_" + T + "_" + _;
B = T + "_" + _;
}
var L = r.getItem(y, "item"), P = "";
if (L && L.equip > 0) {
var U = 1 == _ ? L.equip : L.equip1;
P = 8 == this.schoolId && 0 == e ? "5_8_" + U : "5_0_" + U + "_" + _;
} else {
var k = r.getItem(this.schoolId + 1, "schooluniform");
P = "5_0_" + (1 == _ ? k.uniform1 : k.uniform0) + "_" + _;
}
this.hairStr;
B += "_hair";
this.hairStr = B;
v = "toushi/" + B;
var E = cc.assetManager.getBundle("fashion");
this.headOne && this.setSpriteFrameName(this.headOne, v, M, null, E);
this.headTwo && this.setSpriteFrameName(this.headTwo, v, P, null, E);
}
};
e.prototype.setFaceState = function() {
var t = [ this.makeUpOneImg, this.makeUpTwoImg, this.makeUpThreeImg, this.makeUpFourImg ];
for (var e in this.makeUpImgAy) t[e].active = this.makeUpImgAy[e].length > 0;
};
e.prototype.setMakeUp = function(t, e) {
var o = t + "_" + r.getTable("face")[this.roleFaceValue].face + "_" + e + "_" + h.RoleBaseInfo.sexId, i = cc.assetManager.getBundle("fashion");
switch (t) {
case 1:
if (0 == e) this.makeUpOneImg && (this.makeUpOneImg.active = !1); else {
var s = "makeup1/" + (o = t + "_0_" + e + "_" + h.RoleBaseInfo.sexId);
this.makeUpOneImg && this.setSpriteFrame(this.makeUpOneImg, s, !0, null, i);
}
break;

case 2:
if (0 == e) this.makeUpTwoImg && (this.makeUpTwoImg.active = !1); else {
s = "makeup2/" + o;
this.makeUpTwoImg && this.setSpriteFrame(this.makeUpTwoImg, s, !0, null, i);
}
break;

case 3:
if (0 == e) this.makeUpThreeImg && (this.makeUpThreeImg.active = !1); else {
s = "makeup3/" + o;
this.makeUpThreeImg && this.setSpriteFrame(this.makeUpThreeImg, s, !0, null, i);
}
break;

case 4:
if (0 == e) this.makeUpFourImg && (this.makeUpFourImg.active = !1); else {
s = "makeup4/" + o;
this.makeUpFourImg && this.setSpriteFrame(this.makeUpFourImg, s, !0, null, i);
}
}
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
}, cc.assetManager.getBundle("fashion"));
}
};
return n([ g ], e);
}(d.UIComponent);
o.CheckOtherDressUI = f;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/MathUtils": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/MadUtils": void 0
} ],