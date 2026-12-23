RogueSellItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bea3dYbtyNBQJJnUsP1MlVB", "RogueSellItem");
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
o.RogueSellItem = void 0;
var r = t("../../../model3/RogueModel"), a = t("../exchange/RogueExSellItem"), c = t("../../../mgrs3/RogueMgr"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.buy = function(t) {
r.RogueModel.sell(this.myData.storeId, t);
};
e.prototype.setMyData = function() {
this.myData = c.RogueMgr.sellShowArr[this.data];
};
return n([ l ], e);
}(a.RogueExSellItem));
o.RogueSellItem = h;
cc._RF.pop();
}, {
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel",
"../exchange/RogueExSellItem": "RogueExSellItem"
} ],