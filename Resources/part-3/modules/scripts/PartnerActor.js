PartnerActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e43c2mo9ZBCMbcGkhhTOchI", "PartnerActor");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerActor = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../mgrs/BattlePlayMgr"), c = t("../../../mgrs/BundleMgr"), p = t("../../../models/vos/RoleBaseInfo"), h = t("../../../utils/SpineUtils"), u = t("./ActorDir"), f = cc._decorator, d = f.ccclass, g = (f.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.armatureNode = null;
e.skeleton = null;
e.armatureNode1 = null;
e.skeleton1 = null;
e.bg = null;
e.label = null;
e.non = null;
e.bgSkill1 = null;
e.skillName1 = null;
e.skillDes1 = null;
e.skillCd1 = null;
e.skillProbability1 = null;
e.skillDs = null;
e.bgSkill2 = null;
e.skillName2 = null;
e.skillDes2 = null;
e.skillCd2 = null;
e.skillProbability2 = null;
e.animCompletCb = [ null, null ];
e.startActName = "stand";
e.partnerId = 0;
e.partnerSkillId = 0;
e.friendSkillId = 0;
e.bliss = 0;
e.blissGrow = 0;
e.probability = 0;
e.playerName1 = "";
e.playerName2 = "";
e.entityId = 0;
e.partnerSkillCD = 0;
e.bgSkillType = 0;
e.texts = [];
e.act = [];
e.actionType = 0;
e.actionType2 = 0;
e.actionType3 = 0;
e._dir = u.ActorDir.RIGHT;
e.helperP = cc.v3();
e.isShowBubble = !1;
e.textList = {};
e.fightType = 0;
e.scale = 2.142;
e.timeValue = 0;
return e;
}
e.prototype.onLoad = function() {
this.nameLabel = this.node.getChildByName("nameLabel");
this.armatureNode = this.node.getChildByName("spine");
this.skeleton = this.armatureNode.getComponent(sp.Skeleton);
this.armatureNode1 = this.node.getChildByName("spine1");
this.skeleton1 = this.armatureNode1.getComponent(sp.Skeleton);
this.bg = this.node.getChildByName("bg");
this.label = this.bg.getChildByName("label");
this.non = this.node.getChildByName("non");
var t = this.node.getChildByName("skillname");
t.active = !0;
t.opacity = 0;
this.skillDs = t.getChildByName("Label");
this.bgSkill1 = this.node.getChildByName("bgSkill1");
this.skillName1 = this.bgSkill1.getChildByName("skillName");
this.skillDes1 = this.bgSkill1.getChildByName("skillDes");
this.skillCd1 = this.bgSkill1.getChildByName("skillCd");
this.skillProbability1 = this.bgSkill1.getChildByName("skillProbability");
this.bgSkill1.active = !0;
this.bgSkill1.opacity = 0;
this.bgSkill2 = this.node.getChildByName("bgSkill2");
this.skillName2 = this.bgSkill2.getChildByName("skillName");
this.skillDes2 = this.bgSkill2.getChildByName("skillDes");
this.skillCd2 = this.bgSkill2.getChildByName("skillCd");
this.skillProbability2 = this.bgSkill2.getChildByName("skillProbability");
this.bgSkill2.active = !0;
this.bgSkill2.opacity = 0;
this.timeValue = setInterval(this.showBubble.bind(this), 1500);
this.node.getChildByName("ButtonNode").on("click", this.onClick, this);
var e = this;
this.skeleton.setCompleteListener(function(t) {
if (t.animation.name === e.animCompletCb[0] && e.animCompletCb[1]) {
e.animCompletCb[1]();
e.animCompletCb[0] = null;
e.animCompletCb[1] = null;
}
});
};
e.prototype.start = function() {
var t = this, e = a.getItem(this.partnerId, "Friend");
if (e) {
this.act = e.act;
this.setActionData(13, 0);
var o = "friend/" + e.model;
h.SpineUtils.setSkeletonData(this.armatureNode, o, function() {
t.skeleton.setAnimation(0, t.startActName, !0);
}, c.default.colorAvatars);
}
this.bg.active = !0;
this.bg.opacity = 0;
this.isShowBubble = !0;
this.nameLabel.active = !0;
this.skillDs.getComponent(cc.Label).string = "";
this.node.getChildByName("ButtonNode").active = !0;
this.node.getChildByName("skillname").opacity = 0;
};
e.prototype.setArmatureNodeScale = function(t) {
this.armatureNode.scale = t;
};
e.prototype.setBgPos = function(t) {
this.bg.x += t;
};
e.prototype.setNamePos = function(t) {
this.nameLabel.x += t;
};
e.prototype.setDirection = function(t) {
if (t !== this._dir) {
var e = this.armatureNode.getScale(this.helperP);
e.x *= -1;
this.armatureNode.setScale(e);
}
this._dir = t;
};
e.prototype.getDirection = function() {
return this._dir;
};
e.prototype.idle = function() {
this.startActName = "stand";
this.isShowBubble = !0;
this.nameLabel.active = !0;
this.skeleton.setAnimation(0, this.startActName, !0);
this.skillDs.getComponent(cc.Label).string = "";
this.node.getChildByName("ButtonNode").active = !0;
this.node.getChildByName("skillname").opacity = 0;
};
e.prototype.atk = function(t) {
this.showSkillName();
this.node.getChildByName("ButtonNode").active = !1;
this.bgSkill1.opacity = 0;
this.bgSkill2.opacity = 0;
this.skeleton.node.scaleX *= this.scale;
this.skeleton.node.scaleY *= this.scale;
this.nameLabel.active = !1;
this.hideBubble();
return this.playAnim(t);
};
e.prototype.resetScale = function() {
this.skeleton.node.scaleX /= this.scale;
this.skeleton.node.scaleY /= this.scale;
};
e.prototype.showSkillName = function() {
var t = a.getItem(this.partnerSkillId, "skill");
if (t) {
this.node.getChildByName("skillname").opacity = 255;
this.skillDs.getComponent(cc.Label).string = s.getText(t.Name);
}
};
e.prototype.playAnim = function(t) {
this.setActionData(11, this.partnerSkillId);
this.skeleton.timeScale = l.BattlePlayMgr.juggler.speed;
this.startActName = t;
this.skeleton.setAnimation(0, t, !1);
this.animCompletCb[0] = t;
var e = this;
return new Promise(function(t) {
e.animCompletCb[1] = function() {
t();
};
});
};
e.prototype.showBubble = function() {
if (this.texts.length && this.isShowBubble) {
var t = this.texts.shift();
if ("" != t) {
this.bg.opacity = 255;
this.label.getComponent(cc.Label).string = t;
}
} else this.bg.opacity = 0;
};
e.prototype.hideBubble = function() {
this.isShowBubble = !1;
this.texts = [];
this.bg.opacity = 0;
};
e.prototype.actionStr = function(t) {
var e = "", o = [], i = a.getItem(t, "Friend_act");
if (i) {
var n = this.playerName1, r = this.playerName2;
if (1 == i.type && i.condition1.length > 0 && i.condition1[0] == this.actionType) {
if (this.actionType < 5 || 11 == this.actionType) i.condition1[1] == this.actionType2 ? e = i.text : 0 == i.condition1[1] && 1 == this.actionType && (e = i.text); else if (5 == this.actionType || 6 == this.actionType || 7 == this.actionType || 8 == this.actionType) {
if ((5 == this.actionType || 7 == this.actionType) && this.actionType2 >= 0 && Math.floor(this.actionType2 / this.actionType3 * 100) <= i.condition1[1]) {
if (!this.textList[this.actionType]) {
e = i.text;
this.textList[this.actionType] = !0;
delete this.textList[6];
delete this.textList[8];
}
} else if ((6 == this.actionType || 8 == this.actionType) && this.actionType2 >= 0 && Math.floor(this.actionType2 / this.actionType3 * 100) > i.condition1[1]) {
e = i.text;
if (!this.textList[this.actionType]) {
e = i.text;
this.textList[this.actionType] = !0;
delete this.textList[5];
delete this.textList[7];
}
}
} else if (9 == this.actionType || 10 == this.actionType) {
for (var l = [], c = 0; c < this.actionType2.length; ++c) l.push(this.actionType2[c].id);
for (c = 0; c < this.actionType3.length; ++c) l.push(this.actionType3[c].id);
for (var p = 1; p < i.condition1.length; p++) if (0 == i.condition1[p]) {
if (!this.textList[this.actionType]) {
e = i.text;
this.textList[this.actionType] = !0;
break;
}
} else if (l.indexOf(i.condition1[p]) >= 0 && !this.textList[this.actionType]) {
e = i.text;
this.textList[this.actionType] = !0;
break;
}
} else 13 == this.actionType && (e = i.text);
"" != (e += "") && (o = e.split(","));
o.length && "" != (e = s.getText(o[Math.floor(Math.random() * o.length)])) && e.indexOf("[1]") >= 0 && (1 == i.talkname ? e = e.replace(/\[1\]/g, n) : 2 == i.talkname && (e = e.replace(/\[1\]/g, r)));
}
}
return e;
};
e.prototype.setActionData = function(t, e, o) {
void 0 === o && (o = 0);
this.actionType = t;
this.actionType2 = e;
this.actionType3 = o;
for (var i = 0; i < this.act.length; i++) {
var n = this.actionStr(this.act[i]);
"" != n && this.texts.push(n);
}
};
e.prototype.onClick = function() {
var t = this;
if (1 == this.bgSkillType) {
this.bgSkill2.opacity = 0;
if (o = a.getItem(this.friendSkillId, "Friend_skill")) {
this.bgSkill1.opacity = this.bgSkill1.opacity > 0 ? 0 : 255;
this.skillName1.getComponent(cc.Label).string = s.getText(o.name);
this.skillDes1.getComponent(cc.Label).string = s.getText(o.description);
this.skillCd1.getComponent(cc.Label).string = "";
this.skillProbability1.getComponent(cc.Label).string = "";
if (this.entityId == p.RoleBaseInfo.roleID) {
var e = "";
this.partnerSkillCD && (e = this.partnerSkillCD > 9e3 ? s.getText(6016363) : s.getText(385).replace(/\[36\]/g, this.partnerSkillCD));
this.skillCd1.getComponent(cc.Label).string = e;
o.probability, this.bliss, this.blissGrow, this.probability;
}
cc.tween(this.bgSkill1).delay(3).call(function() {
t.bgSkill1.opacity = 0;
}).start();
}
} else {
this.bgSkill1.opacity = 0;
var o;
if (o = a.getItem(this.friendSkillId, "Friend_skill")) {
this.bgSkill2.opacity = this.bgSkill2.opacity > 0 ? 0 : 255;
this.skillName2.getComponent(cc.Label).string = s.getText(o.name);
this.skillDes2.getComponent(cc.Label).string = s.getText(o.description);
this.skillCd2.getComponent(cc.Label).string = "";
this.skillProbability2.getComponent(cc.Label).string = "";
if (this.entityId == p.RoleBaseInfo.roleID) {
e = "";
this.partnerSkillCD && (e = this.partnerSkillCD > 9e3 ? s.getText(6016363) : s.getText(385).replace(/\[36\]/g, this.partnerSkillCD));
this.skillCd2.getComponent(cc.Label).string = e;
o.probability, this.bliss, this.blissGrow, this.probability;
}
cc.tween(this.bgSkill2).delay(3).call(function() {
t.bgSkill2.opacity = 0;
}).start();
}
}
};
e.prototype.setMine = function() {
var t = this.nameLabel.addComponent(cc.LabelOutline);
t.width = 2;
t.color = new cc.Color(255, 255, 255, 255);
};
e.prototype.setName = function(t) {
void 0 === t && (t = "#3D1D00");
this.nameLabel.getComponent(cc.Label).string = s.getText(6016863).replace(/\[1\]/g, this.playerName1);
this.nameLabel.color = cc.color().fromHEX(t);
};
e.prototype.onDestroy = function() {
clearInterval(this.timeValue);
h.SpineUtils.clearSkeletonData(this.armatureNode);
};
return r([ d ], e);
}(cc.Component));
o.PartnerActor = g;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/SpineUtils": "SpineUtils",
"./ActorDir": "ActorDir"
} ],