SaleQiRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "99244sTg49ERbP/2/qVzY+x", "SaleQiRender");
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
o.SaleQiRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/core/resmgr/ResMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gameconfigs/AppData"), g = t("../../../scripts/models/SkillTable"), f = t("../../../scripts/models/RecastModel"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.txtAy = [];
e.curIdx = 0;
e.itemData = {};
e.moneySpite = null;
e.bgSpr = null;
e.label9 = null;
e.label10 = null;
e.label11 = null;
e.label12 = null;
e.sprite = null;
e.priceLabel = null;
e.oriPriceLabel = null;
e.isLearned = null;
e.labelunlimit = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.txtAy = [];
this.curIdx = 0;
this.itemData = {};
this.sprite = this.getPathByNode("sprite");
this.isLearned = this.getPathByNode("learned");
this.moneySpite = this.getPathByNode("etherdust");
this.bgSpr = this.getPathByNode("sprite");
this.label9 = this.getPathByNode("label9");
this.label11 = this.getPathByNode("label11");
this.label12 = this.getPathByNode("label12");
this.labelunlimit = this.getPathByNode("labelunlimit");
this.priceLabel = this.getPathByNode("Layout/label11").getComponent(cc.Label);
this.oriPriceLabel = this.getPathByNode("Layout/label10").getComponent(cc.Label);
this.txtAy.push(this.label9.getComponent(cc.Label));
this.txtAy.push(this.priceLabel);
this.txtAy.push(this.label11.getComponent(cc.Label));
this.txtAy.push(this.label12.getComponent(cc.Label));
this.addButtonListen(this.node, this, this.onSelectCallBack);
this.moneySpite.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("shopgold");
};
e.prototype.onSelectCallBack = function() {
l.MessageCenter.dispatch(p.EvName.CHANGE_QI_SHOP_EVENT, this.curIdx);
};
e.prototype.showMoeny = function(t) {
0 == t ? this.moneySpite.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("shopgold") : 1 == t && (this.moneySpite.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("silver"));
};
e.prototype.dataChanged = function(t, e, o) {
this.curIdx = e;
this.itemData = t;
var i = t.otherData;
this.showMoeny(o);
var s = h.getItem(t.ID, "item");
if (s) {
this.txtAy[0].string = d.getText(s.Name);
this.priceLabel.string = t.price;
this.oriPriceLabel.node.active = t.hasOwnProperty("sale") && 0 != t.sale;
if (this.oriPriceLabel.node.active) {
this.oriPriceLabel.string = t.price;
this.priceLabel.string = t.sale;
}
if (s.Data1 > 0) if (5 == s.Effect || 11 == s.Effect) if (g.SkillTable.isSkillLearned(s.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + u.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else if (20 == s.Effect && f.RecastModel.CheckFormula(s.Data1)) {
this.setSpriteFrame(this.isLearned, "ui/multilingual/" + u.lang + "/pic/Learned");
this.isLearned.active = !0;
} else this.isLearned.active = !1; else this.isLearned.active = !1;
if (0 == t.limit) if (0 == t.isserver) {
this.labelunlimit.active = !0;
this.txtAy[2].node.active = !1;
} else {
this.labelunlimit.active = !1;
this.txtAy[2].node.active = !0;
this.txtAy[2].string = "0(" + d.getText(999) + ")";
} else {
var n = t.limit;
0 == t.isserver && i.hasOwnProperty(t.ID) && (n = Math.floor(t.limit - i[t.ID]));
this.txtAy[2].string = n + (parseInt(t.isserver) > 0 ? "(" + d.getText(999) + ")" : "");
}
this.txtAy[3].string = a.RoleBaseInfo.getItemNum(t.ID);
}
};
e.prototype.selectItem = function(t) {
this.sprite.active = t;
};
e.prototype.setCurrentItemNum = function(t) {
this.txtAy[3].string = a.RoleBaseInfo.getItemNum(this.itemData.ID);
if (0 == this.itemData.limit) if (0 == this.itemData.isserver) {
this.labelunlimit.active = !0;
this.txtAy[2].node.active = !1;
} else {
this.labelunlimit.active = !1;
this.txtAy[2].node.active = !0;
this.txtAy[2].string = "0(" + d.getText(999) + ")";
} else this.txtAy[2].string = (t + (parseInt(this.itemData.isserver) > 0 ? "(" + d.getText(999) + ")" : "")).toString();
};
return n([ m ], e);
}(r.UIComponent);
o.SaleQiRender = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],