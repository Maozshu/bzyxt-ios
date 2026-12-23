RewardCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "62498azVbpCBY8K90Ibq/Ii", "RewardCellRender");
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
o.RewardCellRender = void 0;
var r = cc._decorator, a = r.ccclass, c = r.property, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.lock = null;
e.data = null;
e.resList = [];
return e;
}
e.prototype.setData = function(t, e, o) {
void 0 === e && (e = !0);
this.data = t;
this.icon.spriteFrame = o && e ? o : this.lock;
};
e.prototype.removeMaskIcon = function() {
this.setData(this.data, !0);
};
n([ c(cc.Sprite) ], e.prototype, "icon", void 0);
n([ c(cc.SpriteFrame) ], e.prototype, "lock", void 0);
return n([ a ], e);
}(cc.Component);
o.RewardCellRender = l;
cc._RF.pop();
}, {} ],