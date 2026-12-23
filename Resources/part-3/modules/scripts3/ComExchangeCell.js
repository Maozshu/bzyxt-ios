ComExchangeCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2589ds7WDJL4Z+sMcAmYr4d", "ComExchangeCell");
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
e.itemName = null;
e.costLabel = null;
e.descName = null;
e.isState = !1;
e.lockRoot = null;
e.lockDes = null;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemName = this.getPathByNode("item_label1").getComponent(cc.Label);
this.costLabel = this.getPathByNode("label4").getComponent(cc.Label);
this.descName = this.getPathByNode("numbrer").getComponent(cc.Label);
this.lockRoot = this.getPathByNode("lockbg");
this.lockDes = this.getPathByNode("lockbg/layout/des").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onSelectEvent);
};
e.prototype.updateShow = function(t, e) {
this.parent = e;
this.data = t;
var o = a.getItem(t.itemId, "item");
this.itemName.string = c.getText(o.Name) + "*" + t.itemNum;
var i = "", s = !0;
if ("0" != t.costStr) for (var n = t.costStr.split("|"), r = 0; r < n.length; r++) {
var l = n[r].split(",");
o = a.getItem(l[0], "item");
var h = p.RoleBaseInfo.getItemNum(l[0]);
i += (r > 0 ? "  " : "") + c.getText(o.Name) + ":" + l[1] + "/" + h;
parseInt(l[1]) > h && (s = !1);
} else i = c.getText(944);
this.costLabel.node.color = s ? cc.color(16711680) : cc.color(150, 150, 150, 255);
this.costLabel.string = i;
this.descName.string = p.RoleBaseInfo.getItemNum(t.itemId).toString();
this.lockDes.string = t.lockTxt ? t.lockTxt : "";
this.lockRoot.active = !!(t.unlock && t.unlock.length > 0) && e.checkLocked(t.unlock);
};
e.prototype.onSelectEvent = function() {
this.lockRoot.active || this.parent.selectItem(this.data);
};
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