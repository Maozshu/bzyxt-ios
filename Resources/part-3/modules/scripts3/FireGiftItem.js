FireGiftItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "605b5vhwV9NFK3brUrGvOya", "FireGiftItem");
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
o.FireGiftItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/mgrs/LayerMgr"), l = t("../../../model3/FireModel"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.nameLabel = null;
e.costIcon = null;
e.costNum = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.costNum = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
var e = l.FireModel.giftDatas[this.data], o = h.getItem(e[0], "active_store");
this.setSpriteFrame(this.icon, "springfestival/" + o.picture, !0, null, cc.assetManager.getBundle("active"));
this.nameLabel.string = a.getText(e[1]);
if (0 != e[6]) {
var i = cc.assetManager.getBundle("store");
this.setSpriteFrame(this.costIcon, "jinyuanbao", !0, null, i);
this.costNum.string = e[6].toString();
} else {
i = cc.assetManager.getBundle("startres");
this.setSpriteFrameName(this.costIcon, "uires/commonui", "shopgold", null, i);
this.costNum.string = e[8].toString();
}
};
e.prototype.onClick = function() {
var t = this;
cc.assetManager.getBundle("prefabs").load("activeUI/fire/FireGiftAlertUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("FireGiftAlertUI").setData(t.data);
c.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 2, !0);
});
};
n([ g(cc.Node) ], e.prototype, "icon", void 0);
n([ g(cc.Node) ], e.prototype, "costIcon", void 0);
return n([ d ], e);
}(r.UIComponent);
o.FireGiftItem = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/FireModel": "FireModel"
} ],