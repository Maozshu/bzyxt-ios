HalloweenExchangeCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "086bf5+CyRIuKJsAvvb0Ykg", "HalloweenExchangeCell");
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
o.HalloweenExchangeCell = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/models/HalloweenShopModel"), h = cc._decorator.ccclass, d = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t._data = {};
t.itemName = null;
t.expendItem = null;
t.descName = null;
t.isState = !1;
t.lockRoot = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.itemName = this.getPathByNode("item_label1").getComponent(cc.Label);
this.expendItem = this.getPathByNode("label4");
this.descName = this.getPathByNode("numbrer").getComponent(cc.Label);
this.lockRoot = this.getPathByNode("lockbg");
this.lockRoot && (this.lockRoot.active = !1);
this.addButtonListen(this.node, this, this.onSelectEvent);
};
o.prototype.onSelectEvent = function() {
if (this.isState) {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.reqGetExchangeItem(e._data);
});
} else p.HalloweenShopModel.reqGetExchangeItem(this._data);
};
o.prototype.setData = function(t, e) {
void 0 === e && (e = !1);
this._data = t;
this.isState = e;
};
o.prototype.start = function() {
this.dataChanged();
};
o.prototype.dataChanged = function() {
var t = this._data, e = a.getItem(t[2], "item"), o = t[3] > 1 ? "x" + t[3] : "";
if (e) {
this.itemName.string = c.getText(e.Name) + o;
for (var i = t[4].split("|"), s = "", n = !1, r = 0; r < i.length; r++) {
var p = i[r].split(","), h = a.getItem(p[0], "item"), d = l.RoleBaseInfo.getItemNum(p[0]), u = ":" + p[1] + "/" + d.toString();
s = s + c.getText(h.Name) + u + "  ";
parseInt(p[1]) > d && (n = !0);
}
this.expendItem.getComponent(cc.Label).string = s;
this.expendItem.color = n ? cc.color(150, 150, 150, 255) : cc.color(16711680);
this.descName.string = l.RoleBaseInfo.getItemNum(t[2]).toString();
}
};
return n([ h ], o);
}(r.UIComponent);
o.HalloweenExchangeCell = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts3/model3/MonopoModel": void 0
} ],