LeaderBoardObj: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "95f37vIXrFJk4keSeZ/dWiD", "LeaderBoardObj");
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
o.LeaderBoardObj = void 0;
var a = t("./Npc"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../mgrs/LayerMgr"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = null;
return e;
}
e.prototype.setData = function(t) {
this._data = t;
};
e.prototype.getData = function() {
return this._data;
};
e.prototype.getImagePng = function() {
return "ziyuan/jianzhu/gaoshipai";
};
e.prototype.reaction = function() {
var t = this;
l.default.prefabs.load("menpai/SchoolLeaderBoard", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
s.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
i.getComponent("SchoolLeaderBoard").setData(t._data);
});
};
return r([ p ], e);
}(a.Npc);
o.LeaderBoardObj = h;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"./Npc": "Npc"
} ],