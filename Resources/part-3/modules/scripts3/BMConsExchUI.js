BMConsExchUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a7bb4v004pMp4eeDmXtq5xN", "BMConsExchUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/events/MessageCenter"), c = t("../../../net3/HttpConst3"), p = t("../../../../scripts/mgrs/StoryDialogMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.lineTemplate = null;
e.numLabel = null;
e.shopData = null;
e.maxLv = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("sv/view/content");
this.itemTemplate = this.getPathByNode("box/item");
this.lineTemplate = this.getPathByNode("box/line");
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.HttpConst3.EXCHANGE_BOOKMARK_SHOP, this.onReceiveAwards, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.HttpConst3.EXCHANGE_BOOKMARK_SHOP, this.onReceiveAwards, this);
};
e.prototype.setData = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this.shopData = t[0];
this.maxLv = t[1];
this.showList();
};
e.prototype.update = function() {
if (this.numLabel) {
var t = h.RoleBaseInfo.getItemNum(10620);
this.numLabel.string = l.getText(6016397) + t;
}
};
e.prototype.onReceiveAwards = function(t, e) {
if (1 == e.eRet) {
var o = e.exchangeData;
for (var i in o) for (var s in this.shopData) for (var n = this.shopData[s], r = 0; r < n.length; r++) n[r][0] == parseInt(i) && (this.shopData[s][r][4] = o[i]);
this.maxLv = e.maxUnlockType;
this.content.children.forEach(function(t) {
t.getComponent("BMConsExchLine").refresh();
});
p.default.addShowRewardUI1(e.rewardArray);
}
};
e.prototype.showList = function() {
this.content.destroyAllChildren();
for (var t in this.shopData) {
var e = cc.instantiate(this.lineTemplate), o = e.addComponent("BMConsExchLine");
this.content.addChild(e);
o.setData(t, this.shopData[t].length, this);
}
};
e.prototype.getItemNode = function() {
return cc.instantiate(this.itemTemplate);
};
e.prototype.checkLvLock = function(t) {
return parseInt(t) > this.maxLv;
};
e.prototype.getData = function(t, e) {
return this.shopData[t] ? this.shopData[t][e] : null;
};
return n([ u ], e);
}(r.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],