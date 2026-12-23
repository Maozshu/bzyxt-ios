SchoolHonor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "082d0ryQ39PuJ9Y2RGag+xd", "SchoolHonor");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolHonor = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../core/ui/mgrs/PopUpMgr"), l = t("../../../mgrs/BundleMgr"), c = t("../../../mgrs/GSceneMgr"), p = t("../../../mgrs/LayerMgr"), h = t("../../../models/SchoolModel"), u = t("../../../utils/EvName"), f = t("../../../utils/MadUtilsTS"), d = t("../../../gameconfigs/CFMgr"), g = t("../../../utils/SpineUtils"), m = t("./PlayerBase"), y = cc._decorator.ccclass, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.pt = cc.v3(0, 0);
e.scale = 1;
e.roleMap = {};
e.npcID = 0;
e.isClickValue = !1;
e.fashion = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(u.EvName.SHOW_CONVSTN_BOARD_HONOR, this.showConvstnBoardHonor, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(u.EvName.SHOW_CONVSTN_BOARD_HONOR, this.showConvstnBoardHonor, this);
};
e.prototype.setData = function(t) {
this.roleMap = t;
this.npcID = t.id;
};
e.prototype.start = function() {
this.setPlayer();
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.node.setScale(cc.v3(this.scale, this.scale, 1));
};
e.prototype.testMethod = function(t) {
var e = this.nonPic.convertToNodeSpaceAR(t, this.out), o = cc.rect(-30, 0, 60, 150);
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.showConvstnBoardHonor = function() {
var t = this;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
s.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 2, !1, 1);
t.roleMap.NpcID = t.roleMap.id;
t.roleMap.NpcName = t.roleMap.name;
t.roleMap.Type = 85;
i.addComponent("ConvstnBoard").setNpcData(null, t.roleMap);
});
};
e.prototype.reaction = function() {
if (!this.isClickValue) {
this.isClickValue = !0;
var t = this;
this.scheduleOnce(function() {
t.isClickValue = !1;
}, .5);
var e = d.getChiefDiscipleData(c.GSceneMgr.curSceneID);
h.SchoolModel.othenSchool = e.id;
h.SchoolModel.reqSchoolTask();
}
};
e.prototype.refreshLook = function(t) {
var e = this.getComponent("Costumes"), o = f.MadUtilsTS.getAppearanceValueImage(t.sex, t.age, t.face, t);
e.refreshDisplay(t.sex, t.coat, t.fashi, t.weapnDisplayID, o, t.head, t.sexState, t.weaponskinId, "stand_F");
this.showRoleBaseUI(t);
this.setFashionAnim(t.coat, t.sex, t.fashi);
this.addFashionBAnim(t.sex, t.backOrnament);
};
e.prototype.showRoleBaseUI = function(t) {
if (t.isShowName) {
var e = this.getComponent("PlayerTitle");
e && e.showRoleBaseUI(t);
var o = this.getComponent("PlayerBubble");
o && o.showRoleBaseUI(t);
}
};
e.prototype.setFashionAnim = function(t, e, o) {
var i = this, n = 100;
27e3 != t && 27001 != t && t > 1e4 && (n = 1e3);
if (o == t - n) {
var r = d.getItem(t, "fashionall"), a = 0 === e ? "boy/" : "girl/";
if (r) {
var s = r.effect;
if (s && "0" != s) {
var l = s.split("|");
if (l.length > 0) for (var c = 0; c < l.length; c++) {
var p = "effect/" + a + l[c].split(",")[1];
this.fashion.active = !0;
g.SpineUtils.setSkeletonData(this.fashion, p, function() {
i.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
};
e.prototype.update = function() {
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
return r([ y ], e);
}(m.PlayerBase);
o.SchoolHonor = v;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../models/SchoolModel": "SchoolModel",
"../../../utils/EvName": "EvName",
"../../../utils/MadUtilsTS": "MadUtilsTS",
"../../../utils/SpineUtils": "SpineUtils",
"./PlayerBase": "PlayerBase"
} ],