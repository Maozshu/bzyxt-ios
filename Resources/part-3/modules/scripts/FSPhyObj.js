FSPhyObj: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "873ad9KReFPaZkuVs+Hy8jQ", "FSPhyObj");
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
o.FSPhyObj = void 0;
var a = t("../../../core/events/CustomEvent"), s = t("../../../utils/CollisionGroup"), l = t("../../../utils/EvName"), c = t("../FSSettings"), p = t("./Wall"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.onTheFloor = !1;
e.ignorePhysics = !1;
e.vx = 0;
e.vy = 0;
e.gravity = -2e3;
e.friction = 0;
e.p = cc.v3();
e.out = cc.v3();
e.collider = null;
e.preAABB = cc.rect();
e.contacts = [];
return e;
}
e.prototype.sleep = function(t) {
this.ignorePhysics = t;
};
e.prototype.onLoad = function() {
this.collider = this.getComponent(cc.BoxCollider);
};
e.prototype.step = function(t) {
var e = this.collider.world.aabb;
this.preAABB.x = e.x;
this.preAABB.y = e.y;
this.preAABB.width = e.width;
this.preAABB.height = e.height;
if (!this.ignorePhysics) {
if (this.onTheFloor && 0 !== this.vx) {
var o = this.vx;
this.vx += (this.vx > 0 ? -this.friction : this.friction) * t;
this.vx * o <= 0 && (this.vx = 0);
}
this.onTheFloor || (this.vy += this.gravity * t);
var i = this.node.parent;
i.getPosition(this.out);
this.out.x += this.vx * t;
this.out.y += this.vy * t;
this.out.x < c.FSSettings.left ? this.out.x = c.FSSettings.left : this.out.x > c.FSSettings.right && (this.out.x = c.FSSettings.right);
this.out.y < c.FSSettings.bottom && (this.out.y = c.FSSettings.bottom);
i.setPosition(this.out);
}
};
e.prototype.lateUpdate = function() {};
e.prototype.onCollisionEnter = function(t, e) {
var o = t.node.group;
if (o === s.CollisionGroup.wall) this.checkOnWalls(t); else if (o === s.CollisionGroup.platform) {
var i, n, r = this.preAABB, a = r.clone(), l = e.world.aabb, c = t.world.aabb, p = i = l.x + .5 * l.width, h = n = l.yMin;
a.y = l.y;
if (cc.Intersection.rectRect(a, c) && l.y < r.y) {
h = c.yMax;
this.land(t);
this.vy = 0;
}
var u = p - i, f = h - n;
this.node.parent.getPosition(this.p);
this.node.parent.setPosition(this.p.x + u, this.p.y + f);
}
this.contacts.push(t);
};
e.prototype.onCollisionStay = function(t) {
var e = this.collider.world.aabb, o = t.node.group;
if (o === s.CollisionGroup.wall) this.checkOnWalls(t); else if (o === s.CollisionGroup.platform && this.onTheFloor) {
var i = e.yMin, n = t.world.aabb.yMax;
this.node.parent.getPosition(this.p);
this.p.y += n - i;
this.node.parent.setPosition(this.p);
}
};
e.prototype.checkOnWalls = function(t) {
var e, o, i = t.getComponent(p.Wall).type, n = this.collider.world.aabb, r = t.world.aabb, a = .5 * n.width, s = e = n.x + a, l = o = n.yMin;
if (i === p.WallType.Left) {
s = r.xMax + a;
this.vx < 0 && (this.vx = 0);
} else if (i === p.WallType.Right) {
s = r.xMin - a;
this.vx > 0 && (this.vx = 0);
} else if (i === p.WallType.Bottom) {
l = r.yMax;
this.vy < 0 && (this.vy = 0);
this.onTheFloor || this.land(t);
} else if (i === p.WallType.Top) {
l = r.yMin;
o = n.yMax;
this.vy > 0 && (this.vy = 0);
}
var c = s - e, h = l - o;
this.node.parent.getPosition(this.p);
this.node.parent.setPosition(this.p.x + c, this.p.y + h);
n.x += c;
n.y += h;
};
e.prototype.onCollisionExit = function(t) {
var e = t.node.group;
e === s.CollisionGroup.wall ? t.getComponent(p.Wall).type === p.WallType.Bottom && this.takeOff() : e === s.CollisionGroup.platform && this.onTheFloor && this.takeOff();
var o = this.contacts.indexOf(t);
o >= 0 && this.contacts.splice(o, 1);
};
e.prototype.land = function(t) {
if (!this.onTheFloor) {
this.vx = 0;
this.vy = 0;
this.onTheFloor = !0;
var e = new a.CustomEvent(l.EvName.OBJ_LANDED, !0), o = .5 * t.size.width, i = t.node.parent.convertToWorldSpaceAR(t.node.position);
e.data = {
middlePos: i,
halfW: o
};
this.node.dispatchEvent(e);
}
};
e.prototype.takeOff = function() {
if (this.onTheFloor) {
this.onTheFloor = !1;
this.node.dispatchEvent(new cc.Event(l.EvName.OBJ_TAKEOFF, !0));
}
};
return r([ h ], e);
}(cc.Component);
o.FSPhyObj = u;
cc._RF.pop();
}, {
"../../../core/events/CustomEvent": "CustomEvent",
"../../../utils/CollisionGroup": "CollisionGroup",
"../../../utils/EvName": "EvName",
"../FSSettings": "FSSettings",
"./Wall": "Wall"
} ],