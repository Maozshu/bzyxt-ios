ReturnTaskItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b14e5ho4x1EuK7h8fexW9XI", "ReturnTaskItem");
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
o.ReturnTaskItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/ReturnModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts2/ui/activeSystem/CheckItem"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.status = null;
e.num = null;
e.des = null;
e.finishBg = null;
e.canBtnBg = null;
e.normalBtnBg = null;
e.layout = null;
e.item = null;
e.id = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.addButtonListen(this.btn, this, this.onClick);
var e = a.getItem(this.id, "Return_Daily");
this.num.string = e.liveness;
this.des.string = c.getText([ 8813, 8798, 8799, 8800, 8801, 8802, 8803, 8804, 8805, 8806, 8807 ][this.id - 1] || "");
for (var o, i = e.reward, s = cc.assetManager.getBundle("store"), n = i.split("|"), r = function() {
var t = n[g].split(","), e = a.getItem(parseInt(t[0]), "item");
o = cc.instantiate(p.item);
p.layout.addChild(o);
p.addButtonListen(o, p, function(t) {
var o = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
l.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.getComponent(h.CheckItem).showDetail(e, o);
u.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer, 1, !0);
});
});
p.setSpriteFrameName(o.getChildByName("Icon"), "precious", "precious" + t[0], null, s);
o.getChildByName("Name").getComponent(cc.Label).string = c.getText(e.Name);
o.getChildByName("Amount").getComponent(cc.Label).string = t[1];
}, p = this, g = 0; g < n.length; g++) r();
};
e.prototype.refresh = function() {
var t = this.getTaskItemData();
this.finishBg.active = !1;
this.canBtnBg.active = !1;
this.normalBtnBg.active = !1;
if (0 == t[2]) {
this.normalBtnBg.active = !0;
this.btn.getComponent(cc.Button).interactable = !1;
this.status.string = c.getText(1435);
} else if (1 == t[2]) {
this.canBtnBg.active = !0;
this.btn.getComponent(cc.Button).interactable = !0;
this.status.string = c.getText(593);
} else {
this.finishBg.active = !0;
this.normalBtnBg.active = !0;
this.btn.getComponent(cc.Button).interactable = !1;
this.status.string = c.getText(791);
}
};
e.prototype.onClick = function() {
1 == this.getTaskItemData()[2] && p.ReturnModel.reqReceiveReturnDailyTask(this.id);
};
e.prototype.getTaskItemData = function() {
var t = this, e = p.ReturnModel.taskData.tasks, o = null;
e.forEach(function(e) {
e[0] == t.id && (o = e);
});
return o || [];
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ f(cc.Node) ], e.prototype, "btn", void 0);
n([ f(cc.Label) ], e.prototype, "status", void 0);
n([ f(cc.Label) ], e.prototype, "num", void 0);
n([ f(cc.Label) ], e.prototype, "des", void 0);
n([ f(cc.Node) ], e.prototype, "finishBg", void 0);
n([ f(cc.Node) ], e.prototype, "canBtnBg", void 0);
n([ f(cc.Node) ], e.prototype, "normalBtnBg", void 0);
n([ f(cc.Node) ], e.prototype, "layout", void 0);
n([ f(cc.Node) ], e.prototype, "item", void 0);
return n([ m ], e);
}(r.UIComponent);
o.ReturnTaskItem = y;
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