CheckItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "db835XCVH9OlbxsIwAVrfP+", "CheckItem");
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
o.CheckItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/InventoryModel"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desLabel = null;
e.titleLabel = null;
e.itemIcon = null;
e.prefabName = "comUI/tanchuang/CheckItem";
e.itemC = null;
e.img = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("frame1/name").getComponent(cc.Label);
this.show();
};
e.prototype.show = function() {
this.desLabel.string = a.getText(this.itemC.Description) + c.InventoryModel.getCycleNotRemainDes(this.itemC);
this.titleLabel.string = a.getText(this.itemC.Name);
this.itemIcon.spriteFrame = this.img;
};
e.prototype.showDetail = function(t, e) {
this.itemC = t;
this.img = e;
};
n([ h(cc.Label) ], e.prototype, "desLabel", void 0);
n([ h(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ h(cc.Sprite) ], e.prototype, "itemIcon", void 0);
return n([ p ], e);
}(r.UIComponent);
o.CheckItem = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0
} ],