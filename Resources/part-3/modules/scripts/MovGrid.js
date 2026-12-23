MovGrid: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5c75f3JdNxJ8KVbjUFyZuTY", "MovGrid");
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
o.MovGrid = void 0;
var a = t("../../core/events/CustomEvent"), s = t("../../utils/EvName"), l = t("./MpBattleUtils"), c = cc._decorator, p = c.ccclass, h = c.property, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selection = null;
e.gridLayer = null;
e.out1 = cc.v3();
e.out2 = cc.v3();
e.p2 = cc.v2();
e.camera = null;
e.myX = 0;
e.myY = 0;
return e;
}
e.prototype.onLoad = function() {
var t = this, e = cc.find("Canvas/Main Camera");
this.camera = null == e ? void 0 : e.getComponent(cc.Camera);
this.node.on(cc.Node.EventType.TOUCH_START, function(e) {
e.stopPropagation();
var o = e.getLocation();
t.moveSelection(o);
}, this);
this.node.on(cc.Node.EventType.TOUCH_MOVE, function(e) {
e.stopPropagation();
var o = e.getLocation();
t.moveSelection(o);
}, this);
this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.selection.active = !1;
var o = e.getLocation(), i = t.getTouchGrid(o, t.p2), n = l.MpBattleUtils.toGrid(t.myX, t.myY), r = {
valid: !0
};
(i.x < 2 || i.x > 5 || i.y < 0 || i.y > 3 || i.x === n.x && i.y === n.y) && (r.valid = !1);
r.valid && (r.pos = cc.v2(5 - i.x, 3 - i.y));
var c = new a.CustomEvent(s.EvName.GRID_SELECTED, !0);
c.data = r;
t.node.dispatchEvent(c);
}, this);
};
e.prototype.onDestroy = function() {
this.node.targetOff(this);
};
e.prototype.setMyPosition = function(t, e) {
this.myX = t;
this.myY = e;
};
e.prototype.moveSelection = function(t) {
var e = this.getTouchGrid(t, this.p2);
e.x < 2 && (e.x = 2);
e.x > 5 && (e.x = 5);
e.y < 0 && (e.y = 0);
e.y > 3 && (e.y = 3);
this.selection.active = !0;
l.MpBattleUtils.toPixels(this.p2.x, this.p2.y, this.p2);
this.selection.setPosition(this.p2.x, this.p2.y);
};
e.prototype.getTouchGrid = function(t, e) {
var o = this.camera;
this.out1.x = t.x;
this.out1.y = t.y;
this.out1.z = 0;
var i = o.getScreenToWorldPoint(this.out1, this.out2);
this.gridLayer.convertToNodeSpaceAR(i, this.out1);
l.MpBattleUtils.toGrid(this.out1.x, this.out1.y, e);
return e;
};
r([ h(cc.Node) ], e.prototype, "selection", void 0);
r([ h(cc.Node) ], e.prototype, "gridLayer", void 0);
return r([ p ], e);
}(cc.Component);
o.MovGrid = u;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../utils/EvName": "EvName",
"./MpBattleUtils": "MpBattleUtils"
} ],