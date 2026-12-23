UseSelectCard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "18d14VnDgFOuojVFnHB4XNk", "UseSelectCard");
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
o.UseSelectCard = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cardSpr = null;
e.nameLb = null;
e.des = null;
e.curScaleNum = 1;
e.curCardId = 0;
e.numTxt = null;
e.numSpr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.cardSpr = this.getPathByNode("cardspr");
this.nameLb = this.getPathByNode("name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.numTxt = this.getPathByNode("numBg/num").getComponent(cc.Label);
this.numSpr = this.getPathByNode("numBg");
this.numSpr.active = !1;
this.addButtonListen(this.node, this, this.onClickEvent);
};
e.prototype.start = function() {
var t = a.getItem(this.curCardId, "dicecardshow");
this.setSpriteFrame(this.node, "dafuweng/dice_quality" + t.quality, !0, null, l.default.monolopBundle);
this.setSpriteFrameName(this.cardSpr, "dafuweng/dice_card", "dice_card" + this.curCardId, null, l.default.monolopBundle);
this.nameLb.string = c.getText(t.title);
this.des.string = c.getText(t.text);
this.numTxt.string = d.RoleBaseInfo.getItemNum(this.curCardId).toString();
};
e.prototype.setData = function(t) {
this.curCardId = t;
this.curScaleNum = 1;
};
e.prototype.setScaleNum = function() {
this.node.scaleX = 1;
this.node.scaleY = 1;
this.curScaleNum = 1.5;
};
e.prototype.onClickEvent = function() {
if (this.curScaleNum > 1) {
var t = a.getItem(this.curCardId, "dicecardshow");
3 == t.type ? p.default.show(c.getText(4769)) : 4 == t.type ? p.default.show(c.getText(4770)) : h.MessageCenter.dispatch(u.EvName.CLOSE_USE_CARD_EVENT, this.curCardId);
}
};
return n([ m ], e);
}(r.UIComponent));
o.UseSelectCard = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],