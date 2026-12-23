RogueDressUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "74eebQ0G3pOxZljpeuXCDp+", "RogueDressUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/vos/RogueRoleInfo"), p = t("../../../scripts/models/ColorVerModel"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.imageArray = [];
e.makeUpImgAy = [];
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
e.makeInfo = {};
e.hairStr = "";
e.sexState = 0;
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
e.prototype.setDressData = function(t, e, o) {
this.expressId = parseInt(o);
};
e.prototype.showModelUI = function() {
var t = this, e = cc.assetManager.getBundle("fashion"), o = "toushi/" + this.hairStr + "_hair";
this.headOne && this.setSpriteFrameName(this.headOne, o, this.imageArray[0], function() {
t.headOne.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.headOne);
}, e);
this.headTwo && this.setSpriteFrameName(this.headTwo, o, this.imageArray[4], function() {
t.headTwo.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.headTwo);
}, e);
o = "tou/" + this.imageArray[1];
this.headImage && this.setSpriteFrame(this.headImage, o, !0, function() {
t.headImage.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.headImage);
}, e);
o = "lian/expression";
this.experssImage && this.setSpriteFrameName(this.experssImage, o, this.imageArray[2], function() {
t.experssImage.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.experssImage);
}, e);
o = "yifu/" + this.imageArray[3];
this.fashionCoatImg && this.setSpriteFrame(this.fashionCoatImg, o, !0, function() {
t.fashionCoatImg.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.fashionCoatImg);
}, e);
o = "wuqi/" + this.imageArray[5];
this.weapImage && this.setSpriteFrame(this.weapImage, o, !0, function() {
t.weapImage.active = !0;
t.checkModelUI();
t.setGraySpriteFrameFunc(t.weapImage);
}, e);
if (this.makeUpImgAy[0].length) {
o = "makeup1/" + this.makeUpImgAy[0];
if (this.makeUpOneImg) {
this.setSpriteFrame(this.makeUpOneImg, o, !(this.expressId > 1), null, e);
this.setGraySpriteFrameFunc(this.makeUpOneImg);
}
}
if (this.makeUpImgAy[1].length) {
o = "makeup2/" + this.makeUpImgAy[1];
if (this.makeUpTwoImg) {
this.setSpriteFrame(this.makeUpTwoImg, o, !(this.expressId > 1), null, e);
this.setGraySpriteFrameFunc(this.makeUpTwoImg);
}
}
if (this.makeUpImgAy[2].length) {
o = "makeup3/" + this.makeUpImgAy[2];
if (this.makeUpThreeImg) {
this.setSpriteFrame(this.makeUpThreeImg, o, !(this.expressId > 1), null, e);
this.setGraySpriteFrameFunc(this.makeUpThreeImg);
}
}
if (this.makeUpImgAy[3].length) {
o = "makeup4/" + this.makeUpImgAy[3];
if (this.makeUpFourImg) {
this.setSpriteFrame(this.makeUpFourImg, o, !(this.expressId > 1), null, e);
this.setGraySpriteFrameFunc(this.makeUpFourImg);
}
}
};
e.prototype.getRoleBaseValue = function() {
this.roleAge = c.RogueRoleInfo.getRealAgeNum();
this.schoolId = c.RogueRoleInfo.entity.school;
this.roleSex = c.RogueRoleInfo.sexId;
this.roleBodyValue = c.RogueRoleInfo.getRealBodyNum();
this.roleFaceValue = c.RogueRoleInfo.getRealFaceNum();
this.sexState = c.RogueRoleInfo.sexState;
if (c.RogueRoleInfo.entity.getEquipment(3)) {
var t = c.RogueRoleInfo.entity.getEquipment(3).id;
this.roleHeadValue = c.RogueRoleInfo.getEquipmentInfo(t).itemID;
}
if (c.RogueRoleInfo.entity.getEquipment(2)) {
var e = c.RogueRoleInfo.entity.getEquipment(2).id;
this.roleCoatId = c.RogueRoleInfo.getEquipmentInfo(e).itemID;
}
if (c.RogueRoleInfo.entity.getEquipment(1)) {
var o = c.RogueRoleInfo.entity.getEquipment(1).id;
this.roleEquipId = c.RogueRoleInfo.getEquipmentInfo(o).itemID;
}
if (c.RogueRoleInfo.entity.getEquipment(8)) {
var i = c.RogueRoleInfo.entity.getEquipment(8).id;
this.roleWig = c.RogueRoleInfo.getEquipmentInfo(i).itemID;
}
if (c.RogueRoleInfo.entity.getEquipment(9)) {
var s = c.RogueRoleInfo.entity.getEquipment(9).id;
this.roleFashion = c.RogueRoleInfo.getEquipmentInfo(s).itemID;
}
};
e.prototype.showRoleDressUI = function(t, e) {
this.imageArray = [];
var o = a.getItem(this.schoolId + 1, "schooluniform"), i = 1 == t ? o.uniform1 : o.uniform0;
this.imageArray.push("1_0_" + i + "_" + t);
this.hairStr = i + "_" + t;
this.imageArray.push("2_2_2_" + t);
this.imageArray.push("3_0_f3_" + this.sexState);
var s = a.getTable("body")[e];
this.imageArray.push("4_" + s.body + "_" + o.uniform2 + "_" + t);
this.imageArray.push("5_0_" + i + "_" + t);
this.imageArray.push("6_0_1000_" + t);
};
e.prototype.setRoleCoat = function() {
var t = this.roleSex;
if (this.roleWig > 0) {
if ((i = a.getItem(this.roleWig, "item")) && i.equip > 0) {
var e = 1 == t ? i.equip : i.equip1, o = "1_0_" + e + "_" + t;
this.imageArray.splice(0, 1, o);
this.hairStr = e + "_" + t;
}
} else if (this.roleHeadValue > 0) {
var i, s = this.roleHeadValue;
if ((i = a.getItem(s, "item")) && i.equip > 0) if (8 == this.schoolId) {
var n = "1_8_" + i.equip1;
this.imageArray.splice(0, 1, n);
this.hairStr = i.equip1 + "_8";
} else {
var r = 1 == t ? i.equip : i.equip1;
o = "1_0_" + r + "_" + t;
this.imageArray.splice(0, 1, o);
this.hairStr = r + "_" + t;
}
}
var c = a.getTable("body")[this.roleBodyValue], p = "2_" + c.body + "_" + c.head + "_" + this.sexState;
this.imageArray.splice(1, 1, p);
if (0 == this.expressId) {
var l = a.getTable("face")[this.roleFaceValue], h = this.getRoleFaceImageStr(l.face);
this.imageArray.splice(2, 1, h);
} else if (this.expressId > 1) {
var u = "3_0_b" + this.expressId + "_" + t;
this.imageArray.splice(2, 1, u);
} else {
var d = a.getTable("face")[this.roleFaceValue], g = this.getRoleFaceImageStr(d.face);
this.imageArray.splice(2, 1, g);
}
if (this.roleFashion > 0) {
c = a.getTable("body")[this.roleBodyValue];
var m = a.getItem(this.roleFashion, "item");
if (m && m.equip > 0) {
var f = "4_" + c.body + "_" + m.equip + "_" + t;
this.imageArray.splice(3, 1, f);
}
} else if (this.roleCoatId > 0) {
c = a.getTable("body")[this.roleBodyValue];
var y = this.roleCoatId, v = a.getItem(y, "item");
if (v && v.equip > 0) {
f = "4_" + c.body + "_" + v.equip + "_" + t;
this.imageArray.splice(3, 1, f);
}
}
if (this.roleWig > 0) {
if ((M = a.getItem(this.roleWig, "item")) && M.equip > 0) {
var _ = "5_0_" + (I = 1 == t ? M.equip : M.equip1) + "_" + t;
this.imageArray.splice(4, 1, _);
}
} else if (this.roleHeadValue > 0) {
var M, C = this.roleHeadValue;
if ((M = a.getItem(C, "item")) && M.equip > 0) {
var I = 1 == t ? M.equip : M.equip1;
if (8 == this.schoolId) {
var b = "5_8_" + I;
this.imageArray.splice(4, 1, b);
} else {
_ = "5_0_" + I + "_" + t;
this.imageArray.splice(4, 1, _);
}
}
}
if (this.roleEquipId > 0) {
var N = this.roleEquipId, T = a.getItem(N, "item");
if (T && T.equip > 0) {
var R = "6_0_" + T.equip + "_" + t;
this.imageArray.splice(5, 1, R);
}
}
for (var P = a.getTable("face")[this.roleFaceValue], S = 1; S < 5; S++) {
var E = S + "_" + P.face + "_" + this.makeInfo[S] + "_" + t;
1 == S && (E = S + "_0_" + this.makeInfo[S] + "_" + t);
this.makeUpImgAy.push(parseInt(this.makeInfo[S]) > 0 ? E : "");
}
};
e.prototype.checkModelUI = function() {
this.headOne.active && this.headTwo.active && this.headImage.active && this.experssImage.active && this.fashionCoatImg.active && this.weapImage.active && (this.node.active = !0);
};
e.prototype.getRoleFaceImageStr = function(t) {
var e = this.sexState, o = "3_0_f" + t + "_" + e, i = this.roleAge;
i >= 40 && i < 60 ? o = "3_0_fm" + t + "_" + e : i >= 60 && (o = "3_0_fo" + t + "_" + e);
return o;
};
e.prototype.setGraySpriteFrameFunc = function(t) {
if (p.ColorVerModel.colorState > 0 && this.colorValue) {
var e = cc.Material.getBuiltinMaterial("2d-gray-sprite");
t.getComponent(cc.Sprite).setMaterial(0, e);
}
};
e.prototype.changeRoleExpress = function(t) {
var e = this, o = this.roleSex, i = "";
if (parseInt(t) > 1) {
i = "3_0_b" + t + "_" + o;
this.setFaceState(!1);
} else {
var s = a.getTable("face")[this.roleFaceValue];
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
};
e.prototype.setFaceState = function(t) {
if (!this.makeInfo.hasOwnProperty(0)) {
this.makeUpOneImg && this.makeInfo[1] > 0 && (this.makeUpOneImg.active = t);
this.makeUpTwoImg && this.makeInfo[2] > 0 && (this.makeUpTwoImg.active = t);
this.makeUpThreeImg && this.makeInfo[3] > 0 && (this.makeUpThreeImg.active = t);
this.makeUpFourImg && this.makeInfo[4] > 0 && (this.makeUpFourImg.active = t);
}
};
return n([ h ], e);
}(r.UIComponent));
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],