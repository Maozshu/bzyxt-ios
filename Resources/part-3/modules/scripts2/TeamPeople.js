TeamPeople: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e042dHzR9Fpo+y6HAgld6o", "TeamPeople");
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
o.TeamPeople = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gamescenes/objects/components/Costumes"), c = t("../../../scripts/utils/MadUtilsTS"), l = t("../../../scripts/utils/MadConst"), p = t("../../../scripts/gamescenes/objects/components/PStater"), h = t("../../../scripts/utils/SpineUtils"), d = t("../../../scripts/gamescenes/objects/roles/PlayerBase"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.fashion = null;
e.scale = l.madConst.AVATAR_SCALE;
e.n2ch = !0;
e.roleData = {};
e.target = null;
e.slotId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.fashion = this.node.getChildByName("fashion1");
this.nonPic.active = !1;
};
e.prototype.start = function() {
this.setPlayer();
var t = this.getComponent("PlayerTitle");
t && t.showRoleBaseUI(this.roleData);
this.setFashionAnim(this.roleData.fashionEffect, this.roleData.sex);
this.addFashionBAnim(this.roleData.sex, this.roleData.backOrnament);
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
};
e.prototype.touchedStartFunc = function() {};
e.prototype.stop = function() {
this.getComponent(p.PStater).state = p.State.STATE_IDLE;
};
e.prototype.refreshLook = function(t, e, o, i) {
void 0 === e && (e = !0);
void 0 === o && (o = "stand_F");
this.target = i;
var s = t.sex, n = t.face, l = t.fashi, h = t.coat, d = t.head, u = t.sexState, g = (r.face[n].face, 
t.equip), f = r.getItem(t.school + 1, "schooluniform");
0 == l && (l = f.uniform1);
0 == h && (h = f.uniform2);
g > 0 && (g = r.getItem(g, "item").equip);
this.getComponent(p.PStater).state == p.State.STATE_MOVE && (o = "walk_F2");
var m = this.getComponent(a.Costumes), v = c.MadUtilsTS.getAppearanceValueImage(u, t.age, n, t);
m.refreshDisplay(s, h, l, g, v, d, u, t.weaponskinId, o);
this.roleData = t;
};
e.prototype.setAnimation = function(t, e) {
void 0 === e && (e = !0);
this.skeleton.setAnimation(0, t, e);
};
e.prototype.setPlayerOnlineState = function(t) {
var e = this.getComponent(p.PStater);
0 != t.Online && 1 == t.Ready ? e.state = p.State.STATE_MOVE : e.state = p.State.STATE_IDLE;
this.n2ch = !0;
};
e.prototype.playAnim = function() {
var t = this.getComponent(p.PStater), e = "stand_F", o = this.armatureNode.getComponent(sp.Skeleton);
t.state == p.State.STATE_IDLE ? e = "stand_F" : t.state == p.State.STATE_MOVE && (e = "walk_F2");
o.setAnimation(0, e, !0);
this.onRoleAnimCh();
};
e.prototype.getRoleId = function() {
return this.roleData.roleId;
};
e.prototype.setSloltID = function(t) {
this.slotId = t;
};
e.prototype.getSlotId = function() {
return this.slotId;
};
e.prototype.setFashionAnim = function(t, e) {
var o = this, i = 0 === e ? "boy/" : "girl/", s = r.getItem(t, "fashionall");
if (s) {
var n = s.effect;
if (n && "0" != n) {
var a = n.split("|");
if (a.length > 0) for (var c = 0; c < a.length; c++) {
var l = "effect/" + i + a[c].split(",")[1];
this.fashion.active = !0;
h.SpineUtils.setSkeletonData(this.fashion, l, function() {
o.fashion.getComponent(sp.Skeleton).setAnimation(0, "long_stand", !0);
}, cc.assetManager.getBundle("fashion"));
}
} else this.fashion.active = !1;
}
};
e.prototype.update = function() {
if (this.n2ch) {
this.n2ch = !1;
this.playAnim();
}
this.updateFashionB(this.armatureNode.scaleX, this.skeleton.findBone("shenti2"));
};
return n([ u ], e);
}(d.PlayerBase);
o.TeamPeople = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/components/Costumes": void 0,
"../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../scripts/gamescenes/objects/roles/PlayerBase": void 0,
"../../../scripts/utils/MadConst": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../../scripts/utils/SpineUtils": void 0
} ],