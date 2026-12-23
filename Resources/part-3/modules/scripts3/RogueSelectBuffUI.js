RogueSelectBuffUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ca4d5MZtZROuKemdBWujtf4", "RogueSelectBuffUI");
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
o.RogueSelectBuffUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../model3/RogueModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../mgrs3/RogueMgr"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/floorBuff/RogueSelectBuffUI";
e.layout = null;
e.item = null;
e.des = null;
e.btn = null;
e.selectIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.des = this.getPathByNode("UINode/des").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickBtn);
this.loadItems();
};
e.prototype.onClickBtn = function() {
c.RogueModel.selectBuff(this.selectIndex);
h.RogueMgr.showAllPop();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
var t = this;
this.layout.destroyAllChildren();
c.RogueModel.floorBuffIds.forEach(function(e, o) {
var i = cc.instantiate(t.item);
t.setItem(i, e, o);
t.layout.addChild(i);
});
};
e.prototype.setItem = function(t, e, o) {
this.addButtonListen(t, this, this.onClickItem, o);
var i = l.getItem(e, "rogue_floorbuff");
this.setSpriteFrameName(t.getChildByName("icon"), "ui/rogue/floorbuff", i.icon);
t.getChildByName("name").getComponent(cc.Label).string = p.getText(i.name);
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1;
this.selectIndex = e;
this.layout.children.forEach(function(t, o) {
t.getChildByName("check").active = o == e;
});
var o = c.RogueModel.floorBuffIds[e], i = l.getItem(o, "rogue_floorbuff");
this.des.string = p.getText(i.description);
this.btn.active = !0;
};
n([ g(cc.Node) ], e.prototype, "layout", void 0);
n([ g(cc.Node) ], e.prototype, "item", void 0);
n([ g(cc.Node) ], e.prototype, "btn", void 0);
return n([ d ], e);
}(a.UIComponent);
o.RogueSelectBuffUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel"
} ],