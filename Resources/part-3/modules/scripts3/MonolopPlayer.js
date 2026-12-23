MonolopPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3900emYESFNTJHZWMYbsZEI", "MonolopPlayer");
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
o.MonolopPlayer = void 0;
var r = t("../../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../../scripts/utils/MadConst"), c = t("../../../../scripts/gamescenes/objects/components/PStater"), p = t("../../../../scripts/gamescenes/objects/components/Runner"), l = t("./MonoplyStateMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.armatureNode = null;
e.nonPic = null;
e.skeleton = null;
e.scale = a.madConst.AVATAR_SCALE;
e.nodeScale = 1;
e._startActName = "stand_F";
e.scaleXX = 1;
return e;
}
e.prototype.onLoad = function() {
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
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
this.armatureNode.setScale(cc.v3(this.scale * this.nodeScale * this.scaleXX, this.scale * this.nodeScale, 1));
var t = l.MonoplyState.getNormalRoleData();
this.changeModelPlayer(t);
};
e.prototype.changeModelPlayer = function(t, e) {
void 0 === e && (e = null);
var o = this.getComponent("Costumes");
o.hash = "";
o.refreshDisplay(t.sex, t.coat, t.fashi, t.equip, t.faceStr, t.head, t.sexState, t.weaponskinId, this._startActName, e);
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
e.prototype.playAnim = function(t) {
this.armatureNode.getComponent(sp.Skeleton).setAnimation(0, t, !0);
};
e.prototype.setState = function(t, e) {
var o = "stand_F";
t == c.State.STATE_IDLE ? o = e == p.Direction.UP_LEFT || e == p.Direction.UP_RIGHT ? "stand_B" : "stand_F" : t == c.State.STATE_MOVE && (e == p.Direction.UP || e == p.Direction.DOWN ? o = "walk_B" : e != p.Direction.RIGHT && e != p.Direction.LEFT || (o = "walk_F2"));
this.playAnim(o);
};
e.prototype.setScale = function(t, e) {
this.armatureNode.setScale(cc.v3(t * this.scale * this.nodeScale, e * this.scale * this.nodeScale, 1));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.removeEventListeners();
};
e.prototype.showDriverAction = function(t) {
var e = "stand_F";
if (1 == t) {
this.setScale(1, 1);
e = "walk_B";
} else if (2 == t) {
this.setScale(1, 1);
e = "walk_F1";
} else if (3 == t) {
e = "walk_F2";
this.setScale(1, 1);
} else if (4 == t) {
e = "walk_F1";
this.setScale(-1, 1);
}
cc.log("player === " + e + "  tag == " + t);
if (this.startActName != e) {
this.startActName = e;
this.playAnim(e);
}
};
return n([ h ], e);
}(r.TouchableObj);
o.MonolopPlayer = u;
cc._RF.pop();
}, {
"../../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../../scripts/gamescenes/objects/components/PStater": void 0,
"../../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../../scripts/utils/MadConst": void 0,
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],