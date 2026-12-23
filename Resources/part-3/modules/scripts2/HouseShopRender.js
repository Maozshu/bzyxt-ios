HouseShopRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "828d9AsZCJFo51gjzn607SQ", "HouseShopRender");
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
o.HouseShopRender = void 0;
var r = t("../../../scripts/core/resmgr/ResMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.numTxt = null;
e.costTxt = null;
e.limitTxt = null;
e.line = null;
e.goldSp = null;
e.itemInfo = {};
e.objAy = {};
return e;
}
e.prototype.onLoad = function() {};
e.prototype.setData = function(t, e) {
this.itemInfo = t;
this.objAy = e;
var o = a.getItem(this.itemInfo.ID, "item");
this.nameTxt.string = c.getText(o.Name);
if (this.itemInfo.hasOwnProperty("sale") && 0 == this.itemInfo.sale) {
this.costTxt.string = this.itemInfo.price;
this.line.active = !1;
} else {
this.costTxt.string = this.itemInfo.price + "\n" + this.itemInfo.sale;
this.line.active = !0;
}
if (0 == this.itemInfo.limit) 0 == this.itemInfo.isserver ? this.limitTxt.string = "∞" : this.limitTxt.string = "0(" + c.getInstance().getText(999) + ")"; else {
var i = this.itemInfo.limit;
0 == this.itemInfo.isserver && this.objAy.hasOwnProperty(this.itemInfo.ID) && (i = parseInt(this.itemInfo.limit) - parseInt(this.objAy[this.itemInfo.ID]));
this.limitTxt.string = i + (parseInt(this.itemInfo.isserver) > 0 ? "(" + c.getInstance().getText(999) + ")" : "");
}
this.numTxt.string = String(l.RoleBaseInfo.getItemNum(this.itemInfo.ID));
};
e.prototype.setCurrentItemNum = function(t) {
this.numTxt.string = String(l.RoleBaseInfo.getItemNum(this.itemInfo.ID));
if (0 == this.itemInfo.limit) if (0 == this.itemInfo.isserver) {
this.limitTxt.string = "∞";
this.limitTxt.fontSize = 45;
} else this.limitTxt.string = "0(" + c.getInstance().getText(999) + ")"; else this.limitTxt.string = t + (parseInt(this.itemInfo.isserver) > 0 ? "(" + c.getInstance().getText(999) + ")" : "");
};
e.prototype.setGoldOrNot = function(t) {
this.goldSp.spriteFrame = t ? r.ResMgr.commonAtlas.getSpriteFrame("shopgold") : r.ResMgr.commonAtlas.getSpriteFrame("silver");
};
n([ d(cc.Label) ], e.prototype, "nameTxt", void 0);
n([ d(cc.Label) ], e.prototype, "numTxt", void 0);
n([ d(cc.Label) ], e.prototype, "costTxt", void 0);
n([ d(cc.Label) ], e.prototype, "limitTxt", void 0);
n([ d(cc.Node) ], e.prototype, "line", void 0);
n([ d(cc.Sprite) ], e.prototype, "goldSp", void 0);
return n([ h ], e);
}(cc.Component);
o.HouseShopRender = u;
cc._RF.pop();
}, {
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],