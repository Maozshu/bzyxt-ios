CrystalInlayItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "387een/3NdIXJEoKESL9fHU", "CrystalInlayItem");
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
o.CrystalInlayItem = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../../scripts/mgrs/BundleMgr"), p = t("../../../../../scripts/mgrs/LayerMgr"), l = t("../../../../../scripts/core/events/MessageCenter"), h = t("../../../../model3/DemonModel"), u = t("../../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../utils3/EvName3"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.nameLabel = null;
e.des = null;
e.index = 0;
e.includeTypes = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("desLay/name").getComponent(cc.Label);
this.des = this.getPathByNode("desLay/des").getComponent(cc.RichText);
this.addButtonListen(this.node, this, this.onClick);
this.refresh();
};
e.prototype.setData = function(t) {
this.data = t;
this.index = t[0];
this.includeTypes = t[1];
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(d.EvName3.CLOSE_SELECT_CRYSTAL, this.onCloseSelectCrystal, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(d.EvName3.CLOSE_SELECT_CRYSTAL, this.onCloseSelectCrystal, this);
};
e.prototype.onCloseSelectCrystal = function(t, e) {
this.index == e && this.refresh();
};
e.prototype.refresh = function() {
var t = h.DemonModel.nowCrystalIds[this.index];
if (t) {
this.setItemSprite(this.icon, h.DemonModel.getCrystalItemId(t));
h.DemonModel.setCrystalNameNode(this.nameLabel, t);
this.des.string = h.DemonModel.getCrystalAttrOrSkillDes(t);
} else {
this.nameLabel.string = u.getText(6013328);
this.nameLabel.node.color = cc.color(0, 0, 0);
this.des.string = "";
}
this.icon.active = t > 0;
};
e.prototype.onClick = function() {
var t = this.data, e = 0;
h.DemonModel.nowCrystalIds[this.index] && (e = h.DemonModel.nowCrystalIds[this.index]);
c.default.prefabs.load("shopUI/demon/selectCrystal/SelectCrystalUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.addComponent("InlaySelectCrystalUI").setData([ t[0], e, t[1] ]);
r.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer);
});
};
n([ f(cc.Node) ], e.prototype, "icon", void 0);
return n([ m ], e);
}(a.UIComponent);
o.CrystalInlayItem = y;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],