GiftCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "909b7GmfkpATb+6roD0MuhZ", "GiftCellRender");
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
o.GiftCellRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LoginMgr"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.nameLabel = null;
e.amountLabel = null;
e.itemId = 0;
e.amount = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.icon = this.getPathByNode("Icon");
this.nameLabel = this.getPathByNode("Name");
this.amountLabel = this.getPathByNode("Amount");
this.addButtonListen(this.node, this, this.tipsCallBack);
if (d.LoginMgr.checkMiniGame()) {
this.nameLabel.getComponent(cc.LabelOutline).width = 0;
this.amountLabel.getComponent(cc.LabelOutline).width = 0;
}
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e) {
this.itemId = t;
this.amount = e;
this.setSpriteFrameName(this.icon, "precious", "precious" + this.itemId, null, cc.assetManager.getBundle("store"));
var o = r.getItem(this.itemId, "item");
if (o) {
this.nameLabel.getComponent(cc.Label).string = a.getText(o.Name);
this.amountLabel.getComponent(cc.Label).string = "" + this.amount;
}
};
e.prototype.tipsCallBack = function() {
var t = this, e = r.getItem(this.itemId, "item");
e && p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(e, t.icon.getComponent(cc.Sprite).spriteFrame);
h.PopUpMgr.addPopUp(s, l.LayerMgr.topLayer, 1, !0);
});
};
return n([ g ], e);
}(c.UIComponent));
o.GiftCellRender = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0
} ],