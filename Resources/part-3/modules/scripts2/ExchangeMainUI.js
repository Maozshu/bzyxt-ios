ExchangeMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bad78+nRjdCEZFU4w3HCj0K", "ExchangeMainUI");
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
o.ExchangeMainUI = void 0;
var r = t("../../../scripts/gui/uiComSCript/ComBgUI"), a = t("../../../scripts/models/ExchangeModel"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcId = 0;
e.shopType = 0;
e.shopFlag = 0;
e.curIdx = 1;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.npcId = 0;
this.shopType = 0;
this.shopFlag = 0;
this.curIdx = 1;
this.currData = null;
this.topMenu.active = !1;
c.default.prefabs.load("shopUI/ItemstabouUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
cc.find("toggleContainer", i).active = 2 != e.shopFlag;
e.downNode.addChild(i);
});
c.default.prefabs.load("shopUI/ItemsouUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.midleNode.addChild(i);
e.script = i.getComponent("ExchangeShowUI");
e.currData && e.script.showBaseData(e.currData, e.shopFlag, e.curIdx);
});
};
e.prototype.setShopType = function(t, e) {
this.npcId = e;
this.shopType = t;
var o = [ 12631, 15986 ];
if (11713 == parseInt(e)) this.shopFlag = 1; else if (o.includes(parseInt(e))) {
this.shopFlag = 2;
this.curIdx = o.indexOf(parseInt(e)) + 1;
}
a.ExchangeModel.reqExchangeItemData(e);
};
e.prototype.onShopDataCallBack = function(t, e) {
this.currData = e;
this.script && this.script.showBaseData(e, this.shopFlag, this.curIdx);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.EXCHANGE_SHOP_DATA, this.onShopDataCallBack, this);
l.MessageCenter.on(p.EvName.CHANGE_EXCHANGE_SHOP_TYPE, this.onChangeCallBack, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.EXCHANGE_SHOP_DATA, this.onShopDataCallBack, this);
l.MessageCenter.off(p.EvName.CHANGE_EXCHANGE_SHOP_TYPE, this.onChangeCallBack, this);
};
e.prototype.onChangeCallBack = function(t, e) {
this.script && this.script.showBaseData(this.currData, this.shopFlag, e);
};
return n([ h ], e);
}(r.ComBgUI);
o.ExchangeMainUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/ExchangeModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],