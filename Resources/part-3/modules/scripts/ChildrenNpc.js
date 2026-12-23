ChildrenNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fc933OItXtBooTRZLtc5BSg", "ChildrenNpc");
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
o.ChildrenNpc = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../mgrs/BundleMgr"), l = t("../../mgrs/LayerMgr"), c = t("../../models/ChildrenModel"), p = t("../../models/MarryModel"), h = t("./Npc"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.getImagePng = function() {
var t = c.ChildrenModel.getChildData(), e = p.MarryModel.childData;
return "npcs/" + (parseInt(e.sex) > 0 ? t.model[1] : t.model[0]);
};
e.prototype.reaction = function() {
if (0 == p.MarryModel.childData.childName.length) s.default.prefabs.load("marrySystem/NameAlert", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, 2, !0);
o.addComponent("ChildNameUI");
}); else {
var t = {
npcSceneID: this.sceneID,
npcID: this._npcID,
npcData: this._npcData
}, e = this._npcData;
s.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
a.PopUpMgr.addPopUp(n, l.LayerMgr.popUpLayer, 2, !1, 1);
n.addComponent("ConvstnBoard").setNpcData(t, e);
});
}
};
return r([ u ], e);
}(h.Npc);
o.ChildrenNpc = f;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/ChildrenModel": "ChildrenModel",
"../../models/MarryModel": "MarryModel",
"./Npc": "Npc"
} ],