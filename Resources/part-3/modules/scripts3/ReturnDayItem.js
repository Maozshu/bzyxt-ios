ReturnDayItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e1a46tH1JNaaGtL/9p0t+e", "ReturnDayItem");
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
o.ReturnDayItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/ReturnModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts2/ui/activeSystem/CheckItem"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.des = null;
e.layout = null;
e.item = null;
e.id = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.addButtonListen(this.btn, this, this.getReward);
this.id = this.data;
for (var e, o = a.getItem(this.id, "Return_SevenDay").reward1, i = cc.assetManager.getBundle("store"), s = o.split("|"), n = function() {
var t = s[p].split(","), o = a.getItem(parseInt(t[0]), "item");
e = cc.instantiate(r.item);
r.layout.addChild(e);
r.addButtonListen(e, r, function(t) {
var e = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.getComponent(h.CheckItem).showDetail(o, e);
u.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer, 1, !0);
});
});
r.setSpriteFrameName(e.getChildByName("Icon"), "precious", "precious" + t[0], null, i);
e.getChildByName("Name").getComponent(cc.Label).string = c.getText(o.Name);
e.getChildByName("Amount").getComponent(cc.Label).string = t[1];
}, r = this, p = 0; p < s.length; p++) n();
this.refresh();
};
e.prototype.refresh = function() {
var t = p.ReturnModel.sevenDayData;
this.btn.getComponent(cc.Button).interactable = !1;
if (this.id > t.length) this.des.string = c.getText(8814).replace(/\[1\]/, this.id.toString()); else if (this.id == t.length && 1 == t[t.length - 1]) {
this.btn.getComponent(cc.Button).interactable = !0;
this.des.string = c.getText(593);
} else this.des.string = c.getText(791);
};
e.prototype.getReward = function() {
p.ReturnModel.reqReturnSevenDaysAwards();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ f(cc.Node) ], e.prototype, "btn", void 0);
n([ f(cc.Label) ], e.prototype, "des", void 0);
n([ f(cc.Node) ], e.prototype, "layout", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
return n([ m ], e);
}(r.UIComponent);
o.ReturnDayItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts2/ui/activeSystem/CheckItem": void 0,
"../../../model3/ReturnModel": "ReturnModel"
} ],