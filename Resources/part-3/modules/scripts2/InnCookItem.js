InnCookItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b4503eYSqpEcYONdD3ueDun", "InnCookItem");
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
o.InnCookItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/InnManageModel"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), u = t("./CookNumUI"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.dishData = null;
e.enough = !0;
e.lackFood = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = this.dishData, o = e.food_require.split("|"), i = [], s = 0; s < o.length; s++) {
var n = o[s].split(",");
i.push(n);
}
this.getPathByNode("dishIcon/name").getComponent(cc.Label).string = a.getText(e.name);
this.getPathByNode("dishIcon").getComponent(cc.Sprite).spriteFrame = c.InnManageModel.getPlistImg(this.dishData.picture);
var r = "foodRequire/food" + i.length;
this.getPathByNode(r).active = !0;
for (s = 0; s < i.length; s++) {
var p = c.InnManageModel.getFoodNum(i[s][0]), h = l.getItem(i[s][0], "foodconfig"), d = i[s][1];
if (p < d) {
this.enough = !1;
this.lackFood[i[s][0]] = d - p;
}
var u = this.getPathByNode(r + "/foodIcon" + (s + 1) + "/num").getComponent(cc.Label);
d > p && (u.node.color = cc.color(222, 0, 0, 255));
u.string = d + "/" + p;
this.getPathByNode(r + "/foodIcon" + (s + 1)).getComponent(cc.Sprite).spriteFrame = c.InnManageModel.getPlistImg(h.picture);
}
this.getPathByNode("price").getComponent(cc.Label).string = e.price;
this.getPathByNode("num").getComponent(cc.Label).string = c.InnManageModel.getDishNum(e.id).toString();
var g = this.getPathByNode("cookButton");
this.addButtonListen(g, this, this.onCookStart);
};
e.prototype.onCookStart = function() {
var t = this;
if (this.enough) p.default.prefabs.load("homeSim/InnManage/CookNumUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent(u.CookNumUI).setData(t.dishData);
h.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
}); else {
var e = [];
for (var o in this.lackFood) {
var i = l.getItem(o, "foodconfig"), s = {
des: "",
icon: null
};
s.icon = c.InnManageModel.getPlistImg(i.picture);
s.des = "x" + this.lackFood[o];
e.push(s);
}
this.lackFood;
c.InnManageModel.showAlert(a.getText(202201082), e, [ {
flag: 0,
name: a.getText(202201083)
}, {
flag: 1,
name: a.getText(13)
} ], function(t) {
0 == t && c.InnManageModel.reqGetInnProductList();
});
}
};
e.prototype.initCookData = function(t) {
this.dishData = t;
};
return n([ f ], e);
}(r.UIComponent));
o.InnCookItem = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"./CookNumUI": "CookNumUI"
} ],