popLimitGiftNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "67b07igVBhJJpvy8FVd92Hy", "popLimitGiftNode");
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
o.popLimitGiftNode = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/InventoryModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nodeNum = null;
e.nodeName = null;
e.nodeSprite = null;
e.awardBtn = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nodeSprite = this.getPathByNode("icon");
this.nodeName = this.getPathByNode("Label1");
this.nodeNum = this.getPathByNode("num");
this.addButtonListen(this.node, this, this.onClickaward);
};
e.prototype.start = function() {
this.item = c.getItem(this.data[0], "item");
this.nodeName.getComponent(cc.Label).string = p.getText(this.item.Name);
this.nodeNum.getComponent(cc.Label).string = this.data[1];
this.setSpriteFrameName(this.nodeSprite, "precious", "precious" + this.item.ID, null, cc.assetManager.getBundle("store"));
};
e.prototype.onClickaward = function() {
r.default.show(p.getText(this.item.Description) + l.InventoryModel.getCycleNotRemainDes(this.item));
};
return n([ u ], e);
}(a.UIComponent));
o.popLimitGiftNode = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0
} ],