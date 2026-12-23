RogueSelectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0b93dagGexAFLaBPdkxxnxw", "RogueSelectUI");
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
o.RogueSelectUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/RogueModel"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../model3/vos/RogueRoleInfo"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/upgrade/RogueSelectUI";
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClickItem = function(t) {
if (h.RogueModel.upgradeUI) r.MessageCenter.dispatch(l.EvName.ROGUE_CHOOSE_EQUIP, t.node.tag1); else {
var e = t.node.tag1;
p.default.prefabs.load("rogue/upgrade/RogueUpgradeUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("RogueUpgradeUI").setData(e);
h.RogueModel.upgradeUI = i;
a.PopUpMgr.addPopUp(i);
});
}
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setItem = function(t, e) {
this.addButtonListen(t, this, this.onClickItem, e);
var o = u.getItem(e, "item");
t.getChildByName("name").getComponent(cc.Label).string = d.getText(o.Name);
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
var t = g.RogueRoleInfo.equipmentDic;
for (var e in t) if (u.getItem(t[e].itemID, "equip_up")) {
var o = cc.instantiate(this.item);
this.setItem(o, e);
this.content.addChild(o);
}
};
n([ y(cc.Node) ], e.prototype, "content", void 0);
n([ y(cc.Node) ], e.prototype, "item", void 0);
return n([ f ], e);
}(c.UIComponent);
o.RogueSelectUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],