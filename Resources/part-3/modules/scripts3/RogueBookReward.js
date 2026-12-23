RogueBookReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60c99oGINZElaVN6ecM+Ll2", "RogueBookReward");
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
o.RogueBookReward = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../model3/vos/RogueRoleInfo"), m = t("../../../model3/TrickLotteryModel"), f = t("../../../model3/SkillKnackModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.select = null;
e.skillType = null;
e.nameLabel = null;
e.des = null;
e.status = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("titleBg/name").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.status = this.getPathByNode("status").getComponent(cc.Label);
this.addButtonListen(this.bg, this, this.onClick);
var e = this.data[1].toString(), o = parseInt(e), i = a.getItem(o, "rogue_book");
this.setSpriteFrame(this.bg, "ui/rogue/book" + i.rare.toString());
this.setSpriteFrame(this.skillType, "ui/rogue/skill" + i.type.toString());
this.nameLabel.string = c.getText(i.name);
this.des.string = c.getText(i.description);
this.status.string = this.getStatusStr();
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
e.prototype.isCanUp = function() {
for (var t = this.data[1].toString(), e = parseInt(t), o = a.getItem(e, "rogue_book"), i = m.TrickLotteryModel.getTrickIds(o.skill[0], f.SkillKnackModel.maxQuality), s = 0; s < i.length; s++) if (!g.RogueRoleInfo.KnackObjs.includes(i[s])) return !0;
return !1;
};
e.prototype.getStatusStr = function() {
var t = parseInt(this.data[1]), e = p.RogueModel.getBookNum(t);
return l.RogueUtil.isBookHaveGrasp(t) ? 0 == e ? c.getText(6003154) : this.isCanUp() ? c.getText(6002700) : c.getText(202201276) : 0 == e ? c.getText(6003154) : c.getText(202201276);
};
n([ _(cc.Node) ], e.prototype, "bg", void 0);
n([ _(cc.Node) ], e.prototype, "select", void 0);
n([ _(cc.Node) ], e.prototype, "skillType", void 0);
return n([ v ], e);
}(r.UIComponent);
o.RogueBookReward = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/SkillKnackModel": "SkillKnackModel",
"../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],