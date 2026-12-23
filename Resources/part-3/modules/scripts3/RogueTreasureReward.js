RogueTreasureReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b26a2xJ76hG/Ydd4Dsil0eQ", "RogueTreasureReward");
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
o.RogueTreasureReward = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../model3/vos/RogueRoleInfo"), m = t("../../../../scripts/mgrs/LayerMgr"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.select = null;
e.obtained = null;
e.nameLabel = null;
e.des = null;
e.suitStatus = null;
e.suitNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("titleBg/name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.suitStatus = this.getPathByNode("suitStatus").getComponent(cc.Label);
this.addButtonListen(this.bg, this, this.onClick);
this.addButtonListen(this.suitStatus.node, this, this.onClickSuitStatus);
var e = a.getItem(this.data[1], "rogue_item");
this.setSpriteFrame(this.bg, "ui/rogue/poem" + e.rare.toString());
this.nameLabel.string = c.getText(e.name);
this.setDes();
this.obtained.active = g.RogueRoleInfo.getPreciousNum(this.data[1]) > 0;
if (e.suit > 0) {
this.suitStatus.string = this.getSuitStatusStr(e.suit);
this.suitStatus.node.active = !0;
}
};
e.prototype.setDes = function() {
var t = a.getItem(this.data[1], "rogue_item");
this.des.string = c.getText(t.description);
this.des._forceUpdateRenderData();
for (;this.des.node.height > 140; ) {
this.des.fontSize--;
this.des.lineHeight--;
this.des._forceUpdateRenderData();
}
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.ROGUE_SELECT_REWARD, this.onSelect, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.ROGUE_SELECT_REWARD, this.onSelect, this);
};
e.prototype.onSelect = function(t, e) {
this.select.active = this.data[0] == e;
};
e.prototype.onClick = function() {
if (this.select.active) {
p.RogueModel.outfitting(this.data[0]);
d.PopUpMgr.removePopUp(this.data[2]);
} else h.MessageCenter.dispatch(u.EvName.ROGUE_SELECT_REWARD, this.data[0]);
};
e.prototype.onClickSuitStatus = function() {
var t = a.getItem(this.data[1], "rogue_item"), e = this.suitNode.parent.convertToWorldSpaceAR(this.suitNode.position), o = m.LayerMgr.popUpLayer.convertToNodeSpaceAR(e);
l.RogueUtil.showSuit(t.suit, o);
};
e.prototype.getSuitStatusStr = function(t) {
var e = a.getItem(t, "rogue_suit"), o = a.getTable("rogue_item"), i = 0, s = 0;
for (var n in o) if (o[n].suit == t) {
s += 1;
g.RogueRoleInfo.getPreciousNum(n) > 0 && (i += 1);
}
var r = c.getText(6003092);
return (r = (r = r.replace(/\[3\]/g, c.getText(e.name))).replace(/\[1\]/g, i.toString())).replace(/\[2\]/g, s.toString());
};
n([ v(cc.Node) ], e.prototype, "bg", void 0);
n([ v(cc.Node) ], e.prototype, "select", void 0);
n([ v(cc.Node) ], e.prototype, "obtained", void 0);
n([ v(cc.Node) ], e.prototype, "suitNode", void 0);
return n([ y ], e);
}(r.UIComponent);
o.RogueTreasureReward = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],