StorageUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f96e3djP0ZH0JgrDoC8pklR", "StorageUI");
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
o.StorageUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/IceBedModel"), l = t("../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.maxNum = 0;
e.itemNum = 1;
e.wareType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.maxNum = 0;
this.itemNum = 1;
this.wareType = 0;
this.setStorageUI(!0);
};
e.prototype.start = function() {
this.maxNum = this.data.numbers;
this.wareType = this.data.wareType;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.titleLabel.getComponent(cc.Label).string = a.getText(6000586);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
0 == e ? this.itemNum - 10 > 0 && (this.itemNum -= 10) : 1 == e ? this.itemNum - 1 > 0 && (this.itemNum -= 1) : 2 == e ? this.itemNum + 1 <= this.maxNum && (this.itemNum += 1) : 3 == e && (this.itemNum + 10 <= this.maxNum ? this.itemNum += 10 : this.itemNum = this.maxNum);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onBuyClick = function(t) {
if (1 != t.node.tag1) {
0 == this.wareType && this.itemNum > 0 ? c.IceBedModel.reqPopEquip(this.data.itemID, this.itemNum) : 1 == this.wareType && this.itemNum > 0 && c.IceBedModel.reqPushEquip(this.data.itemID, this.itemNum);
r.PopUpMgr.removePopUp(this.node);
} else r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onMaxClick = function() {
this.itemNum = this.maxNum;
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
return n([ p ], e);
}(l.ChooseItemUI);
o.StorageUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../scripts/models/IceBedModel": void 0
} ],