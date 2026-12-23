popIngUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6995cULg9APKyy6vTb/jtl", "popIngUI");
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
o.popIngUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../model3/PopGiftModel"), c = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), l = t("../../../scripts/mgrs/GSceneMgr"), h = t("../../../scripts/mgrs/TimeMgr"), u = t("../../../scripts/models/InventoryDB"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.popGiftBtn = null;
e.popGiftTanhao = null;
e.popGiftLabel = null;
e.popGiftBg = null;
e.limitGiftTime = 0;
e.giftIndex = 0;
e.limitGiftTimeArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.popGiftBtn = this.getPathByNode("popIngUI/UINode/popGiftBtn");
this.popGiftBg = this.getPathByNode("popIngUI/UINode/popGiftBtn/Background");
this.popGiftTanhao = this.getPathByNode("popIngUI/UINode/popGiftBtn/Background/tanhao");
this.popGiftLabel = this.getPathByNode("popIngUI/UINode/popGiftBtn/label");
this.addButtonListen(this.popGiftBtn, this, this.onConfirmBtn);
this.popGiftAnimation();
};
e.prototype.start = function() {
this.limitGiftTimeArr = a.PopGiftModel.popGiftTimeArr;
this.popGiftTanhao.active = a.PopGiftModel.popGiftTanhao;
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.GET_GIFT_ING_STATE, this.onChangeSate, this);
c.MessageCenter.on(p.EvName.GET_GIFT_ING_TIME, this.onGetLimitGiftIngTime, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.GET_GIFT_ING_STATE, this.onChangeSate, this);
c.MessageCenter.off(p.EvName.GET_GIFT_ING_TIME, this.onGetLimitGiftIngTime, this);
};
e.prototype.onConfirmBtn = function() {
a.PopGiftModel.reqPopGiftActive();
a.PopGiftModel.popGiftToggle = 0;
};
e.prototype.onChangeSate = function() {
this.popGiftBtn.active = a.PopGiftModel.openPopGift && (0 == l.GSceneMgr.mode || 7 == l.GSceneMgr.mode);
};
e.prototype.popGiftAnimation = function() {
cc.tween(this.popGiftBg).to(.35, {
angle: 20
}, {
easing: "fade"
}).to(.35, {
angle: -20
}, {
easing: "fade"
}).to(.35, {
angle: 0
}, {
easing: "fade"
}).union().repeat(3).start();
};
e.prototype.onGetLimitGiftIngTime = function(t, e) {
this.giftIndex = 0;
a.PopGiftModel.popGiftTimeArr = e.time;
this.popGiftTanhao.active = a.PopGiftModel.popGiftTanhao;
this.limitGiftTimeArr = e.time;
};
e.prototype.update = function() {
var t = h.TimeMgr.getSTimestamp();
this.limitGiftTimeArr[this.giftIndex] ? this.limitGiftTime = this.limitGiftTimeArr[this.giftIndex] : this.limitGiftTime = t;
if (this.limitGiftTime > t) {
var e = (this.limitGiftTime - t) / 1e3;
if (e > 0) {
this.popGiftBtn.active = 0 == l.GSceneMgr.mode || 7 == l.GSceneMgr.mode;
this.popGiftLabel && (this.popGiftLabel.getComponent(cc.Label).string = u.InventoryDB.getDayDurationTime(e));
}
} else this.giftIndex >= this.limitGiftTimeArr.length ? this.popGiftBtn.active = !1 : this.giftIndex++;
};
return n([ g ], e);
}(r.UIComponent));
o.popIngUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/PopGiftModel": "PopGiftModel"
} ],