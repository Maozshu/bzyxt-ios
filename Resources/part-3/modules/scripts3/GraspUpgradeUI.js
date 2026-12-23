GraspUpgradeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c173aN9abFGFojfP7VW5TXN", "GraspUpgradeUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../model3/SkillKnackModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.graspBtn = null;
e.closeBtn = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/GraspUpgradeUI"
};
e.skillData = null;
e.quality = 0;
e.itemNumLabel = null;
e.LQLabelNode = null;
e.RQLabelNode = null;
e.DesLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemNumLabel = this.getPathByNode("Bg/costlabel").getComponent(cc.Label);
this.LQLabelNode = this.getPathByNode("Bg/item/LQlabel").getComponent(cc.Label);
this.RQLabelNode = this.getPathByNode("Bg/item/RQlabel").getComponent(cc.Label);
this.DesLabel = this.getPathByNode("Bg/item/ScrollView/view/content/richtext").getComponent(cc.RichText);
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
this.addButtonListen(this.graspBtn, this, this.onGraspCallBack);
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
this.skillData = t;
this.updateValue();
this.upDateUI();
};
e.prototype.updateValue = function() {
this.quality = p.SkillKnackModel.getSkillQuality(this.skillData.skillid);
var t = l.RoleBaseInfo.getItemNum(9901), e = p.SkillKnackModel.getSkillGraspNum(this.skillData.skillid, this.quality);
if (0 == e || t < e) {
this.graspBtn.getComponent(cc.Button).interactable = !1;
this.graspBtn.getChildByName("Background").getChildByName("Label").color = cc.color(128, 128, 128);
} else {
this.graspBtn.getComponent(cc.Button).interactable = !0;
this.graspBtn.getChildByName("Background").getChildByName("Label").color = cc.color(0);
}
var o = a.getItem("9901", "item");
this.itemNumLabel.string = r.getText(8790) + ": " + r.getText(o.Name) + ": " + t + "/" + e;
};
e.prototype.upDateUI = function() {
var t = p.SkillKnackModel.getNextQualityId(this.skillData.skillid, this.quality);
this.LQLabelNode.node.color = cc.color(p.SkillKnackModel.getQualityColor(this.quality));
this.RQLabelNode.node.color = cc.color(p.SkillKnackModel.getQualityColor(t));
this.LQLabelNode.getComponent(cc.Label).string = r.getText(p.SkillKnackModel.getQualityName(this.quality));
this.RQLabelNode.getComponent(cc.Label).string = this.quality == t ? "" : r.getText(p.SkillKnackModel.getQualityName(t));
var e = p.SkillKnackModel.getQualitySkill(this.skillData.skillid, t), o = r.getText(e.skill_quality_des).split(","), i = r.getText(e.skill_quality_LvUP_des).split(",");
this.DesLabel.string = "";
for (var s = "", n = 0; n < o.length; n++) if ("0" != o[n] && "0" != i[n]) {
s += c = r.getText(p.SkillKnackModel.getAttriName(n));
if (p.SkillKnackModel.checkAttriNumber(o[n])) {
s += r.getText(o[n]);
"0" != i[n] && o[n] != i[n] && (s += "<color= 3c78b8>    " + r.getText(i[n]) + "</color>");
s += "\r\n";
} else {
s += o[n];
var a = Math.round(100 * parseFloat(i[n])) - Math.round(100 * parseFloat(o[n]));
a > 0 ? s += "<color= 3c78b8>   +" + a / 100 + "</color>" : a < 0 && (s += "<color= d81720>   -" + -a / 100 + "</color>");
s += "\r\n";
}
} else if ("0" == o[n] && "0" != i[n]) {
var c = r.getText(p.SkillKnackModel.getAttriName(n));
p.SkillKnackModel.checkAttriNumber(i[n]) && o[n] != i[n] ? s += "<color= 3c78b8>" + c + r.getText(i[n]) + "</color>\r\n" : s += "<color= 3c78b8>" + c + i[n] + "</color>\r\n";
}
this.DesLabel.string = s;
};
e.prototype.setCompleteListener = function() {
var t = p.SkillKnackModel.getSkillQuality(this.skillData.skillid);
p.SkillKnackModel.doSkillGrasp(this.skillData.skillid, t);
};
e.prototype.updateSkillGrasp = function() {
this.updateValue();
this.upDateUI();
};
e.prototype.onGraspCallBack = function() {
h.MessageCenter.dispatch(u.EvName.CHANGE_SKILL_UI, !0);
};
e.prototype.onCloseCallBack = function() {
h.MessageCenter.dispatch(u.EvName.CHANGE_SKILL_UI, !1);
};
n([ m({
type: cc.Node,
displayName: "领悟按钮"
}) ], e.prototype, "graspBtn", void 0);
n([ m({
type: cc.Node,
displayName: "关闭按钮"
}) ], e.prototype, "closeBtn", void 0);
return n([ g ], e);
}(c.UIComponent);
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/SkillKnackModel": "SkillKnackModel"
} ],