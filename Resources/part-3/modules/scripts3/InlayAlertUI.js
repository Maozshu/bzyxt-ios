InlayAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f2813BYpLVIsLc2gFuuOX35", "InlayAlertUI");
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
o.InlayAlertUI = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../model3/DemonModel"), l = t("../../../../../scripts/gameconfigs/LangMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/crystalInlay/InlayAlertUI";
e.title = null;
e.content = null;
e.item = null;
e.btnSure = null;
e.btnCancel = null;
e.costMap = {};
e.previousCrystalIds = [ 0, 0, 0 ];
e.nowCrystalIds = [ 0, 0, 0 ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.costMap = this.data;
this.previousCrystalIds = p.DemonModel.previousCrystalIds;
this.nowCrystalIds = p.DemonModel.nowCrystalIds;
this.title.string = l.getText(6013336).replace(/\[1\]/g, this.getCostStr());
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.getCostStr = function() {
var t = "";
for (var e in this.costMap) {
var o = c.getItem(e, "item");
t = t + this.costMap[e].toString() + l.getText(o.Name) + "，";
}
t.length > 0 && (t = t.substring(0, t.length - 1));
"" == t && (t = l.getText(363));
return t;
};
e.prototype.onClickCancel = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickSure = function() {
p.DemonModel.gemInlay();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setName = function(t, e) {
if (e) p.DemonModel.setCrystalNameNode(t, e); else {
t.string = l.getText(6013328);
t.node.color = cc.color(0, 0, 0);
}
};
e.prototype.loadItems = function() {
for (var t = 0; t < this.previousCrystalIds.length; t++) {
var e = cc.instantiate(this.item);
this.setName(e.getChildByName("previousName").getComponent(cc.Label), this.previousCrystalIds[t]);
this.setName(e.getChildByName("futureName").getComponent(cc.Label), this.nowCrystalIds[t]);
this.content.addChild(e);
}
};
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "item", void 0);
n([ d(cc.Node) ], e.prototype, "btnSure", void 0);
n([ d(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ u ], e);
}(a.UIComponent);
o.InlayAlertUI = g;
cc._RF.pop();
}, {
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/DemonModel": "DemonModel"
} ],