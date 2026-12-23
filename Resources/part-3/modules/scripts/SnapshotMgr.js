SnapshotMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fdb31SzHwVMfIHltw9glnAq", "SnapshotMgr");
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
o.SnapshotMgr = void 0;
var a = t("../utils/LayerMask"), s = cc._decorator, l = s.ccclass, c = (s.property, 
function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
o = e;
e.takeSnapshot = function(t, e, o, i) {
void 0 === o && (o = 0);
void 0 === i && (i = 0);
this.p1.x = e.x + o;
this.p1.y = e.y + i;
var n = e.parent.convertToWorldSpaceAR(this.p1, this.p2), r = this.camera;
r.orthoSize = .5 * t.height;
r.node.parent.convertToNodeSpaceAR(n, this.p1);
r.node.x = this.p1.x;
r.node.y = this.p1.y;
var s = e.groupIndex;
e.groupIndex = a.LayerMask.other;
r.targetTexture = t;
r.render();
r.targetTexture = null;
e.groupIndex = s;
};
e.prototype.onLoad = function() {
o.camera = this.getComponent(cc.Camera);
};
e.prototype.onDestroy = function() {
o.camera = null;
};
var o;
e.camera = null;
e.p1 = cc.v3();
e.p2 = cc.v3();
return o = r([ l ], e);
}(cc.Component));
o.SnapshotMgr = c;
cc._RF.pop();
}, {
"../utils/LayerMask": "LayerMask"
} ],