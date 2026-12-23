TrickShowSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d4829rUyJtAPo+5NhXgtC2Z", "TrickShowSkillItem");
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
o.TrickShowSkillItem = void 0;
var r = t("../../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../../scripts/gameconfigs/AppData"), p = t("../../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../../scripts/utils/EvName"), h = t("../../../../../scripts/core/events/MessageCenter"), u = t("../../../../../scripts/models/SkillTable"), d = t("../../../../model3/TrickLotteryModel"), g = t("../../../../model3/TrickExModel"), m = t("../../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../utils3/EvName3"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btn = null;
e.bg = null;
e.tanHao = null;
e.nameLabel = null;
e.learn = null;
e.skillId = 0;
return e;
}
e.prototype.getRare = function() {
var t = r.getTable("illustartion");
for (var e in t) if (t[e].skillid == this.skillId) return t[e].rare;
return 1;
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillId = this.data;
this.nameLabel = this.getPathByNode("nameLabel").getComponent(cc.Label);
this.addButtonListen(this.btn, this, this.onClickBtn);
var e = cc.assetManager.getBundle("illustrate");
this.setSpriteFrame(this.bg, "book" + this.getRare(), !0, null, e);
this.tanHao.active = d.TrickLotteryModel.skillCanGetReward(this.skillId);
var o = r.getItem(this.skillId, "skill");
if (o) {
this.nameLabel.string = a.getText(o.Name);
var i = u.SkillTable.dic.hasOwnProperty(this.skillId) ? "learn" : "unleran";
c.lang == c.L_EN && (i += "_en");
this.setSpriteFrame(this.learn, i, !0, null, e);
}
};
e.prototype.onClickBtn = function() {
if (g.TrickExModel.isWishPool) if (g.TrickExModel.isAllGet(this.skillId)) m.default.show(a.getText(6015209), [ {
flag: 0,
name: a.getText("332")
} ]); else {
g.TrickExModel.reqSetWishId(this.skillId);
h.MessageCenter.dispatch(f.EvName3.CLOSE_POOL);
} else h.MessageCenter.dispatch(l.EvName.TRICK_LOTTERY_SHOW_TRICK, this.skillId);
};
n([ _(cc.Node) ], e.prototype, "btn", void 0);
n([ _(cc.Node) ], e.prototype, "bg", void 0);
n([ _(cc.Node) ], e.prototype, "tanHao", void 0);
n([ _(cc.Node) ], e.prototype, "learn", void 0);
return n([ v ], e);
}(p.UIComponent);
o.TrickShowSkillItem = M;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/gameconfigs/AppData": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/models/SkillTable": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/TrickExModel": "TrickExModel",
"../../../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../../../utils3/EvName3": "EvName3"
} ],