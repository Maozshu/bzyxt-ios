OtherNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "34b06c6sbJMvovMofrcUU8L", "OtherNode");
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
o.OtherNode = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tag1 = 0;
e.index = 0;
return e;
}
e.prototype.setData = function(t, e) {
this.tag1 = t;
this.index = e;
};
e.prototype.onCollisionEnter = function(t, e) {
if (0 == e.tag) {
this.node.active = !1;
r.MessageCenter.dispatch(a.EvName.TOWER_SWEEP_UI_SHOW_OTHER_NODE_EVENT, {
x: this.node.position.x,
y: this.node.position.y,
tag: this.tag1,
index: this.index
});
}
};
return n([ c ], e);
}(cc.Component);
o.OtherNode = l;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/utils/EvName": void 0
} ],