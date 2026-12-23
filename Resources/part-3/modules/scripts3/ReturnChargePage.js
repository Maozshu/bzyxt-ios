ReturnChargePage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7e997B3iNZP3aO8ZJQgXy2f", "ReturnChargePage");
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
o.ReturnChargePage = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/ReturnModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts2/ui/activeSystem/CheckItem"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("../../../../scripts/models/StoreModel"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.item = null;
e.scrolls = Array();
e.btns = Array();
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
for (var e = 0; e < this.scrolls.length; e++) {
for (var o, i = a.getItem(e + 1, "Return_store").award.split("|"), s = function(t) {
o = cc.instantiate(n.item);
n.scrolls[e].content.addChild(o);
o.zIndex = t;
var s = o.getChildByName("IconBg"), r = i[t].split(","), p = r[0], g = a.getItem(p, "item");
n.addButtonListen(s, n, function() {
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent(h.CheckItem).showDetail(g, s.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
u.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer, 1, !0);
});
});
n.setSpriteFrameName(s.getChildByName("Icon"), "precious", "precious" + p, null, cc.assetManager.getBundle("store"));
s.getChildByName("Amount").getComponent(cc.Label).string = r[1];
o.getChildByName("Name").getComponent(cc.Label).string = c.getText(g.Name);
}, n = this, r = 0; r < i.length; r++) s(r);
this.addButtonListen(this.btns[e], this, this.onBtnClick, e);
}
};
e.prototype.onBtnClick = function(t) {
var e = p.ReturnModel.chargeData[t.node.tag1];
g.StoreModel.buyItem(e.ID, e.nameID, e.getGold, e.money);
};
e.prototype.refreshByData = function() {
for (var t = 0; t < this.scrolls.length; t++) this.btns[t].getComponent(cc.Button).interactable = 1 == p.ReturnModel.chargeData[t].isBuy;
};
e.prototype.refreshAfterReceivingAward = function(t) {
for (var e in t) this.btns[parseInt(e) - 1].getComponent(cc.Button).interactable = !1;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ y(cc.Node) ], e.prototype, "item", void 0);
n([ y([ cc.ScrollView ]) ], e.prototype, "scrolls", void 0);
n([ y([ cc.Node ]) ], e.prototype, "btns", void 0);
return n([ f ], e);
}(r.UIComponent);
o.ReturnChargePage = v;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts2/ui/activeSystem/CheckItem": void 0,
"../../../model3/ReturnModel": "ReturnModel"
} ],