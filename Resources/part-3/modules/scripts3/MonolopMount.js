MonolopMount: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20723+Mu79HJ7DsY1mPj5rU", "MonolopMount");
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
o.MonolopMount = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/utils/MadConst"), c = t("../../../../scripts/gamescenes/objects/TouchableObj"), p = t("./MonoplyStateMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.armatureNode = null;
e.skeleton = null;
e.actName = "";
e.roleData = {};
e.n2ch = !1;
e.scale = a.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e.mountID = 1001;
e.startActName = "qi_stand_F";
e.isOnScene = 0;
e.anima = "";
e.isShop = !1;
e.scaleXX = 1;
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine1");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
};
e.prototype.start = function() {
this.setPlayer();
};
e.prototype.setPlayer = function() {
this.armatureNode.active = !0;
this.armatureNode.setScale(cc.v3(this.scale * this.scaleXX, this.scale, 1));
var t = p.MonoplyState.getNormalRoleData();
this.refreshDisplay(t);
};
e.prototype.refreshDisplay = function(t) {
var e, o = this.getComponent("MountCostumes"), i = (r.getItem(this.mountID, "mount"), 
r.getItem(this.mountID, "mount")[this.startActName].split(","));
e = i.length > 1 && t.sex ? i[1] : i[0];
o.refreshABDisplay(e, this.mountID, t.sex, t.coat, t.fashi, t.weapnDisplayID, t.faceStr, t.head, t.sexState, t.weaponskinId);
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
e.prototype.setScale = function(t, e) {
this.armatureNode.setScale(cc.v3(t * this.scale * this.nodeScale, e * this.scale * this.nodeScale, 1));
};
e.prototype.setActionState = function(t) {
this.actName = t;
var e = this.armatureNode.getComponent(sp.Skeleton), o = r.getItem(this.mountID, "mount");
if (o) {
var i, s = p.MonoplyState.getNormalRoleData(), n = o[t].split(",");
i = n.length > 1 && s.sex ? n[1] : n[0];
e.setAnimation(0, i, !0);
} else e.setAnimation(0, t, !0);
};
e.prototype.showDriverAction = function(t) {
var e = "qi_stand_F";
if (1 == t) {
this.setScale(1, 1);
e = "qi_run_B";
} else if (2 == t) {
this.setScale(1, 1);
e = "qi_run_F1";
} else if (3 == t) {
this.setScale(1, 1);
e = "qi_run_F2";
} else if (4 == t) {
this.setScale(-1, 1);
e = "qi_run_F2";
}
cc.log("------animStr--tag-" + e + t.toString());
this.actName != e && this.setActionState(e);
};
return n([ l ], e);
}(c.TouchableObj);
o.MonolopMount = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../../scripts/utils/MadConst": void 0,
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],