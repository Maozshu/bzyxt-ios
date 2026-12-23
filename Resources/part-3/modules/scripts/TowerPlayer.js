TowerPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1ac2eJvFkxFkYeMK1hI41TO", "TowerPlayer");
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
o.TowerPlayer = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../models/RoleOtherInfo"), l = t("../../../utils/EvName"), c = t("../../../gameconfigs/CFMgr"), p = t("../../../utils/SpineUtils"), h = t("./PlayerBase"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.pt = cc.v3(0, 0);
e.scale = 1;
e.startActName = "stand_F";
e.fashion = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.nonPic.active = !1;
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.addEventListeners();
this.setPlayer();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.CHANG_TOWER_PLAYER, this.setPlayer, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.CHANG_TOWER_PLAYER, this.setPlayer, this);
};
e.prototype.start = function() {};
e.prototype.refreshLook = function(t) {
void 0 === t && (t = "stand_F");
this.startActName = t;
};
e.prototype.setAnimation = function(t, e) {
void 0 === e && (e = !0);
this.skeleton.setAnimation(0, t, e);
};
e.prototype.setPlayer = function() {
var t = s.RoleOtherInfo.getRoleCoatBaseData();
this.node.setScale(cc.v3(this.scale, this.scale, 1));
this.getComponent("TowerCostumes").refreshDisplay(t.sex, t.coat, t.fashi, t.equip, t.faceStr, t.head, t.sexState, t.weaponskinId, this.startActName);
this.addFashionBAnim(t.sex, t.backOrnament);
};
e.prototype.setFashionAnim = function(t, e, o) {
var i = this, n = 0 === e ? "boy/" : "girl/", r = 100;
27e3 != t && 27001 != t && t > 1e4 && (r = 1e3);
if (o == t - r) {
var a = c.getItem(t, "fashionall");
if (a) {
var s = a.effect;
if (s && "0" != s) {
var l = s.split("|");
if (l.length > 0) for (var h = 0; h < l.length; h++) {
var u = "effect/" + n + l[h].split(",")[1];
this.fashion.active = !0;
p.SpineUtils.setSkeletonData(this.fashion, u, function() {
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
return r([ u ], e);
}(h.PlayerBase);
o.TowerPlayer = f;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/EvName": "EvName",
"../../../utils/SpineUtils": "SpineUtils",
"./PlayerBase": "PlayerBase"
} ],