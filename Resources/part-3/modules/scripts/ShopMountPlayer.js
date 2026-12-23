ShopMountPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "27d4bta+D9KLraYnWOexjF6", "ShopMountPlayer");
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
o.ShopMountPlayer = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../models/RoleOtherInfo"), l = t("../../../utils/MadConst"), c = t("../../../utils/SpineUtils"), p = t("./PlayerBase"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.fashion = null;
e.skeleton = null;
e.actName = "";
e.roleData = {};
e.n2ch = !1;
e.scale = l.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.mountID = 1001;
e.startActName = "qi_run_F";
e.isOnScene = 0;
e.anima = "";
e.isShop = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine1");
this.fashion = this.node.getChildByName("fashion1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.setPlayer();
};
e.prototype.start = function() {
var t = s.RoleOtherInfo.getRoleCoatBaseData();
t.isShowName = !0;
var e = this.getComponent("PlayerTitle");
if (e) {
e.isMount = !0;
e.RoleId = t.roleID;
e.showRoleBaseUI(t);
}
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
var t = s.RoleOtherInfo.getRoleCoatBaseData();
this.refreshDisplay(t);
};
e.prototype.refreshDisplay = function(t) {
var e, o = this.getComponent("MountCostumes"), i = a.getItem(this.mountID, "mount"), n = i[this.startActName].split(",");
e = n.length > 1 && t.sex ? n[1] : n[0];
o.refreshABDisplay(e, this.mountID, t.sex, t.coat, t.fashi, t.weapnDisplayID, t.faceStr, t.head, t.sexState, t.weaponskinId);
this.setFashionAnim(t.coat, i.fashionact, t.sex, t.fashi);
this.addFashionBAnim(t.sex, t.backOrnament);
};
e.prototype.refreshLook = function(t) {
void 0 === t && (t = {});
this.roleData = t;
this.isOnScene = 0;
};
e.prototype.setActionName = function(t) {
this.startActName = t;
};
e.prototype.setMountID = function(t) {
this.mountID = t;
};
e.prototype.setMoveScale = function(t) {
this.scale = this.scale * t;
};
e.prototype.setMapIsUI = function(t) {
this.mountID = t;
};
e.prototype.setFashionAnim = function(t, e, o, i) {
var n = this, r = 0 === o ? "boy/" : "girl/", s = 100;
27e3 != t && 27001 != t && t > 1e4 && (s = 1e3);
if (i == t - s) {
var l = a.getItem(t, "fashionall");
if (l) {
var p = l.effect;
if (p && "0" != p) {
var h = p.split("|");
if (h.length > 0) for (var u = 0; u < h.length; u++) {
var f = "effect/" + r + h[u].split(",")[1];
this.fashion.active = !0;
c.SpineUtils.setSkeletonData(this.fashion, f, function() {
n.fashion.getComponent(sp.Skeleton).setAnimation(0, e, !0);
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
};
e.prototype.update = function() {
var t = this.skeleton.findBone("qima");
if (t) {
var e = cc.v3();
e.x = t.worldX;
e.y = t.worldY;
var o = this.skeleton.node.convertToWorldSpaceAR(e, cc.v3(0, 0, 0)), i = this.node.convertToNodeSpaceAR(o, e);
this.fashion.setPosition(i.x, i.y);
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
return r([ h ], e);
}(p.PlayerBase);
o.ShopMountPlayer = u;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/MadConst": "MadConst",
"../../../utils/SpineUtils": "SpineUtils",
"./PlayerBase": "PlayerBase"
} ],