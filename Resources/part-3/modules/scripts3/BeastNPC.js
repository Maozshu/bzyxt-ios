BeastNPC: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4b37dDmfs5ODrL49YoJqzTT", "BeastNPC");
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
o.BeastNPC = o.BeastStateEnum = void 0;
var r, a = t("../../../scripts/gamescenes/objects/TouchableObj"), c = t("../../../scripts/gamescenes/objects/components/Runner"), p = t("../../../scripts/utils/EvName"), l = t("../../../scripts/utils/LayerMask"), h = t("../../../scripts/utils/MadUtilsTS"), u = t("../../model3/NewYearBombModel");
(function(t) {
t[t.WALK = 1] = "WALK";
t[t.IDLE = 2] = "IDLE";
t[t.SHOCKED = 3] = "SHOCKED";
t[t.COMA = 4] = "COMA";
})(r = o.BeastStateEnum || (o.BeastStateEnum = {}));
var d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isShowing = !1;
e._state = 1;
e.spineNode = null;
e.animCom = null;
e.type = 0;
e.trueScale = 0;
e.scale = 0;
e.step = 0;
e.moveEnd = !0;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this._state = r.IDLE;
this.spineNode = new cc.Node();
h.MadUtilsTS.changeLayerFor(this.spineNode, l.LayerMask.map);
this.spineNode.setAnchorPoint(.5, .5);
this.spineNode.addComponent(sp.Skeleton).premultipliedAlpha = !1;
this.node.addChild(this.spineNode);
this.updateBeastModel();
this.node.on(p.EvName.DIRECTION_CHANGED, function() {
t.updateDirection();
});
};
e.prototype.doWalkState = function() {
if (this.animCom && this._state != r.WALK) {
this._state = r.WALK;
this.animCom.setAnimation(0, "walk", !0);
this.updateBeastModel();
this.isShowing = !0;
this.getComponent(c.Runner).resume();
}
};
e.prototype.doIdleState = function() {
if (this.animCom && this._state != r.IDLE) {
this.getComponent(c.Runner).pause();
this._state = r.IDLE;
this.animCom.setAnimation(0, "stand", !0);
}
};
e.prototype.doInjuredState = function() {
if (this.animCom && this._state != r.SHOCKED) {
this.getComponent(c.Runner).pause();
this._state = r.SHOCKED;
this.animCom.setAnimation(0, "jingxia", !0);
}
};
e.prototype.doComaState = function() {
if (this.animCom && this._state != r.COMA) {
this.getComponent(c.Runner).pause();
this._state = r.COMA;
this.animCom.setAnimation(0, "hunmi", !0);
}
};
e.prototype.updateBeastModel = function() {
var t = this, e = u.NewYearBombModel.getSnowInfo();
this.scale;
this.scale = e.modelsize / 100 * .5;
if (e.type != this.type) {
this.trueScale = 1;
this.type = e.type;
cc.assetManager.getBundle("active").load("nianshou/zhuniankuaile2", sp.SkeletonData, function(e, o) {
var i = t.spineNode.getComponent(sp.Skeleton);
i.skeletonData = o;
i.setAnimation(0, "stand", !0);
t.spineNode.scale = t.scale;
t.animCom = i;
t.isShowing = !0;
t.doMove();
});
} else this.scale;
this.updateDirection();
};
e.prototype.updateDirection = function() {
this.getComponent(c.Runner).direction == c.Direction.LEFT ? this.spineNode.setScale(this.scale, this.scale) : this.spineNode.setScale(-this.scale, this.scale);
};
e.prototype.doMove = function() {
var t = this;
if (this.moveEnd) {
this.moveEnd = !1;
this.step++;
var e = [ [ 716, 1110 ], [ 482, 1190 ], [ 958, 1140 ] ];
this.step >= e.length && (this.step = 0);
var o = this.getComponent(c.Runner), i = e[this.step];
o.ezHeadTo(i[0], i[1]).then(function() {
t.moveEnd = !0;
t.doMove();
});
}
};
return n([ d ], e);
}(a.TouchableObj);
o.BeastNPC = g;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/NewYearBombModel": "NewYearBombModel"
} ],