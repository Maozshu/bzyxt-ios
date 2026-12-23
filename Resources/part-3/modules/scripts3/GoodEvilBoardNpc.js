GoodEvilBoardNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f052fQlDAdO5LYu7V51zsuK", "GoodEvilBoardNpc");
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
o.GoodEvilBoardNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/Npc"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = null;
return e;
}
e.prototype.setData = function(t) {
this._data = t;
};
e.prototype.getImagePng = function() {
return "ziyuan/jianzhu/gaoshipai";
};
e.prototype.reaction = function() {
var t = this;
c.default.prefabs.load("goodEvil/goodEvilBoard/GoodEvilBoardUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("GoodEvilBoardUI").setData(t._data);
r.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer);
});
};
return n([ l ], e);
}(a.Npc);
o.GoodEvilBoardNpc = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0
} ],