RogueGetBookUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d932a3R+KRMppbW9oOo9CBw", "RogueGetBookUI");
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
o.RogueGetBookUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/RogueModel"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../utils3/RogueUtil"), h = t("../../model3/vos/RogueRoleInfo"), u = t("../../model3/TrickLotteryModel"), d = t("../../model3/SkillKnackModel"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueGetBookUI";
e.getItem = null;
e.skill = null;
e.graspLayout = null;
e.trickItem = null;
e.animBox = null;
e.skillId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getItem = this.getPathByNode("bg/area/getItem").getComponent(cc.Label);
this.skill = this.getPathByNode("bg/area/skill").getComponent(cc.Label);
this.trickItem = this.getPathByNode("bg/graspLayout/trickItem");
this.animBox = this.getPathByNode("animBox");
this.trickItem.removeFromParent(!1);
this.animBox.active = !1;
var e = a.getItem(this.data, "rogue_book");
this.getItem.string = p.getText(6002283).replace(/\[1\]/g, p.getText(e.name));
this.skillId = e.skill[0];
var o = a.getItem(this.skillId, "skill"), i = 6001917;
if (l.RogueUtil.isBookHaveGrasp(this.data)) {
this.graspLayout.active = !0;
this.loadItems();
c.RogueModel.getBookNum(this.data) > 1 && (i = 6003771);
}
this.skill.string = p.getText(i).replace(/\[1\]/g, p.getText(o.Name));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.trickItem.destroy();
};
e.prototype.getQualityStr = function(t) {
return "<color=" + [ "", "#009F47", "#3C78B8", "#B8258D", "#F76B00", "#D81720" ][t] + ">" + p.getText([ 0, 6000433, 6000434, 6000435, 6000436, 6000437 ][t]) + "</c>";
};
e.prototype.getTrickIds = function() {
for (var t = h.RogueRoleInfo.KnackObjs, e = [], o = 0; o < t.length; o++) a.getItem(t[o], "skill_Trick").Trick_use_skill == this.skillId && e.push(t[o]);
return e;
};
e.prototype.getLowQuality = function(t, e) {
for (var o = d.SkillKnackModel.maxQuality, i = 0; i < e.length; i++) {
var s = a.getItem(e[i], "skill_Trick");
s.Trick_des_group == t.Trick_des_group && s.Trick_quality < t.Trick_quality && (o = s.Trick_quality);
}
return o;
};
e.prototype.addItem = function(t) {
var e = cc.instantiate(this.trickItem);
e.getComponent(cc.RichText).string = t;
this.graspLayout.addChild(e);
};
e.prototype.loadItems = function() {
this.graspLayout.removeAllChildren();
var t = this.getTrickIds();
if (1 == c.RogueModel.getBookNum(this.data)) {
this.animBox.active = !1;
for (var e = 0; e < t.length; e++) {
var o = a.getItem(t[e], "skill_Trick"), i = p.getText(o.nameID).split("-")[0] + ":" + this.getQualityStr(o.Trick_quality);
this.addItem(i);
}
} else {
this.animBox.active = !0;
var s = u.TrickLotteryModel.getTrickIds(this.skillId, d.SkillKnackModel.maxQuality);
for (e = 0; e < s.length; e++) {
o = a.getItem(s[e], "skill_Trick");
var n = this.getLowQuality(o, t);
if (n < d.SkillKnackModel.maxQuality) {
i = p.getText(o.nameID).split("-")[0] + ":" + this.getQualityStr(n) + "->" + this.getQualityStr(d.SkillKnackModel.maxQuality);
this.addItem(i);
}
}
}
};
n([ f(cc.Node) ], e.prototype, "graspLayout", void 0);
return n([ m ], e);
}(r.UIComponent);
o.RogueGetBookUI = y;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/RogueModel": "RogueModel",
"../../model3/SkillKnackModel": "SkillKnackModel",
"../../model3/TrickLotteryModel": "TrickLotteryModel",
"../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../utils3/RogueUtil": "RogueUtil"
} ],