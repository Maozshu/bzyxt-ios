BatchConsumeItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "490a9mAqaJJrahBWQ4gqytH", "BatchConsumeItem");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectBg = null;
e.nameLabel = null;
e.numLabel = null;
e.itemId = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectBg = this.getPathByNode("selected");
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onSelected);
};
e.prototype.showItem = function(t, e, o) {
this.itemId = t;
this.parent = o;
var i = a.getItem(t, "item");
this.nameLabel.string = c.getText(i.Name);
this.updateNum(e);
};
e.prototype.updateNum = function(t) {
this.numLabel.string = t + "/" + p.RoleBaseInfo.getItemNum(this.itemId);
};
e.prototype.selectCtrl = function(t) {
this.selectBg.active = t;
};
e.prototype.onSelected = function() {};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],