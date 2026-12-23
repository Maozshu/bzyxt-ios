FashionPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5b3cbn/TZlCkpuCfHRqo14j", "FashionPlayer");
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
o.FashionPlayer = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../utils/MadConst"), l = t("../../../models/RoleOtherInfo"), c = t("../../../utils/SpineUtils"), p = t("./PlayerBase"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.nonPic = null;
e.skeleton = null;
e.fashion = null;
e.scale = s.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e._startActName = "stand_F";
e.weapSkinID = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.nonPic.active = !1;
this.addEventListeners();
};
e.prototype.addEventListeners = function() {};
e.prototype.removeEventListeners = function() {};
e.prototype.start = function() {
this.setPlayer();
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
var t = l.RoleOtherInfo.getRoleCoatBaseData();
this.weapSkinID > 0 && (t.weaponskinId = this.weapSkinID);
this.changeModelPlayer(t);
};
e.prototype.changeModelPlayer = function(t, e) {
void 0 === e && (e = null);
var o = this.getComponent("Costumes");
o.hash = "";
o.refreshDisplay(t.sex, t.coat, t.fashi, t.equip, t.faceStr, t.head, t.sexState, t.weaponskinId, this._startActName, e);
this.setFashionAnim(t.coat, t.fashi);
this.addFashionBAnim(t.sex, t.backOrnament, this._startActName);
};
e.prototype.setFashionAnim = function(t, e) {
var o = this, i = 0 === l.RoleOtherInfo.getRoleCoatBaseData().sex ? "boy/" : "girl/", n = 100;
27e3 != t && 27001 != t && t > 1e4 && (n = 1e3);
if (e == t - n) {
var r = a.getItem(t, "fashionall");
if (r) {
var s = r.effect;
if (s && "0" != s) {
var p = s.split("|");
if (p.length > 0) for (var h = 0; h < p.length; h++) {
var u = "effect/" + i + p[h].split(",")[1];
this.fashion.active = !0;
c.SpineUtils.setSkeletonData(this.fashion, u, function() {
o.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
} else this.fashion.active = !1;
};
e.prototype.getSpineAction = function() {
return this.armatureNode.getComponent(sp.Skeleton);
};
e.prototype.getAnimation = function() {
return this.armatureNode;
};
e.prototype.changeModelScale = function(t) {
this.scale = this.scale * t;
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale, this.scale * this.nodeScale, 1));
};
Object.defineProperty(e.prototype, "startActName", {
get: function() {
return this._startActName;
},
set: function(t) {
this._startActName = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.update = function() {
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
return r([ h ], e);
}(p.PlayerBase);
o.FashionPlayer = u;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../utils/MadConst": "MadConst",
"../../../utils/SpineUtils": "SpineUtils",
"./PlayerBase": "PlayerBase"
} ],