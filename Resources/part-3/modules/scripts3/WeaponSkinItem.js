WeaponSkinItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b21111V3bxN7atgvUSTr90x", "WeaponSkinItem");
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
o.WeaponSkinItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../utils3/EvName3"), h = t("../../model3/WeaponSkinModel"), u = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/mgrs/TimeMgr"), m = t("../../../scripts/models/InventoryDB"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curIndex = -1;
e.skinSpri = null;
e.bgSprt = null;
e.moneyIcon = null;
e.moneyNumLabel = null;
e.checkImg = null;
e.uncheckImag = null;
e.tipNode = null;
e.curState = !1;
e.bgSprite = null;
e.cTimeNode = null;
e.endTime = 0;
e.namelabel = null;
e.tipSprBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.node, this, this.onToggleClick);
this.bgSprite = this.getPathByNode("Background");
this.checkImg = this.getPathByNode("checkmark");
this.skinSpri = this.getPathByNode("skinSpr");
this.uncheckImag = this.getPathByNode("checkmark1");
this.bgSprt = this.getPathByNode("Button");
this.addButtonListen(this.bgSprt, this, this.onOpenClick);
this.moneyIcon = this.getPathByNode("Button/Background/shopgold");
this.moneyNumLabel = this.getPathByNode("Button/Background/Label").getComponent(cc.Label);
this.tipNode = this.getPathByNode("curLabel");
this.cTimeNode = this.getPathByNode("timeLabel");
this.namelabel = this.getPathByNode("namelabel").getComponent(cc.Label);
this.tipSprBtn = this.getPathByNode("tipIcon");
this.addButtonListen(this.tipSprBtn, this, this.onTipClick);
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e, o) {
cc.log("data ");
this.data = t;
this.curIndex = e;
this.curState = o;
this.endTime = t.cDTime;
this.showDataUI(t);
};
e.prototype.getCurData = function() {
return this.data;
};
e.prototype.showDataUI = function(t) {
this.setSpriteFrame(this.skinSpri, "weaponskin/" + t.pic, !0, function() {}, cc.assetManager.getBundle("fashion"));
this.setSpriteFrame(this.bgSprite, "ui/weaponskin/rare_" + t.rare);
var e = this;
this.bgSprt.active = !1;
this.setSpriteFrame(this.checkImg, "ui/weaponskin/rare_" + t.rare, !0, function() {
e.checkImg.active = !1;
e.curState && e.setCurCheckState(e.curState);
e.checkIsGetSkin(t) ? e.uncheckImag.active = !0 : e.uncheckImag.active = !1;
});
0 == t.name ? this.namelabel.string = "" : this.namelabel.string = a.getText(t.name);
if (this.checkIsGetSkin(t)) {
this.bgSprt.active = !0;
this.moneyNumLabel.string = t.unlock[1];
var o = {
1: "silver",
3: "yuanbao",
2: "shopgold"
};
if (3 == t.unlock[0]) this.setSpriteFrame(this.moneyIcon, o[3], !0, null, cc.assetManager.getBundle("store")); else {
var i = cc.assetManager.getBundle("startres");
this.setSpriteFrameName(this.moneyIcon, "uires/commonui", o[t.unlock[0]], null, i);
}
}
this.tipSprBtn.active = 2 == t.rare;
};
e.prototype.checkIsGetSkin = function(t) {
return t.unlock.length > 0 && t.unlock[0] > 0 && h.WeaponSkinModel.skinData.indexOf(t.id) < 0;
};
e.prototype.onToggleClick = function() {
this.node.getComponent(cc.Toggle).interactable = !1;
var t = h.WeaponSkinModel.skinData.indexOf(this.data.id) < 0;
this.uncheckImag.active = t;
p.MessageCenter.dispatch(l.EvName3.SELECT_WEAPON_SKIN, this.curIndex);
};
e.prototype.setCurCheckState = function(t) {
this.node.getComponent(cc.Toggle).isChecked = t;
this.node.getComponent(cc.Toggle).interactable = !t;
this.uncheckImag.active = !(h.WeaponSkinModel.skinData.indexOf(this.data.id) >= 0);
};
e.prototype.onOpenClick = function() {
var t = this, e = this.data.unlock, o = a.getText(6016281).replace(/\[1\]/, e[1]).replace(/\[2\]/, a.getText({
1: 35,
2: 506,
3: 2104111
}[e[0]]));
u.default.prefabs.load("weaponAppearanceUI/WeapSkinShow", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
c.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer, 1, !0);
s.addComponent("WeapSkinShow").setData(t.data, a.getText(6016282), t.reqUnlockWeaponSkin.bind(t), o);
});
};
e.prototype.reqUnlockWeaponSkin = function() {
cc.log("------购买图纸");
h.WeaponSkinModel.reqOpenWeaponSkin(this.data.id, this.curIndex);
};
e.prototype.showBuySuccess = function() {
this.bgSprt.active = !1;
this.uncheckImag.active = !1;
this.endTime = 0;
};
e.prototype.showCurTip = function(t) {
this.tipNode.active = t;
};
e.prototype.update = function() {
var t = g.TimeMgr.getSTimestamp();
if (this.endTime > 0) {
this.cTimeNode.active = !0;
if (this.endTime > t) {
var e = (this.endTime - t) / 1e3;
this.cTimeNode.getComponent(cc.Label).string = m.InventoryDB.getDayDurationTime(e);
} else this.cTimeNode.getComponent(cc.Label).string = "00:00:00";
} else this.cTimeNode.active = !1;
};
e.prototype.onTipClick = function() {
var t = this;
u.default.prefabs.load("weaponAppearanceUI/RareSkinTipUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("RareSkinTipUI").setData(t.data.equip, t.data.des);
c.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
});
};
return n([ f ], e);
}(r.UIComponent);
o.WeaponSkinItem = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../model3/WeaponSkinModel": "WeaponSkinModel",
"../../utils3/EvName3": "EvName3"
} ],