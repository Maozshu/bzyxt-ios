BuyItemUI16: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "447ffDPsXdDrpGEbc7b4c6w", "BuyItemUI16");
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
o.BuyItemUI16 = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/HomePlantModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemId = 0;
this.itemNum = 0;
this.btn.active = !0;
this.smallBtn.active = !0;
this.subBtn.active = !0;
this.pusBtn.active = !0;
this.tenBtn.active = !0;
this.maxBtn.active = !0;
this.numTitleLabel.active = !1;
this.numTitleLabel2.active = !0;
};
e.prototype.start = function() {
this.itemId = this.data.itemId;
this.itemNum = 0;
p.RoleBaseInfo.getItemNum(this.itemId) > 0 && (this.itemNum = 1);
var t = r.getItem(this.itemId, "item");
this.itemName.string = a.getText(t.Name);
this.saleBtn.string = a.getText(634);
this.numText.string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) this.itemNum -= 10; else if (0 == e && this.itemNum < 10) this.itemNum = 0; else if (1 == e && this.itemNum >= 1) this.itemNum--; else if (2 == e) {
var o = this.itemNum + 1;
p.RoleBaseInfo.getItemNum(this.itemId) >= o && this.itemNum++;
} else if (3 == e) {
var i = this.itemNum + 10;
p.RoleBaseInfo.getItemNum(this.itemId) >= i ? this.itemNum += 10 : this.itemNum = p.RoleBaseInfo.getItemNum(this.itemId);
}
this.itemNum = this.getCurMaxNum(this.itemNum);
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
c.PopUpMgr.removePopUp(this.node);
this.itemNum > 0 && l.HomePlantModel.reqFeedDog(this.itemId, this.itemNum);
};
e.prototype.onMaxClick = function() {
this.itemNum = p.RoleBaseInfo.getItemNum(this.itemId);
this.itemNum = this.getCurMaxNum(this.itemNum);
this.numText.string = this.itemNum.toString();
};
e.prototype.getCurMaxNum = function(t) {
var e = r.getConstByID("128"), o = r.getConstByID("129"), i = l.HomePlantModel.dogData.p, s = Math.floor((e - i) / o);
return t >= s ? s : t;
};
return n([ d ], e);
}(h.ChooseItemUI);
o.BuyItemUI16 = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/models/HomePlantModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],