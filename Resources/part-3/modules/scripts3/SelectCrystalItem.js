SelectCrystalItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1bf0eYhrohNh7civPcRbC+N", "SelectCrystalItem");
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
o.SelectCrystalItem = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/core/events/MessageCenter"), c = t("../../../../model3/DemonModel"), p = t("../../../../../scripts/models/InventoryModel"), l = t("../../../../utils3/EvName3"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectBg = null;
e.btnPlace = null;
e.btnTitle = null;
e.icon = null;
e.nameLabel = null;
e.num = null;
e.lockIcon = null;
e.crystalId = 0;
e.parent = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lockIcon = this.getPathByNode("lock");
this.selectBg = this.getPathByNode("selectBg");
this.btnPlace = this.getPathByNode("selectBg/btnPlace");
this.btnTitle = this.getPathByNode("selectBg/btnPlace/Background/Label").getComponent(cc.Label);
this.icon = this.getPathByNode("icon");
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btnPlace, this, this.onClickPlace);
};
e.prototype.showItem = function(t, e, o, i) {
this.parent = t;
this.crystalId = e;
this.index = i;
this.setItemSprite(this.icon, c.DemonModel.getCrystalItemId(this.crystalId));
c.DemonModel.setCrystalNameNode(this.nameLabel, this.crystalId);
this.num.string = t.getNum(e);
this.selectBg.active = o;
};
e.prototype.setBtnTitle = function(t) {
this.btnTitle.string = t;
};
e.prototype.doSelect = function(t) {
this.selectBg.active = t;
};
e.prototype.checkLock = function(t) {
var e = p.InventoryModel.checkMateriaLocked(this.crystalId);
this.btnPlace.active = t || !e;
this.lockIcon.active = e;
};
e.prototype.onClickPlace = function() {
a.MessageCenter.dispatch(l.EvName3.PLACE_CRYSTAL, this.crystalId);
};
e.prototype.onClick = function() {
a.MessageCenter.dispatch(l.EvName3.SELECT_CRYSTAL, this.index);
};
return n([ u ], e);
}(r.UIComponent));
o.SelectCrystalItem = d;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/models/InventoryModel": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],