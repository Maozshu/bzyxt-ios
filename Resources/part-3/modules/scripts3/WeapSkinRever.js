WeapSkinRever: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20427oxzlpHvbWjO39VuKFP", "WeapSkinRever");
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
o.WeapSkinRever = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/InhertEquipModel"), l = t("../../model3/WeaponSkinModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.preSpr = null;
e.des_0 = null;
e.des_1 = null;
e.prefabName = "weaponAppearanceUI/WeapSkinRever";
e.btnLabel = null;
e.callBackFunc = null;
e.titleStr = "";
e.oldSkinSpr = null;
e.newSkinSpr = null;
e.weaponData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.newSkinSpr = this.getPathByNode("layout/oldSpr");
this.oldSkinSpr = this.getPathByNode("layout/newSpr");
var e = this.getPathByNode("layout/l_1/btn_0");
this.addButtonListen(e, this, this.onClick, 0);
e = this.getPathByNode("layout/l_1/btn_1");
this.addButtonListen(e, this, this.onClick, 1);
this.des_0 = this.getPathByNode("layout/l_0/des_0").getComponent(cc.Label);
this.btnLabel = this.getPathByNode("layout/l_1/btn_0/title_0").getComponent(cc.Label);
};
e.prototype.setData = function(t, e, o) {
this.data = t;
e.length > 0 && (this.btnLabel.string = e);
this.titleStr = o;
};
e.prototype.start = function() {
this.des_0.string = this.titleStr;
var t = c.getItem(this.data.weaponSkinId, "weaponskin");
this.setSpriteFrame(this.newSkinSpr, "weaponskin/" + t.pic, !0, function() {}, cc.assetManager.getBundle("fashion"));
var e = this.data.itemId;
p.InhertEquipModel.allInhertEquips.hasOwnProperty(this.data.uID) && (e = p.InhertEquipModel.allInhertEquips[this.data.uID]);
this.changWeapons(e);
};
e.prototype.changWeapons = function(t) {
var e = c.getItem(t, "item");
this.showWeaponSkin(e);
};
e.prototype.showWeaponSkin = function(t) {
var e = this;
if (t && t.equip > 0) {
var o = "wuqi/6_0_" + t.equip + "_9";
this.oldSkinSpr && this.setSpriteFrame(this.oldSkinSpr, o, !0, function() {
e.oldSkinSpr.active = !0;
}, cc.assetManager.getBundle("fashion"));
}
};
e.prototype.showNewWeaponSkin = function(t) {
var e = this;
if (t && t.equip > 0) {
var o = "wuqi/6_0_" + t.equip + "_9";
this.newSkinSpr && this.setSpriteFrame(this.newSkinSpr, o, !0, function() {
e.newSkinSpr.active = !0;
}, cc.assetManager.getBundle("fashion"));
}
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 && l.WeaponSkinModel.reqReverWeaponSkin(this.data.uID);
a.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(r.UIComponent);
o.WeapSkinRever = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../model3/WeaponSkinModel": "WeaponSkinModel"
} ],