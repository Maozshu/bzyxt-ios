FusionSelectAttrUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "19207NmaepJ4a5vCAPoIfTG", "FusionSelectAttrUI");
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
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/core/events/MessageCenter"), c = t("../../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../../scripts/mgrs/LocalStorageMgr"), u = t("../../../../utils3/EvName3"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/selectCrystal/SelectCrystalAttrUI";
e.content = null;
e.item = null;
e.finBtn = null;
e.attrs = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = h.LocalStorageMgr.getItem("fusionExcludes");
this.attrs = e ? e.concat() : [];
this.getPathByNode("bg/title").getComponent(cc.Label).string = p.getText(6013356);
this.content = this.getPathByNode("bg/scrollview/view/content");
this.item = this.getPathByNode("bg/scrollview/view/content/item");
this.finBtn = this.getPathByNode("bg/btnSure");
this.item.removeFromParent(!1);
this.addButtonListen(this.finBtn, this, this.onClickFinish);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.getSelectedattrs = function() {
for (var t = [], e = 0; e < this.content.children.length; e++) {
var o = this.content.children[e].getComponentInChildren(cc.Toggle);
o.isChecked && t.push(parseInt(o.checkEvents[0].customEventData));
}
return t;
};
e.prototype.onClickFinish = function() {
this.attrs.length > 0 ? h.LocalStorageMgr.setItem("fusionExcludes", this.attrs) : h.LocalStorageMgr.removeItem("fusionExcludes");
a.MessageCenter.dispatch(u.EvName3.SELECT_CRYSTAL_ATTR);
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
var t = this, e = c.getTable("gemattribute"), o = new Set(), i = [ 2425, 2627, 2829 ];
for (var s in e) {
var n = e[s];
if (n.filter > 0) {
var r = n.attribute;
if (i.indexOf(r) >= 0) {
var a = "" + r, l = parseInt(a.slice(0, 2)), h = parseInt(a.slice(2));
o.add(l);
o.add(h);
} else 3001 == r ? o.add(9) : o.add(r);
}
}
o.forEach(function(e) {
var o = c.getItem(e, "setattributes"), i = cc.instantiate(t.item);
i.getChildByName("name").getComponent(cc.Label).string = p.getText(o.name);
var s = i.getComponentInChildren(cc.Toggle);
t.addToggleEvent(s, e);
s.isChecked = t.attrs.indexOf("" + e) >= 0;
t.content.addChild(i);
});
};
e.prototype.addToggleEvent = function(t, e) {
t.checkEvents.length = 0;
t.checkMark = t.node.getChildByName("checkmark1").getComponent(cc.Sprite);
var o = new cc.Component.EventHandler();
o.component = "FusionSelectAttrUI";
o.handler = "onToggle";
o.target = this.node;
o.customEventData = "" + e;
t.checkEvents.push(o);
};
e.prototype.onToggle = function(t, e) {
var o = this.attrs.indexOf(e);
t.isChecked && o < 0 ? this.attrs.push(e) : !t.isChecked && o >= 0 && this.attrs.splice(o, 1);
};
return n([ d ], e);
}(r.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../utils3/EvName3": "EvName3"
} ],