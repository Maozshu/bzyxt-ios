ControlStatueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "860b55rLmBHlaPMpmmYzVJI", "ControlStatueUI");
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
o.ControlStatueUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../model3/StatueModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/ControlStatueUI";
e.des = null;
e.content = null;
e.item = null;
e.npcId = 16814;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("bg/des");
this.content = this.getPathByNode("bg/scrollview/view/content");
this.item = this.getPathByNode("bg/scrollview/view/content/item");
this.item.removeFromParent(!1);
var e = c.getItem(this.npcId, "npc");
this.des.getComponent(cc.Label).string = p.getText(e.Description);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
l.StatueModel.click(e);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
for (var t = [ 6013577, 6013578, 6013579, 6013580, 6013581, 6013582 ], e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getChildByName("Label").getComponent(cc.Label).string = p.getText(t[e]);
this.addButtonListen(o, this, this.onClick, e);
this.content.addChild(o);
}
};
return n([ u ], e);
}(a.UIComponent));
o.ControlStatueUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/StatueModel": "StatueModel"
} ],