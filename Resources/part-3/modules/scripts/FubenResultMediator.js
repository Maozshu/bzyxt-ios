FubenResultMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6ca0fBWOkhFILzsw0jnb4zn", "FubenResultMediator");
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
o.FubenResultMediator = void 0;
var a = t("../../../core/ui/mgrs/PopUpMgr"), s = t("../../../mgrs/BundleMgr"), l = t("../../../models/CopyFightModel"), c = t("../../uicomponents/UIComponent"), p = cc._decorator, h = p.ccclass, u = p.property, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.description = null;
e.resultSprite = null;
e.opponentName = null;
e.numRounds = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.once(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
a.PopUpMgr.removePopUp(e.node);
}, this);
};
e.prototype.setResult = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
s.default.prefabs.release("BattleResultUI/fubenBattle", cc.Prefab);
l.CopyFightModel.showOtherRewardItem();
};
r([ u(cc.Label) ], e.prototype, "title", void 0);
r([ u(cc.Label) ], e.prototype, "description", void 0);
r([ u(cc.Sprite) ], e.prototype, "resultSprite", void 0);
r([ u(cc.Label) ], e.prototype, "opponentName", void 0);
r([ u(cc.Label) ], e.prototype, "numRounds", void 0);
return r([ h ], e);
}(c.UIComponent);
o.FubenResultMediator = f;
cc._RF.pop();
}, {
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../models/CopyFightModel": "CopyFightModel",
"../../uicomponents/UIComponent": "UIComponent"
} ],