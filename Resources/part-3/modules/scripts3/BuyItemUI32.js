BuyItemUI32: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "05c78Nebc9LmIrdAU82TIlu", "BuyItemUI32");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/core/resmgr/ResMgr"), d = t("../../../../scripts/models/StoreModel"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._max = 0;
e.parent = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.costItem.getComponent(cc.Sprite).spriteFrame = u.ResMgr.commonAtlas.getSpriteFrame("shopgold");
this.label4.getComponent(cc.Label).string = r.getText(6017195);
this.label4.active = !0;
this.limitLabel.active = !0;
var e = a.getConstByID(588), o = a.getItem(e, "item"), i = a.getConstByID(589);
this.setPriceValue(i);
this.titleLabel.getComponent(cc.Label).string = r.getText(o.Name);
this.desLabel.getComponent(cc.Label).string = r.getText(o.Description);
this.amountLabel.getComponent(cc.Label).string = r.getText(110) + ":" + p.RoleBaseInfo.getItemNum(e);
};
e.prototype.start = function() {
var t = a.getConstByID(590);
this._max = t - this.parent.buyCounts;
this.limitLabel.getComponent(cc.Label).string = this._max + "/" + t;
this.updateNumShow(1);
};
e.prototype.setData = function(t) {
this.parent = t;
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1, o = this.itemNum;
switch (e) {
case 0:
o -= 10;
break;

case 1:
o -= 1;
break;

case 2:
o += 1;
break;

case 3:
o += 10;
}
this.updateNumShow(o);
};
e.prototype.updateNumShow = function(t) {
var e = this.getPriceValue(), o = Math.min(Math.max(1, Math.floor(p.RoleBaseInfo.gold / e)), this._max);
this.itemNum = o <= 0 ? 0 : t <= 0 ? 1 : t > o ? o : t;
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = String(this.itemNum * e);
};
e.prototype.onBuyClick = function() {
var t = this.itemNum * this.getPriceValue();
if (t > p.RoleBaseInfo.gold) d.StoreModel.openChargeList(); else if (this.itemNum > 0) {
var e = this;
h.default.show(r.getText(6017197).replace(/\[1\]/, String(t)).replace(/\[2\]/, this.itemNum), [ {
name: r.getText(332),
flag: 0
}, {
name: r.getText(333),
flag: 1
} ], function(t) {
if (0 === t) {
e.parent.reqBuyWishItem(e.itemNum);
l.PopUpMgr.removePopUp(e.node);
}
});
} else l.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(c.StoreSelectBox);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/core/resmgr/ResMgr": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],