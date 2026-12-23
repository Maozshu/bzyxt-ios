SkillTreeSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c3cc2So9jlGhqfuHEB4Cb63", "SkillTreeSkillItem");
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
o.SkillTreeSkillItem = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/SkillTable"), h = t("../../../model3/SkillKnackModel"), u = t("../../../../scripts/mgrs/LayerMgr"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/gameconfigs/AppData"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.learn = null;
e.skillId = 0;
e.notGrasp = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClickBtn);
this.setMyData();
this.setBg();
this.setNameLabel();
this.setLearn();
};
e.prototype.setData = function(t, e) {
this.skillId = t;
this.notGrasp = e;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.UPDATE_SKILL_GRASP, this.updateLearn, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.UPDATE_SKILL_GRASP, this.updateLearn, this);
};
e.prototype.updateLearn = function() {
this.setLearn();
};
e.prototype.setLearn = function() {
var t = !1;
t = this.notGrasp ? l.SkillTable.dic.hasOwnProperty(this.skillId) : h.SkillKnackModel.getSkillQuality(this.skillId) >= this.skillCf.ed_quality;
this.setSpriteFrame(this.learn, t ? "learn" : "unleran", !0, null, cc.assetManager.getBundle("illustrate"));
};
e.prototype.getIllustrateCf = function() {
var t = a.getTable("illustartion");
for (var e in t) if (t[e].skillid == this.skillId) return t[e];
return null;
};
e.prototype.setMyData = function() {
this.skillCf = a.getItem(this.skillId, "skill");
this.illustrateCf = this.getIllustrateCf();
};
e.prototype.setBg = function() {
var t = cc.assetManager.getBundle("illustrate"), e = this.illustrateCf.rare, o = this.notGrasp ? e : Math.max(4, e);
this.setSpriteFrame(this.node, "book" + o.toString(), !0, null, t);
};
e.prototype.setNameLabel = function() {
if (this.notGrasp) this.nameLabel.string = r.getText(this.skillCf.Name); else {
var t = this.getGraspName();
0 == t ? m.lang == m.L_EN ? this.nameLabel.string = r.getText(this.skillCf.Name) + "·" + r.getText(8109) : this.nameLabel.string = r.getText(this.skillCf.Name) + "\n·\n" + r.getText(8109) : this.nameLabel.string = r.getText(t);
}
};
e.prototype.onClickBtn = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/ShowSkillUI1", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.getComponent("ShowSkillUI1");
p.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
s.setData(t.illustrateCf);
});
};
e.prototype.getGraspName = function() {
return a.getTable("skill_quality")[this.skillId][this.skillCf.ed_quality].name;
};
n([ v(cc.Node) ], e.prototype, "learn", void 0);
return n([ y ], e);
}(c.UIComponent);
o.SkillTreeSkillItem = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SkillKnackModel": "SkillKnackModel"
} ],