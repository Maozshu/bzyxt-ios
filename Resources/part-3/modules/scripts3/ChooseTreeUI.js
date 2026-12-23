ChooseTreeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a1de3lPBy1E2JIQitHhkY18", "ChooseTreeUI");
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
o.ChooseTreeUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/PlantTreeModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
var e = l.getTable("planting_active"), o = cc.assetManager.getBundle("plantTree");
for (var i in e) {
var s = e[i], n = cc.instantiate(this.item);
this.setSpriteFrame(n.getChildByName("icon"), "res/" + s.picture4, !0, null, o);
n.getChildByName("desLabel").getComponent(cc.Label).string = p.getText(s.describe);
var r = n.getChildByName("btn");
this.addButtonListen(r, this, this.onClickSelect, parseInt(i));
r.getComponentInChildren(cc.Label).string = p.getText(s.treename);
this.content.addChild(n, parseInt(i));
}
};
e.prototype.onClickSelect = function(t) {
var e = this.data;
c.PlantTreeModel.reqPlantTree(e, t.node.tag1);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
return n([ u ], e);
}(a.UIComponent);
o.ChooseTreeUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/PlantTreeModel": "PlantTreeModel"
} ],