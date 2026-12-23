LevelBonusItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "80d57b9TCpJ3o/3TF/5veOm", "LevelBonusItem");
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
o.LevelBonusItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts2/ui/activeSystem/CheckItem"), h = t("../../../../scripts/mgrs/LayerMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../model3/LevelBonusModel"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.layout = null;
e.rewardItem = null;
e.btnGet = null;
e.getDes = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rewardItem.removeFromParent();
this.loadItems();
this.addButtonListen(this.btnGet, this, this.onClickGet);
this.getDes = this.getPathByNode("btnGet/Background/getDes").getComponent(cc.Label);
this.refresh();
};
e.prototype.refresh = function() {
var t = d.LevelBonusModel.bonusObj[this.data], e = t[0];
this.btnGet.getComponent(cc.Button).interactable = 1 == e;
var o = "";
switch (e) {
case 0:
o = a.getText(6000293).replace(/\[1\]/g, t[1].toString());
break;

case 1:
o = a.getText(593);
break;

case 2:
o = a.getText(791);
}
this.getDes.string = o;
};
e.prototype.onClickGet = function() {
d.LevelBonusModel.reqReceiveBonusAward(this.data);
};
e.prototype.loadItems = function() {
for (var t, e = d.LevelBonusModel.bonusObj[this.data][2].split("|"), o = function(o) {
var s = e[o].split(","), n = s[0], r = c.getItem(n, "item");
if (!r) return "continue";
t = cc.instantiate(i.rewardItem);
i.layout.addChild(t);
var d = cc.assetManager.getBundle("store");
i.addButtonListen(t, i, function() {
p.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var o = cc.instantiate(e), i = o.getComponent(l.CheckItem);
i.desLabel.string = a.getText(r.Description);
i.titleLabel.string = a.getText(r.Name);
i.setSpriteFrameName(i.itemIcon.node, "precious", "precious" + n, null, d);
u.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer, 1, !0);
});
});
i.setSpriteFrameName(t.getChildByName("bg").getChildByName("Icon"), "precious", "precious" + n, null, d);
t.getChildByName("Name").getComponent(cc.Label).string = a.getText(r.Name);
t.getChildByName("Amount").getComponent(cc.Label).string = s[1];
}, i = this, s = 0; s < e.length; s++) o(s);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.rewardItem.destroy();
};
n([ f(cc.Node) ], e.prototype, "layout", void 0);
n([ f(cc.Node) ], e.prototype, "rewardItem", void 0);
n([ f(cc.Node) ], e.prototype, "btnGet", void 0);
return n([ m ], e);
}(r.UIComponent);
o.LevelBonusItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts2/ui/activeSystem/CheckItem": void 0,
"../../../model3/LevelBonusModel": "LevelBonusModel"
} ],