BuyItemUI12: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "126bflY0XxNJIWWlSdNmu2I", "BuyItemUI12");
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
o.BuyItemUI12 = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/TowerModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
this.setBuyItemUI(!0);
this.numTitleLabel2.getComponent(cc.Label).string = a.getText(113);
var t = r.getItem(this.data.item, "item");
p.RoleBaseInfo.gold < this.data.price && (this.itemNum = 0);
this.setPriceValue(this.data.price);
this.titleLabel.getComponent(cc.Label).string = a.getText(t.Name);
this.totalLabel.getComponent(cc.Label).string = (this.getPriceValue() * this.itemNum).toString();
this.btn1.getComponentInChildren(cc.Label).string = a.getText(118);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e) this.itemNum >= 10 ? this.itemNum -= 10 : this.itemNum < 10 && (this.itemNum = 1); else if (1 == e) this.itemNum > 1 && this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
(0 != this.data.limit && Math.ceil(this.itemNum + 1) <= parseInt(this.data.curNum) || 0 == this.data.limit) && p.RoleBaseInfo.gold >= o && this.itemNum++;
} else if (3 == e) {
o = this.getPriceValue() * (this.itemNum + 10);
if (p.RoleBaseInfo.gold >= o) 0 != this.data.limit && Math.ceil(this.itemNum + 10) <= parseInt(this.data.curNum) || 0 == this.data.limit ? this.itemNum += 10 : this.itemNum = parseInt(this.data.curNum); else if (p.RoleBaseInfo.gold < o) {
var i = Math.floor(p.RoleBaseInfo.gold / this.getPriceValue());
0 != this.data.limit && i <= parseInt(this.data.curNum) || 0 == this.data.limit ? this.itemNum = i : this.itemNum = parseInt(this.data.curNum);
}
}
this.totalLabel.getComponent(cc.Label).string = (this.getPriceValue() * this.itemNum).toString();
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
if (this.itemNum <= 0) c.PopUpMgr.removePopUp(this.node); else {
var t = this.data;
c.PopUpMgr.removePopUp(this.node);
var e = r.getItem(t.item, "item"), o = a.getText(4643).replace(/\[1\]/, this.itemNum).replace(/\[2\]/, a.getText(e.Name));
o += "\n" + a.getText(4645) + p.RoleBaseInfo.getItemNum(t.item);
var i = this;
h.default.show(o, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && l.TowerModel.reqBuyTowerItem(t.item, i.itemNum);
});
}
};
return n([ u ], e);
}(d.ChooseItemUI);
o.BuyItemUI12 = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/TowerModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],