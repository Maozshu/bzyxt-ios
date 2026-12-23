RogueCastUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20ef2nekwlFEYXF+1cgMOfH", "RogueCastUI");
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
o.RogueCastUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../utils3/RogueUtil"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../mgrs3/RogueMgr"), d = t("../../../model3/RogueModel"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/cast/RogueCastUI";
e.btnBack = null;
e.prepareNode = null;
e.btnAdd = null;
e.showNode = null;
e.btnPic = null;
e.nameLabel = null;
e.des = null;
e.pro = null;
e.progressBar = null;
e.btnInvestTreasure = null;
e.btnInvestSilver = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("bg/showNode/name").getComponent(cc.Label);
this.des = this.getPathByNode("bg/showNode/des").getComponent(cc.Label);
this.pro = this.getPathByNode("bg/showNode/pro").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnAdd, this, this.onClickSelect);
this.addButtonListen(this.btnPic, this, this.onClickSelect);
this.addButtonListen(this.btnInvestTreasure, this, this.onClickInvestTreasure);
this.addButtonListen(this.btnInvestSilver, this, this.onClickInvestSilver);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.ROGUE_SELECT_CAST, this.onSelect, this);
l.MessageCenter.on(h.EvName.ROGUE_INVEST, this.onInvest, this);
l.MessageCenter.on(h.EvName.ROGUE_CAST, this.onCast, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.ROGUE_SELECT_CAST, this.onSelect, this);
l.MessageCenter.off(h.EvName.ROGUE_INVEST, this.onInvest, this);
l.MessageCenter.off(h.EvName.ROGUE_CAST, this.onCast, this);
};
e.prototype.onCast = function() {
this.prepareNode.active = !0;
this.showNode.active = !1;
u.RogueMgr.initCastData();
};
e.prototype.onInvest = function() {
u.RogueMgr.getCastNum() >= u.RogueMgr.getMaxCastNum() ? d.RogueModel.cast(u.RogueMgr.castId, u.RogueMgr.investTreasureArr, u.RogueMgr.investSilver) : this.setPro();
};
e.prototype.setPro = function() {
var t = a.getText(6003435);
t = (t = t.replace(/\[1\]/g, u.RogueMgr.getCastNum().toString())).replace(/\[2\]/g, u.RogueMgr.getMaxCastNum().toString());
this.pro.string = t;
this.progressBar.progress = u.RogueMgr.getCastNum() / u.RogueMgr.getMaxCastNum();
};
e.prototype.onSelect = function(t, e) {
this.prepareNode.active = !1;
this.showNode.active = !0;
this.setSpriteFrame(this.btnPic, e.picPath);
this.nameLabel.string = e.name;
this.des.string = e.des;
u.RogueMgr.initCastData();
u.RogueMgr.castId = e.storeId;
this.setPro();
};
e.prototype.onClickInvestSilver = function() {
p.RogueUtil.showInvestSilver();
};
e.prototype.onClickInvestTreasure = function() {
p.RogueUtil.showInvestTreasure();
};
e.prototype.onClickSelect = function() {
p.RogueUtil.showSelectCast();
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ f(cc.Node) ], e.prototype, "btnBack", void 0);
n([ f(cc.Node) ], e.prototype, "prepareNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ f(cc.Node) ], e.prototype, "showNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnPic", void 0);
n([ f(cc.ProgressBar) ], e.prototype, "progressBar", void 0);
n([ f(cc.Node) ], e.prototype, "btnInvestTreasure", void 0);
n([ f(cc.Node) ], e.prototype, "btnInvestSilver", void 0);
return n([ m ], e);
}(r.UIComponent);
o.RogueCastUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],