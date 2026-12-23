JigsawTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "18078cApa1Gnr6whUjfKQtO", "JigsawTaskUI");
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
o.JigsawTaskUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/jigsaw/JigsawTaskUI";
e.layout1 = null;
e.item = null;
e.layout2 = null;
e.btnClose = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.loadItems();
};
e.prototype.onClickClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
var t = c.getTable("anniversary_jigsaw_task");
for (var e in t) {
var o = t[e], i = cc.instantiate(this.item);
i.getComponent("JigsawTaskItem").setData(parseInt(e));
1 == o.type || 7 == o.type ? this.layout1.addChild(i) : this.layout2.addChild(i);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ h(cc.Node) ], e.prototype, "layout1", void 0);
n([ h(cc.Node) ], e.prototype, "item", void 0);
n([ h(cc.Node) ], e.prototype, "layout2", void 0);
n([ h(cc.Node) ], e.prototype, "btnClose", void 0);
return n([ l ], e);
}(r.UIComponent);
o.JigsawTaskUI = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],