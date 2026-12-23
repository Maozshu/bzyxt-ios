BuyBoxUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0edf0fSBv9PGKkWKkO8te5c", "BuyBoxUI");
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
o.BuyBoxUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/models/InstDungeonModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/gui/uicomponents/Alert"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/BuyBoxUI";
e.desLabel = null;
e.numLabel = null;
e.labelPrice = null;
e.btn = null;
e.buyCount = 0;
e.maxNum = 0;
e.price = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.maxNum = 0;
this.price = 0;
this.numLabel = this.getPathByNode("Bg/NumLabel");
this.desLabel = this.getPathByNode("Bg/money");
this.btn = this.getPathByNode("Bg/Button");
this.addButtonListen(this.btn, this, this.onClick);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/Button" + (e + 1));
this.addButtonListen(o, this, this.onAddClick, e);
}
this.labelPrice = this.getPathByNode("Bg/labelPrice");
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
var i = this.getPathByNode("Bg/maxBtn");
this.addButtonListen(i, this, this.onClickMax);
};
e.prototype.start = function() {
var t = a.getItem(this.data.dungeonID, "fuben");
this.price = t.Price;
var e = c.RoleBaseInfo.isvip ? t.BuyTimes + t.VIPTimes : t.BuyTimes;
this.maxNum = this.data.buy + this.data.vip;
this.maxNum > 0 && (this.buyCount = this.maxNum);
this.numLabel.getComponent(cc.Label).string = this.buyCount.toString();
this.setTotalPrice();
var o = r.getText(940).replace(/\[1\]/, this.maxNum).replace(/\[2\]/, e);
this.labelPrice.getComponent(cc.Label).string = o;
this.btn.getComponent(cc.Button).interactable = this.maxNum > 0;
};
e.prototype.setTotalPrice = function() {
this.desLabel.getComponent(cc.Label).string = r.getText(970) + Math.max((this.buyCount - this.data.vip) * this.price, 0);
};
e.prototype.onAddClick = function(t) {
0 == t.node.tag1 ? this.buyCount > 0 ? this.buyCount-- : this.buyCount = 0 : this.maxNum > this.buyCount ? this.buyCount++ : this.buyCount = this.maxNum;
this.numLabel.getComponent(cc.Label).string = this.buyCount.toString();
this.setTotalPrice();
};
e.prototype.onClickMax = function() {
this.buyCount = this.maxNum;
this.numLabel.getComponent(cc.Label).string = this.buyCount.toString();
this.setTotalPrice();
};
e.prototype.onClick = function() {
var t = this;
if (this.buyCount > 0) {
var e = Math.max((this.buyCount - this.data.vip) * this.price, 0);
d.default.show(r.getText(6016157).replace(/\[1\]/, e.toString()).replace(/\[2\]/, this.buyCount.toString()), [ {
name: r.getText(332),
flag: 1
}, {
name: r.getText(333),
flag: 0
} ], function(e) {
if (1 == e) {
l.InstDungeonModel.reqBuyChallenge(t.data.dungeonID, t.buyCount);
h.PopUpMgr.removePopUp(t.node);
}
});
} else {
0 == this.maxNum && d.default.show(r.getText(7289));
h.PopUpMgr.removePopUp(this.node);
}
};
return n([ u ], e);
}(p.UIComponent);
o.BuyBoxUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InstDungeonModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],