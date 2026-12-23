TransferNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4ac304rNlRCoqtib94E7hrG", "TransferNpc");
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
o.TransferNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/Npc"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setNpcScale(1);
};
e.prototype.getImagePng = function() {
return "npcs/" + this._npcData.picture;
};
e.prototype.reaction = function() {
for (var t = this._npcData.title, e = this._npcData.option.split(","), o = {}, i = 1; i < 4; i++) {
var s = this._npcData["end" + i];
"0" != s && (o[i] = s);
}
c.default.prefabs.load("activeUI/transferAction/TransferToMapUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
n.getComponent("TransferToMapUI").setData({
title: t,
optionAy: e,
transferAy: o
});
r.PopUpMgr.addPopUp(n, p.LayerMgr.popUpLayer, r.Modal.Transparent, !0);
});
};
return n([ l ], e);
}(a.Npc);
o.TransferNpc = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0
} ],