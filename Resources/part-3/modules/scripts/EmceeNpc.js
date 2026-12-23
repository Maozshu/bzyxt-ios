EmceeNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "40644yF35lANJgXo0mNnKzf", "EmceeNpc");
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
o.EmceeNpc = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../mgrs/BundleMgr"), l = t("./Npc"), c = t("../../gui/uicomponents/Alert"), p = t("../../gameconfigs/LangMgr"), h = t("../../mgrs/LayerMgr"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.reaction = function() {
var t = this;
c.default.show(p.getText("jh37"), [ {
flag: 0,
name: p.getText("jh38")
}, {
flag: 1,
name: p.getText("jh39")
} ], function(e) {
0 == e && t.showWeddingUI();
});
};
e.prototype.showWeddingUI = function() {
s.default.prefabs.load("marrySystem/hunyan", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
});
};
return r([ u ], e);
}(l.Npc);
o.EmceeNpc = f;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"./Npc": "Npc"
} ],