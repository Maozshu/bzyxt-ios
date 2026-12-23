SectTeacherUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f4ffGmzPRJN4gQessNqgcC", "SectTeacherUI");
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
o.SectTeacherUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/GSceneMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "sectHandbook/SectTeacherUI";
e.btnClose = null;
e.content = null;
e.item = null;
e.btnBack = null;
e.btnGo = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnGo, this, this.onClickGo);
this.content.destroyAllChildren();
for (var e = a.getItem(this.data, "sectmanual").teacher.split("|"), o = 0; o < e.length; o++) {
var i = cc.instantiate(this.item);
i.getComponent("SectTeacherItem").setData(e[o]);
this.content.addChild(i);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClickGo = function() {
var t = a.getItem(this.data, "sectmanual");
p.default.prefabs.load("taskUI/TaskMapAnim", cc.Prefab, function(e, o) {
if (e) {
cc.log(e);
l.GSceneMgr.go2Scene(t.map);
} else {
var i = cc.instantiate(o);
i.addComponent("TaskMapAnim").setData(t.roadAni, function() {
l.GSceneMgr.go2Scene(t.map);
c.PopUpMgr.cleanup();
});
c.PopUpMgr.addPopUp(i);
}
});
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickClose = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ d(cc.Node) ], e.prototype, "btnClose", void 0);
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
n([ d(cc.Node) ], e.prototype, "btnBack", void 0);
n([ d(cc.Node) ], e.prototype, "btnGo", void 0);
return n([ u ], e);
}(r.UIComponent);
o.SectTeacherUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0
} ],