SkinItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "40c0fEb6v9L07jis0gjaypo", "SkinItem");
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
o.SkinItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/SkinModel"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/models/SkillTable"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.preview = null;
e.btnPlay = null;
e.notObtained = null;
e.btnUse = null;
e.inUseNode = null;
e.btnCancel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.notObtained = this.getPathByNode("notObtained").getComponent(cc.Label);
this.addButtonListen(this.btnPlay, this, this.onClickPlay);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.addButtonListen(this.btnUse, this, this.onClickUse);
var e = p.SkinModel.isHaveSkin(this.data) ? "1" : "2";
this.setSpriteFrame(this.node, "ui/skin/frame_skin" + e);
var o = c.getItem(this.data, "skillskin");
this.nameLabel.string = a.getText(o.name);
p.SkinModel.setIllustratePic(this.preview, o.skill, this);
this.refresh();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.SKIN_EQUIP, this.onEquip, this);
l.MessageCenter.on(h.EvName.SKIN_REMOVE, this.onRemove, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.SKIN_EQUIP, this.onEquip, this);
l.MessageCenter.off(h.EvName.SKIN_REMOVE, this.onRemove, this);
};
e.prototype.onClickPlay = function() {
p.SkinModel.showSkinAnimation(this.data);
};
e.prototype.refresh = function() {
this.notObtained.node.active = !1;
this.btnUse.active = !1;
this.inUseNode.active = !1;
p.SkinModel.isHaveSkin(this.data) ? p.SkinModel.isInUseSkin(this.data) ? this.inUseNode.active = !0 : this.btnUse.active = !0 : this.notObtained.node.active = !0;
};
e.prototype.onRemove = function() {
this.refresh();
};
e.prototype.onEquip = function() {
this.refresh();
};
e.prototype.onClickCancel = function() {
var t = c.getItem(this.data, "skillskin");
p.SkinModel.remove(t.skill);
};
e.prototype.onClickUse = function() {
var t = c.getItem(this.data, "skillskin");
if (!d.SkillTable.dic[t.skill]) {
var e = c.bigSkill[t.skill];
if (!d.SkillTable.getKnackUniqueSkills(e).includes(t.skill)) {
u.default.show(a.getText(6002393));
return;
}
}
var o = c.getItem(this.data, "skillskin");
p.SkinModel.equip(o.skill, this.data);
};
n([ f(cc.Node) ], e.prototype, "preview", void 0);
n([ f(cc.Node) ], e.prototype, "btnPlay", void 0);
n([ f(cc.Node) ], e.prototype, "btnUse", void 0);
n([ f(cc.Node) ], e.prototype, "inUseNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ m ], e);
}(r.UIComponent);
o.SkinItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SkinModel": "SkinModel"
} ],