PartnerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9fbexMoGtCkqYWpBfELSYW", "PartnerBase");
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
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/utils/MadConst"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/mgrs/GSceneMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nonPic = null;
e.animNode = null;
e.skeleton = null;
e._animName = "stand";
e.scale = c.madConst.NPC_SCALE;
e._partnerId = 0;
e.n2ch = !1;
return e;
}
Object.defineProperty(e.prototype, "partnerId", {
get: function() {
return this._partnerId;
},
set: function(t) {
this._partnerId = t;
this.n2ch = !0;
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
a.default.prefabs.get("PartnerAvatar").addRef();
this.nonPic = this.node.getChildByName("non");
this.animNode = this.node.getChildByName("spine");
this.skeleton = this.animNode.getComponent(sp.Skeleton);
this.nonPic.active = !1;
this.initSkeleton();
};
e.prototype.changeParterId = function(t) {
this.partnerId = t;
this.initSkeleton();
};
e.prototype.initSkeleton = function() {
var t = this;
1e3 != l.GSceneMgr.curSceneID && 5e3 != l.GSceneMgr.curSceneID || (this.scale = .8 * c.madConst.NPC_SCALE);
var e = p.getItem(this.partnerId, "Friend");
if (e) {
var o = e.model;
this.addSpineAction(this.animNode, "friend/" + o, this.scale, this._animName, void 0, a.default.avatars, !0, function() {
t.nonPic.active = !1;
t.setAnimation(t._animName);
});
}
};
e.prototype.setAnimation = function(t) {
this._animName = t;
this.skeleton && this.skeleton.skeletonData && this.skeleton.setAnimation(0, t, !0);
};
e.prototype.onDestroy = function() {
a.default.prefabs.get("PartnerAvatar").decRef();
};
return n([ h ], e);
}(r.TouchableObj);
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/utils/MadConst": void 0
} ],