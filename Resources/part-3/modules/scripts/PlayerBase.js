PlayerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "690dcTg2PJKZpyd/BZEe6Bp", "PlayerBase");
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
o.PlayerBase = void 0;
var a = t("../TouchableObj"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../utils/SpineUtils"), c = t("../components/PStater"), p = t("../components/Runner"), h = t("../../../models/TowerModel"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.animBName = "stand_F";
e.mountID = 0;
e.fashionB = null;
e.fashionBId = 0;
e.fSk = null;
e._outP = cc.v3();
return e;
}
e.prototype.onLoad = function() {
this.fashionB = this.node.getChildByName("fashionB");
if (this.fashionB) {
this.fSk = this.fashionB.getComponent(sp.Skeleton);
this.fashionB.active = !1;
}
};
e.prototype.addFashionBAnim = function(t, e, o) {
var i = this;
if (this.fashionB) {
o && (this.animBName = o);
var n = s.getItem(e, "Cosmetic");
if (e > 0 && n) {
this.fashionBId = e;
this.fashionB.active = !0;
var r = "effect/" + (0 === t ? "boy/" : "girl/") + n.res;
l.SpineUtils.setSkeletonData(this.fashionB, r, function() {
i.fashionB.active = !0;
i.changeAnim(i.animBName);
}, cc.assetManager.getBundle("fashion"));
} else this.cleanBAnim();
}
};
e.prototype.onRoleAnimCh = function() {
this.updateFBAnim();
};
e.prototype.updateFBAnim = function() {
if (this.fashionBId <= 0) return !1;
var t = this._getAnim();
this.changeAnim(t);
return !0;
};
e.prototype.updateFashionB = function(t, e) {
var o;
if (!(this.fashionBId <= 0) && e) {
var i = Math.abs(t);
this.fashionB.setScale(1017 == this.mountID ? -t : t, i);
var n = s.getItem(this.fashionBId, "Cosmetic"), r = 0, a = 0;
if (n.location && n.location.length >= 2) {
r = (t > 0 ? 1 : -1) * n.location[0];
a = n.location[1];
}
var l = null === (o = n[this.animBName]) || void 0 === o ? void 0 : o.split(",");
l && l.length > 1 && (a += +l[1]);
this.fashionB.getPosition(this._outP);
this._outP.x = e.worldX * t + r;
this._outP.y = e.worldY * i + a;
this.fashionB.setPosition(this._outP);
}
};
e.prototype.cleanBAnim = function() {
if (!(this.fashionBId <= 0)) {
this.fashionB.active = !1;
if (this.fSk.skeletonData) {
this.fashionBId = 0;
this.fSk.clearTracks();
this.fSk.skeletonData = null;
l.SpineUtils.clearSkeletonData(this.fashionB);
}
}
};
e.prototype._getAnim = function() {
var t = "stand_F", e = this.getComponent(c.PStater), o = this.getComponent(p.Runner);
if (e.state == c.State.STATE_IDLE) t = o.direction != p.Direction.UP_LEFT && o.direction != p.Direction.UP_RIGHT || 1017 == this.mountID ? "stand_F" : "stand_B"; else if (e.state == c.State.STATE_MOVE) {
1 == h.TowerModel.challeageState && (o.running = 1);
if (o.direction == p.Direction.UP_LEFT || o.direction == p.Direction.UP_RIGHT) {
t = 0 == o.running ? "walk_B" : "run_B";
0 == o.running && o.runState && (t = "fastwalk_B");
} else if (o.direction == p.Direction.RIGHT || o.direction == p.Direction.LEFT) {
t = 0 == o.running ? "walk_F2" : "run_F2";
0 == o.running && o.runState ? t = "fastwalk_side" : 1 == o.running && o.runState && (t = "run_ce");
} else if (o.direction == p.Direction.DOWN_LEFT || o.direction == p.Direction.DOWN_RIGHT) {
t = 0 == o.running ? "walk_F1" : "run_F1";
0 == o.running && o.runState && (t = "fastwalk_F1");
}
} else e.state == c.State.STATE_STUDY && (t = "dazuo");
return t;
};
e.prototype.changeAnim = function(t) {
this.animBName = t;
if (this.fashionB) {
var e = t.indexOf("_B") >= 0;
1017 == this.mountID && (e = !e);
e ? this.fashionB.setSiblingIndex(3) : this.fashionB.setSiblingIndex(0);
if (this.fSk.skeletonData) {
var o = s.getItem(this.fashionBId, "Cosmetic")[t].split(",")[0];
this.fSk.setAnimation(0, o, !0);
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.cleanBAnim();
};
return r([ u ], e);
}(a.TouchableObj);
o.PlayerBase = f;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/TowerModel": "TowerModel",
"../../../utils/SpineUtils": "SpineUtils",
"../TouchableObj": "TouchableObj",
"../components/PStater": "PStater",
"../components/Runner": "Runner"
} ],