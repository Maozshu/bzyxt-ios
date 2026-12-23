BuyItemUI24: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "57323VvR7pGMaU8N2wnfm7+", "BuyItemUI24");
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
o.BuyItemUI24 = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../model3/AutumnModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/gameconfigs/CFMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numName = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setStorageUI(!0);
};
e.prototype.start = function() {
this.itemNum = 1;
0 == c.RoleBaseInfo.getItemNum(this.data.itemId) && (this.itemNum = 0);
var t = h.getItem(this.data.itemId, "item");
this.itemName.string = l.getText(t.Name);
this.numText.string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
this.changeNum(Number(e));
};
e.prototype.changeNum = function(t) {
0 == t && this.itemNum >= 10 ? this.itemNum -= 10 : 0 == t && this.itemNum < 10 ? this.itemNum = 0 : 1 == t && this.itemNum >= 1 ? this.itemNum-- : 2 == t ? this.itemNum++ : 3 == t && (this.itemNum += 10);
c.RoleBaseInfo.getItemNum(this.data.itemId) < this.itemNum && (this.itemNum = c.RoleBaseInfo.getItemNum(this.data.itemId));
this.itemNum = Math.min(this.itemNum, Math.ceil(30 - this.data.curNum));
this.numText.string = this.itemNum.toString();
};
e.prototype.onMaxClick = function() {
this.itemNum = c.RoleBaseInfo.getItemNum(this.data.itemId);
this.itemNum = Math.min(this.itemNum, Math.ceil(30 - this.data.curNum));
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function(t) {
if (1 == t.node.tag1 || this.itemNum <= 0) r.PopUpMgr.removePopUp(this.node); else {
r.PopUpMgr.removePopUp(this.node);
p.AutumnModel.reqsumitNum(this.itemNum);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ u ], e);
}(a.ChooseItemUI);
o.BuyItemUI24 = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/AutumnModel": "AutumnModel"
} ],