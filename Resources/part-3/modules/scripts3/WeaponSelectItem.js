WeaponSelectItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2a214V/QX5DlKl0lysOK41w", "WeaponSelectItem");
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
o.WeaponSelectItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../utils3/EvName3"), p = t("../../../scripts/models/PackageModel"), l = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.index = 0;
e.selectSpr = null;
e.nameNode = null;
e.tipNode = null;
e.skinTip = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.node, this, this.onTapCallback);
this.selectSpr = this.getPathByNode("Bg");
this.nameNode = this.getPathByNode("Bg1/TitleLabel");
this.tipNode = this.getPathByNode("Label");
this.skinTip = this.getPathByNode("Bg1/TitleLabel/skinSpri");
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.data = t;
this.index = e[0];
var i = p.PackageModel.getEquipOrItemName(this.data), s = this.nameNode.getComponent(cc.Label);
s.string = i;
this.nameNode.color = cc.color(p.PackageModel.getItemLabelColor(this.data));
var n = l.InventoryModel.getEquipmentInfo(this.data.uID);
if (n && n.weaponSkinId) {
this.nameNode.getComponent(cc.Label)._forceUpdateRenderData();
this.skinTip.active = !0;
this.skinTip.x = s.node.width / 2 + 10;
} else this.skinTip.active = !1;
var r = h.RoleBaseInfo.equipments[1];
r && r == this.data.uID ? this.tipNode.active = !0 : this.tipNode.active = !1;
};
e.prototype.onTapCallback = function() {
if (!this.selectSpr.active) {
this.selectSpr.active = !0;
a.MessageCenter.dispatch(c.EvName3.EQUIP_WEAPON_SKIN, {
target: this,
index: this.index,
name: this.nameNode.getComponent(cc.Label).string
});
}
};
e.prototype.hideBgSprite = function() {
this.selectSpr.active = !1;
};
return n([ u ], e);
}(r.UIComponent);
o.WeaponSelectItem = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../utils3/EvName3": "EvName3"
} ],