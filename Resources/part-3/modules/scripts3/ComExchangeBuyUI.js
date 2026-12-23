ComExchangeBuyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5fa6G7WRtHrLukQ287fd1H", "ComExchangeBuyUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/InventoryModel"), m = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.amountLabel = null;
e.desLabel = null;
e.limitLabel = null;
e.numLabel = null;
e.costLabel = null;
e.parent = null;
e.curNum = 0;
e.prefabName = "comUI/tanchuang/SelectItem";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("BG1/name").getComponent(cc.Label);
this.amountLabel = this.getPathByNode("BG1/amount").getComponent(cc.Label);
this.desLabel = this.getPathByNode("BG1/scrollview/view/content/desTxt").getComponent(cc.Label);
this.limitLabel = this.getPathByNode("BG1/sprite1/label1").getComponent(cc.Label);
this.costLabel = this.getPathByNode("BG1/sprite1/scrollview/view/content/item").getComponent(cc.Label);
this.numLabel = this.getPathByNode("BG1/sprite1/label2").getComponent(cc.Label);
var e = this.getPathByNode("BG1/sprite1/minus1");
this.addButtonListen(e, this, this.onClickNumCh, 0);
e = this.getPathByNode("BG1/sprite1/plus1");
this.addButtonListen(e, this, this.onClickNumCh, 1);
e = this.getPathByNode("BG1/sprite1/minus10");
this.addButtonListen(e, this, this.onClickNumCh, 2);
e = this.getPathByNode("BG1/sprite1/plus10");
this.addButtonListen(e, this, this.onClickNumCh, 3);
e = this.getPathByNode("BG1/sprite1/max");
this.addButtonListen(e, this, this.onClickNumCh, 4);
e = this.getPathByNode("BG1/button_b_1");
this.addButtonListen(e, this, this.onClickBuy);
};
e.prototype.showBuyItem = function(t, e) {
this.data = t;
this.parent = e;
var o, i = l.getItem(this.data.itemId, "item");
this.nameLabel.string = h.getText(i.Name);
this.desLabel.string = h.getText(i.Description) + g.InventoryModel.getCycleNotRemainDes(i);
this.amountLabel.string = h.getText("3266") + ":" + u.RoleBaseInfo.getItemNum(t.itemId);
switch (this.data.limitType) {
case 1:
o = 1329;
break;

case 2:
o = 5913;
break;

case 3:
o = 5019;
break;

default:
o = 0;
}
this.limitLabel.string = o > 0 ? h.getText(o) + ":" + (this.data.limit - this.data.buyNum) : "";
var s = 1;
t.limitType > 0 && (s = t.limit - this.data.buyNum > 0 ? 1 : 0);
this._updateNumShow(s);
};
e.prototype.onClickNumCh = function(t) {
var e = t.node.tag1, o = this.curNum;
switch (e) {
case 0:
o--;
break;

case 1:
o++;
break;

case 2:
o -= 10;
break;

case 3:
o += 10;
break;

case 4:
"0" != this.data.costStr && (o = Math.min.apply(Math, a(this.data.costStr.split("|").map(function(t) {
var e = r(t.split(","), 2), o = e[0], i = e[1];
return ~~(u.RoleBaseInfo.getItemNum(+o) / +i);
}))));
}
o < 0 ? o = 0 : this.data.limitType > 0 && o > this.data.limit - this.data.buyNum && (o = this.data.limit - this.data.buyNum);
this._updateNumShow(o);
};
e.prototype._updateNumShow = function(t) {
this.curNum = t;
var e = "";
if ("0" != this.data.costStr) for (var o = this.data.costStr.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(","), n = l.getItem(s[0], "item");
e += (i > 0 ? "\n" : "") + h.getText(n.Name) + ":" + +s[1] * t + "/" + this.getItemNum(s[0]);
} else e = h.getText(944);
this.costLabel.string = e;
this.numLabel.string = "" + this.curNum;
};
e.prototype.getItemNum = function(t) {
var e = l.getItem(t, "item");
return e && 1 == e.Type ? p.EqUtils.equipNum(t) : u.RoleBaseInfo.getItemNum(t);
};
e.prototype.onClickBuy = function() {
var t;
this.judgeCostItem() ? d.default.show(h.getText("1455")) : this.isCostEquipLocked() ? d.default.show(h.getText(6000166)) : this.curNum > 0 && (null === (t = this.parent) || void 0 === t || t.buyItemCall(this.data.id, this.curNum));
};
e.prototype.judgeCostItem = function() {
var t = !1;
if ("0" != this.data.costStr) for (var e = this.data.costStr.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(",");
if (this.getItemNum(i[0]) < +i[1] * this.curNum) {
t = !0;
break;
}
}
return t;
};
e.prototype.isCostEquipLocked = function() {
if ("0" != this.data.costStr) for (var t = this.data.costStr.split("|"), e = 0; e < t.length; e++) {
var o = t[e].split(",")[0], i = l.getItem(o, "item");
if (i && 1 == i.Type && g.InventoryModel.checkEquipLocked(o)) return !0;
}
return !1;
};
return n([ m ], e);
}(c.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0
} ],