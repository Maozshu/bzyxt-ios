InlaySelectAttrUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6d8455Eq/VEEKV4SNB9VrLj", "InlaySelectAttrUI");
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
o.InlaySelectAttrUI = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../../scripts/core/events/MessageCenter"), p = t("../../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../model3/DemonModel"), u = t("../../../../utils3/EvName3"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/selectCrystal/SelectCrystalAttrUI";
e.content = null;
e.item = null;
e.btnSure = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("bg/scrollview/view/content");
this.item = this.getPathByNode("bg/scrollview/view/content/item");
this.btnSure = this.getPathByNode("bg/btnSure");
this.item.removeFromParent(!1);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.getSelectedAttrs = function() {
for (var t = [], e = 0; e < this.content.children.length; e++) {
var o = this.content.children[e].getComponentInChildren(cc.Toggle);
o.isChecked && t.push(parseInt(o.checkEvents[0].customEventData));
}
return t;
};
e.prototype.onClickSure = function() {
h.DemonModel.showNeedAttrs = this.getSelectedAttrs();
c.MessageCenter.dispatch(u.EvName3.SELECT_CRYSTAL_ATTR);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
var t = this, e = p.getTable("gemattribute"), o = h.DemonModel.showNeedAttrs, i = new Set(), s = [ 2425, 2627, 2829 ];
for (var n in e) {
var r = e[n];
if (r.filter > 0) {
var a = r.attribute;
if (s.indexOf(a) >= 0) {
var c = "" + a, u = parseInt(c.slice(0, 2)), d = parseInt(c.slice(2));
i.add(u);
i.add(d);
} else 3001 == a ? i.add(9) : i.add(a);
}
}
i.forEach(function(e) {
var i = p.getItem(e, "setattributes"), s = cc.instantiate(t.item);
s.getChildByName("name").getComponent(cc.Label).string = l.getText(i.name);
s.getComponentInChildren(cc.Toggle).checkEvents[0].customEventData = "" + e;
s.getComponentInChildren(cc.Toggle).isChecked = o.includes(e);
t.content.addChild(s);
});
};
return n([ g ], e);
}(a.UIComponent));
o.InlaySelectAttrUI = m;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],