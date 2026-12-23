FireGiftAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5478fhTPytLXZrmKWoAdtdP", "FireGiftAlertUI");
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
o.FireGiftAlertUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../model3/FireModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.des = null;
e.content = null;
e.item = null;
e.btnBuy = null;
e.btnCancel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
this.addButtonListen(this.btnBuy, this, this.onClickBuy);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.giftData = l.FireModel.giftDatas[this.data];
this.title.string = c.getText(this.giftData[2]);
this.des.string = c.getText(this.giftData[3]);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
for (var t = this.giftData[5].split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(","), i = o[0], s = a.getItem(i, "item");
if (s) {
var n = cc.instantiate(this.item), r = cc.assetManager.getBundle("store");
this.setSpriteFrameName(n.getChildByName("icon"), "precious", "precious" + i, null, r);
n.getChildByName("name").getComponent(cc.Label).string = c.getText(s.Name) + "*" + o[1];
this.content.addChild(n);
}
}
};
e.prototype.onClickBuy = function() {
var t = 0;
0 != this.giftData[6] && h.RoleBaseInfo.yuanbao < this.giftData[6] ? t = 8845 : 0 != this.giftData[8] && h.RoleBaseInfo.gold < this.giftData[8] ? t = 9223 : this.giftData[7] >= this.giftData[4] && (t = 7353);
0 != t ? u.default.show(c.getText(t)) : l.FireModel.buyGift(this.giftData[0]);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "btnBuy", void 0);
n([ m(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ g ], e);
}(r.UIComponent);
o.FireGiftAlertUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/FireModel": "FireModel"
} ],