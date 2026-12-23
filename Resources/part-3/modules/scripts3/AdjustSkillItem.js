AdjustSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a06c5Wy27FALoTJqi8CTypG", "AdjustSkillItem");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/SkillTable"), h = t("../../../scripts/models/SkillUpgradeModel"), u = t("../../../scripts/utils/EvName"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.btn = null;
e.titleLabel = null;
e.lvLabel = null;
e.lvNameLabel = null;
e.uniqueSkillLabel = null;
e.knackBtn = null;
e.selectTag = !1;
e.tag = 0;
e.selectTableIndex = 0;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectTag = !1;
this.tag = 0;
this.selectTableIndex = 0;
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Toggle");
this.btn.getChildByName("checkmark").active = !1;
this.titleLabel = this.getPathByNode("Bg1/TitleLabel");
this.lvLabel = this.getPathByNode("Bg1/LvLabel");
this.lvNameLabel = this.getPathByNode("Bg1/LvNameLabel");
this.uniqueSkillLabel = this.getPathByNode("Bg1/UniqueSkillLabel");
this.knackBtn = this.getPathByNode("Bg/knackbutton");
this.knackBtn.setSiblingIndex(999);
this.knackBtn.getChildByName("tip").active = !1;
this.addButtonListen(this.knackBtn, this, this.onClickKnackBtn);
this.addButtonListen(this.node, this, this.selectItemEvent, null, 150);
this.addButtonListen(this.btn, this, this.selectToggleEvent, null, 150);
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !1;
};
e.prototype.start = function() {
this.btn.active = !1;
this.bg.active = this.selectTag;
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !1;
this.setToggleInteractable(!1);
this.updateData();
};
e.prototype.setData = function(t, e, o, i, s) {
this.data = t;
this.tag = o;
this.index = i;
this.selectTableIndex = e;
this.selectTag = s;
};
e.prototype.updateData = function() {
var t = a.getItem(this.data.id, "skill");
this.titleLabel.active = !0;
this.titleLabel.getComponent(cc.Label).string = c.getText(t.Name);
if (3 != t.Type1) {
this.lvLabel.getComponent(cc.Label).string = c.getText(471) + this.data.lv + (this.data.plus ? "+" + this.data.plus : "");
var e = a.getItem(this.data.lv, "level");
this.lvNameLabel.getComponent(cc.Label).string = c.getText(e.SkillEvaluate);
this.lvLabel.active = !0;
this.lvNameLabel.active = !0;
} else {
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
}
if (1 == t.Type || 3 == t.Type1) this.setCheckOn(!1); else {
this.setCheckOn(this.data.on);
this.setToggleInteractable(this.data.on);
}
this.lvNameLabel.active = !(9 == this.data.id);
8 == this.selectTableIndex || 9 == this.selectTableIndex ? this.btn.active = !1 : this.btn.active = !0;
if (9 == this.selectTableIndex) {
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !0;
this.uniqueSkillLabel.getComponent(cc.Label).string = c.getText(t.Name);
}
};
e.prototype.selectEvent = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
this.selectKnackBtn();
};
e.prototype.selectToggleEvent = function() {
r.MessageCenter.dispatch(u.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !0,
target: this
});
};
e.prototype.selectItemEvent = function() {
r.MessageCenter.dispatch(u.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !1,
target: this
});
};
e.prototype.onClickKnackBtn = function() {
this.knackBtn.getChildByName("tip").active = !1;
r.MessageCenter.dispatch(u.EvName.SHOW_SKILL_KNACK, {
tag: this.tag
});
};
e.prototype.setCheckOn = function(t) {
this.btn.getChildByName("checkmark").active = t;
this.btn.getChildByName("Background").active = !t;
};
e.prototype.setToggleInteractable = function(t) {
this.btn.getComponent(cc.Button).interactable = !t;
};
e.prototype.selectKnackBtn = function() {
var t = this.tag >= 0 && l.SkillTable.isOpenKnack(this.data.id, 1) && this.selectTag;
this.knackBtn.active = t;
};
e.prototype.checkData = function(t) {
var e = a.getItem(t, "skill"), o = {};
o.id = t;
o.lv = l.SkillTable.getSkillLevel(t);
var i = a.getItem(o.lv, "level"), s = l.SkillTable.getQualitySkillCoefficient(e, t);
o.pgr = Math.floor(l.SkillTable.dic[t].pgr / (i.SkillPotential * s) * 100);
o.n2b = 1 == i.NeedBreak && l.SkillTable.dic[t].brlv < o.lv || o.lv >= 99 && o.lv > l.SkillTable.dic[t].brlv + 10;
o.full = o.lv >= h.SkillUpgradeModel.getSkillTopLevel(o.id);
return o;
};
return n([ d ], e);
}(p.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],