RSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eac923ozP9NepUmieArdXRa", "RSkillItem");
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
o.RSkillItem = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../utils3/RogueUtils"), u = t("../../../model3/RogueRoleModel"), d = t("../../../model3/RogueModel"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.btn = null;
e.titleLabel = null;
e.mark = null;
e.knackBtn = null;
e.selectTag = !1;
e.tag = 0;
e.selectTableIndex = 0;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.btn = this.getPathByNode("Toggle");
this.btn.getChildByName("checkmark").active = !1;
this.addButtonListen(this.btn, this, this.selectToggleEvent, null, 150);
this.titleLabel = this.getPathByNode("Bg1/TitleLabel");
this.mark = this.getPathByNode("tip");
this.knackBtn = this.getPathByNode("Bg/knackbutton");
this.knackBtn.setSiblingIndex(999);
this.addButtonListen(this.knackBtn, this, this.onClickKnackBtn);
this.addButtonListen(this.node, this, this.selectItemEvent, null, 150);
this.mark.active = !1;
};
e.prototype.start = function() {
this.btn.active = !1;
this.bg.active = this.selectTag;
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
var t = p.getItem(this.data.id, "skill");
this.titleLabel.getComponent(cc.Label).string = l.getText(h.RogueUtils.getSkillName(this.data.id));
if (1 == t.Type || 3 == t.Type1) this.setCheckOn(!1); else {
this.setCheckOn(this.data.on);
this.setToggleInteractable(this.data.on);
}
8 == this.selectTableIndex || 9 == this.selectTableIndex ? this.btn.active = !1 : this.btn.active = !0;
this.mark.active = u.RogueRoleModel.getItemNewTag(this.data.id, "skill") > 0;
};
e.prototype.selectEvent = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
this.mark.active = !1;
u.RogueRoleModel.setItemChecked(this.data.id, "skill");
this.selectKnackBtn();
};
e.prototype.selectKnackBtn = function() {
var t = this.tag >= 0 && h.RogueUtils.isOpenKnack(this.data.id, 1, d.RogueModel.season) && this.selectTag;
this.knackBtn.active = t;
};
e.prototype.setCheckOn = function(t) {
this.btn.getChildByName("checkmark").active = t;
this.btn.getChildByName("Background").active = !t;
};
e.prototype.setToggleInteractable = function(t) {
this.btn.getComponent(cc.Button).interactable = !t;
};
e.prototype.selectToggleEvent = function() {
r.MessageCenter.dispatch(c.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !0,
target: this
});
};
e.prototype.selectItemEvent = function() {
r.MessageCenter.dispatch(c.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !1,
target: this
});
};
e.prototype.onClickKnackBtn = function() {
this.knackBtn.getChildByName("tip").active = !1;
r.MessageCenter.dispatch(c.EvName.SHOW_SKILL_KNACK, {
tag: this.tag
});
};
return n([ g ], e);
}(a.UIComponent);
o.RSkillItem = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/RogueRoleModel": "RogueRoleModel",
"../../../utils3/RogueUtils": "RogueUtils"
} ],