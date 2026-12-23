SelectCardBagUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a87eaXBTAlCU5XECv7OfsHG", "SelectCardBagUI");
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
o.SelectCardBagUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/MonopoModel"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("./MonoplyStateMgr"), m = t("../../../../scripts/mgrs/BundleMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.cardDataList = [];
t.cNode = null;
t.tempItem = null;
t.cardNodeList = {};
t.curUseNode = null;
t.actNode = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.cNode = this.getPathByNode("curNode");
this.tempItem = this.getPathByNode("cardNode");
this.actNode = this.getPathByNode("spineAc");
};
o.prototype.start = function() {
this.showBaseUI();
};
o.prototype.showBaseUI = function() {
this.cardDataList = a.MonopoModel.getCardsDataList();
var t = this.cardDataList.length, e = 60;
t > 5 && (e = 35);
for (var o = this.getCardPoxAy(), i = Math.ceil(o.length / 2), s = 0; s < t; s++) {
var n = cc.instantiate(this.tempItem);
n.active = !0;
n.addComponent("CardSingleIcon").setData(this.cardDataList[s].itemId, s);
n.x = 30 - e * i + e * s;
n.angle = -o[s];
this.cNode.addChild(n);
this.cardNodeList[this.cardDataList[s].itemId] = n;
}
};
o.prototype.getCardPoxAy = function() {
for (var t = [], e = a.MonopoModel.getCardsDataList().length, o = -5 * Math.floor(e / 2), i = 0; i < e; i++) {
var s = o + 5 * i;
t.push(s);
}
return t;
};
o.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.MONOLOP_USE_CARD_EVENT, this.onUseCardCallBack, this);
u.MessageCenter.on(d.EvName.CLOSE_USE_CARD_EVENT, this.onCloseUseCallBack, this);
u.MessageCenter.on(d.EvName.MONOLOP_USE_CARD, this.showUseEffect, this);
};
o.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.MONOLOP_USE_CARD_EVENT, this.onUseCardCallBack, this);
u.MessageCenter.off(d.EvName.CLOSE_USE_CARD_EVENT, this.onCloseUseCallBack, this);
u.MessageCenter.off(d.EvName.MONOLOP_USE_CARD, this.showUseEffect, this);
};
o.prototype.onUseCardCallBack = function(t, e) {
this.cardDataList = a.MonopoModel.getCardsDataList();
var o = this.cardNodeList[this.cardDataList[e].itemId];
this.setResetCardList(this.cardDataList[e].itemId);
var i = cc.instantiate(this.tempItem);
i.active = !0;
var s = i.addComponent("UseSelectCard");
s.setData(this.cardDataList[e].itemId);
i.x = o.x;
i.y = o.y;
this.cNode.addChild(i);
cc.tween(i).to(.3, {
position: cc.v3(0, 180, 1)
}).call(function() {
s.setScaleNum();
}).start();
this.curUseNode = i;
};
o.prototype.onCloseUseCallBack = function(t, e) {
var o = c.getItem(e, "dicecardshow"), i = this;
5 == o.type ? l.default.show(p.getText(4771), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(t) {
0 == t && i.closeCallBack(e);
}) : this.closeCallBack(e);
};
o.prototype.closeCallBack = function(t) {
g.MonoplyState.reqUseCard(t);
};
o.prototype.setResetCardList = function(t) {
for (var e in this.cardNodeList) this.cardNodeList[e].active = !0;
this.cardNodeList[t].active = !1;
};
o.prototype.showUseEffect = function() {
this.actNode.active = !0;
this.cNode.active = !1;
this.curUseNode.active = !1;
this.actNode.x = this.curUseNode.x;
this.actNode.y = this.curUseNode.y + 150;
try {
this.setSkeletonData(this.actNode, "dafuweng/kapaifg", "kapaifg", 1, 0, null, !0, !1, m.default.monolopBundle);
} catch (t) {
cc.error(t.message);
this.setCompleteListener();
}
};
o.prototype.setCompleteListener = function() {
h.PopUpMgr.removePopUp(this.node);
Promise.resolve().then(function() {
return t("../../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playEffect("dfwcard", !1);
});
};
return n([ y ], o);
}(r.UIComponent));
o.SelectCardBagUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],