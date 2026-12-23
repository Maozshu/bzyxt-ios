BuyItemUI17: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ac266viEzdDc7bpidtDGVAx", "BuyItemUI17");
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
o.BuyItemUI17 = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), h = t("../../../../scripts/models/WifeUpdateModel"), d = t("../../../../scripts/models/MarryModel"), u = t("../../../../scripts/models/RoleOtherInfo"), g = cc._decorator.ccclass, f = function(t) {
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
l.RoleBaseInfo.getItemNum(this.itemId) > 0 ? this.itemNum = 1 : this.btn.getComponent(cc.Button).interactable = !1;
var t = r.getItem(this.itemId, "item");
this.itemName.string = a.getText(t.Name);
this.saleBtn.string = a.getText(332);
this.numText.string = this.itemNum.toString();
this.numTitleLabel2.getComponent(cc.Label).string = a.getText(113);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) {
this.itemNum -= 10;
this.itemNum <= 0 && (this.itemNum = 1);
} else if (0 == e && this.itemNum < 10) this.itemNum = 1; else if (1 == e && this.itemNum >= 1) {
this.itemNum--;
this.itemNum <= 0 && (this.itemNum = 1);
} else if (2 == e) {
var o = this.itemNum + 1;
l.RoleBaseInfo.getItemNum(this.itemId) >= o && this.itemNum++;
} else if (3 == e) {
var i = this.itemNum + 10;
l.RoleBaseInfo.getItemNum(this.itemId) >= i ? this.itemNum += 10 : this.itemNum = l.RoleBaseInfo.getItemNum(this.itemId);
}
this.itemNum = this.getCurMaxNum(this.itemNum);
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
c.PopUpMgr.removePopUp(this.node);
this.itemNum > 0 && h.WifeUpdateModel.reqUseItemLv(this.itemNum);
};
e.prototype.onMaxClick = function() {
this.itemNum = l.RoleBaseInfo.getItemNum(this.itemId);
this.itemNum = this.getCurMaxNum(this.itemNum);
this.numText.string = this.itemNum.toString();
};
e.prototype.getCurMaxNum = function(t) {
var e, o = d.MarryModel.wifeUpdateData.lv, i = d.MarryModel.wifeUpdateData.exp;
e = u.RoleOtherInfo.reBirthTime > 0 ? r.getConstByID("147") : r.getConstByID("146");
for (var s = r.getConstByID("144"), n = 0, a = o; a < e; a++) {
var c = r.getItem(a, "partnerexp");
n += Math.floor(c.exp);
}
for (var l = 1, p = 1; ;p++) if (s * p + i >= n) {
l = p;
break;
}
return Math.min(t, l);
};
return n([ g ], e);
}(p.ChooseItemUI);
o.BuyItemUI17 = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/models/MarryModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/WifeUpdateModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],