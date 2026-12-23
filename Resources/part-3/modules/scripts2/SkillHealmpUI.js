SkillHealmpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d8a02ZEoNlPG72+G4aywOzp", "SkillHealmpUI");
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
o.SkillHealmpUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/IceBedModel"), d = t("../../../scripts/models/NonBattleBuffModel"), u = t("../../../scripts/models/TrainingMpModel"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/gui/uicomponents/UIComponent"), I = t("../../../scripts/models/SkillModel"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/SkillHealmpUI";
e.sitSp = null;
e.labeldes = null;
e.labeldes1 = null;
e.labelInfo = null;
e.labelNum = null;
e.progressBar = null;
e.progress = null;
e.cancelBtn = null;
e.spineNode = null;
e.curmp = 0;
e._time = 0;
e.hyTime2Use = 0;
e.n = 0;
e.spineName = "";
e.HPLabel = null;
e.MPLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.labeldes = this.getPathByNode("Labeldes");
this.labeldes.active = !1;
this.labeldes1 = this.getPathByNode("Labeldes1");
this.labeldes1.active = !1;
this.labelInfo = this.getPathByNode("LabelInfo");
this.labelInfo.active = !1;
this.labelNum = this.getPathByNode("LabelNum");
this.labelNum.active = !1;
this.progressBar = this.getPathByNode("ProgressBar");
this.progress = this.getPathByNode("ProgressBar/bar");
this.progressBar.active = !1;
this.cancelBtn = this.getPathByNode("CancelButton");
this.cancelBtn.active = !1;
this.cancelBtn.getComponentInChildren(cc.Label).string = a.getText(333);
this.addButtonListen(this.cancelBtn, this, this.onClick);
this.sitSp = this.getPathByNode("sit_woman");
this.spineNode = this.getPathByNode("spineNode2/spineNode");
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
var e = g.UserModel.entity.sex;
this.spineName = "dazuo_boy";
1 == e && (this.spineName = "dazuo_girl");
this.HPLabel = this.getPathByNode("HPLabel");
this.MPLabel = this.getPathByNode("MPLabel");
};
e.prototype.onEnable = function() {
this.labeldes.active = !1;
this.labeldes1.active = !1;
this.labelInfo.active = !1;
this.labelNum.active = !1;
this.progressBar.active = !1;
this.cancelBtn.active = !1;
if (this.data) {
this.updateData();
this.updatePlayerStatus();
}
};
e.prototype.start = function() {
this.updateData();
this.updatePlayerStatus();
};
e.prototype.onClick = function() {
u.TrainingMpModel.endRecoverMp();
if (this.data && this.data.hasOwnProperty("useBed")) {
l.PopUpMgr.removePopUp(this.node);
c.MessageCenter.dispatch(m.EvName.SHOW_USE_BED_UI);
} else c.MessageCenter.dispatch(m.EvName.SHOW_SKILL_CHILD_UI, {
viewName: "SkillStudyUI",
scriptName: "SkillHealUI"
});
};
e.prototype.playHeal = function(t, e) {
var o = this;
this.labeldes.opacity = 255;
this.labeldes1.opacity = 255;
this.labeldes.getComponent(cc.Label).string = t;
var i = cc.tween().to(1.5, {
opacity: 0
}, {
easing: "fade"
}), s = cc.tween().delay(.5), n = cc.tween().call(function() {
if (o.data && o.data.hasOwnProperty("useBed")) {
l.PopUpMgr.removePopUp(o.node);
c.MessageCenter.dispatch(m.EvName.SHOW_USE_BED_UI);
} else c.MessageCenter.dispatch(m.EvName.SHOW_SKILL_CHILD_UI, {
viewName: "SkillStudyUI",
scriptName: "SkillHealUI"
});
c.MessageCenter.dispatch(m.EvName.CHANGE_ROLE_INFO);
}), r = cc.tween().call(function() {
o.labeldes1.getComponent(cc.Label).string = e;
cc.tween(o.labeldes1).sequence(i, s, n).start();
});
cc.tween(this.labeldes).sequence(i, s, r).start();
};
e.prototype.updateData = function() {
this.progress.width = 0;
this.labelInfo.active = !1;
this.progressBar.active = !1;
this.labeldes.active = !1;
this.labeldes1.active = !1;
if (this.data) {
if (0 == this.data.type) {
this.labelInfo.active = !0;
this.labelNum.active = !0;
this.progressBar.active = !0;
this.cancelBtn.active = !0;
this.setRestorMp();
} else if (1 == this.data.type) {
var t = g.UserModel.entity;
this.labeldes.active = !0;
this.labeldes.getComponent(cc.Label).string = "";
this.labeldes1.getComponent(cc.Label).string = "";
this.labeldes1.active = !0;
this.playHeal(a.getText(83).replace(/\[4\]/g, t.name), a.getText(84).replace(/\[4\]/g, t.name));
} else if (2 == this.data.type) {
t = g.UserModel.entity;
this.labeldes.active = !0;
this.labeldes.getComponent(cc.Label).string = "";
this.labeldes1.getComponent(cc.Label).string = "";
this.labeldes1.active = !0;
this.playHeal(a.getText(85).replace(/\[4\]/g, t.name), a.getText(86).replace(/\[4\]/g, t.name));
}
2 == this.data.type ? this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + this.spineName, "liaoshang", this.spineNode.scale) : (this.data.type, 
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + this.spineName, "yunqi", this.spineNode.scale));
}
};
e.prototype.setCompleteListener = function() {
if (this.data && this.data.hasOwnProperty("type")) if (2 == this.data.type) {
g.UserModel.entity.regenerate();
I.SkillModel.reqUploadHeal();
} else if (1 == this.data.type) {
g.UserModel.entity.breathe();
I.SkillModel.reqUploadHeal();
}
};
e.prototype.setRestorMp = function() {
var t = "";
for (var e in d.NonBattleBuffModel.tbbByID) {
var o = d.NonBattleBuffModel.tbbByID[e];
23 == (s = r.getItem(o.id, "buff")).Effect && d.NonBattleBuffModel.getBonus(o.id) > 0 && ("" == t ? t = "[" + a.getText(s.Name) + "]" : t += ",[" + a.getText(s.Name) + "]");
}
for (var i = g.UserModel.entity.statusEffects.begin(); i.data; ) {
var s, n = i.data;
23 == (s = r.getItem(n.id, "buff")).Effect && ("" == t ? t = "[" + a.getText(s.Name) + "]" : t += ",[" + a.getText(s.Name) + "]");
i.next();
}
if (h.IceBedModel.getIceBed()) {
var c = h.IceBedModel.getIceBedObj();
"" == t ? t = "[" + a.getText(c.name) + "]" : t += ",[" + a.getText(c.name) + "]";
}
f.RoleBaseInfo.isvip && ("" == t ? t = "[" + a.getText("4563") + "]" : t += ",[" + a.getText("4563") + "]");
"" != t && (this.labelInfo.getComponent(cc.Label).string = a.getText(62031).replace(/\[\]/, t));
this.curmp = g.UserModel.entity.mp.remaining;
this._time = p.TimeMgr.getSTimestamp();
this.hyTime2Use = u.TrainingMpModel.hyTime;
};
e.prototype.changeProgressBar = function() {
var t = this, e = p.TimeMgr.getSTimestamp(), o = .001 * (e - this._time);
this._time = e;
o < 0 && (o = 0);
var i = g.UserModel.entity;
if (this.curmp < i.mp.limit) {
if (this.hyTime2Use > 0) {
this.hyTime2Use -= 1e3 * o;
if (this.hyTime2Use < 0) {
var s = d.NonBattleBuffModel.getStatus(1043);
s && d.NonBattleBuffModel.removeStatus(s);
this.hyTime2Use = 0;
}
}
this.n += u.TrainingMpModel.getTrainingSpeed() * o;
cc.log("回气速度值 " + u.TrainingMpModel.getTrainingSpeed());
for (;this.n > 1; ) {
var n = Math.floor(this.n), r = i.mp.limit - this.curmp;
n = n < r ? n : r;
this.curmp += n;
this.n -= n;
if (this.curmp >= i.mp.limit) {
v.default.show(a.getText(918), [ {
flag: 0,
name: a.getText(634)
} ], function() {
t.onClick(null);
}, "", !1);
break;
}
}
var c = a.getText(4292) + " [" + Math.floor(this.curmp) + "/" + Math.floor(i.mp.limit) + "]";
this.labelNum.getComponent(cc.Label).string = c;
var l = Math.floor(this.curmp) / Math.floor(i.mp.limit), h = this.progressBar.width;
this.progress.width = l * h;
}
};
e.prototype.updatePlayerStatus = function() {
var t = g.UserModel.entity;
this.HPLabel.getComponent(cc.Label).string = a.getText(2) + " :  " + Math.floor(t.hp.remaining) + "/" + Math.floor(t.hp.limit) + "(" + Math.floor(t.hp.limit / t.hp.finalValue * 100) + "%)";
this.MPLabel.getComponent(cc.Label).string = a.getText(3) + " :  " + Math.floor(t.mp.remaining) + "/" + Math.floor(t.mp.limit);
};
e.prototype.update = function() {
this.data && 0 == this.data.type && this.changeProgressBar();
};
return n([ b ], e);
}(y.UIComponent);
o.SkillHealmpUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/IceBedModel": void 0,
"../../../scripts/models/NonBattleBuffModel": void 0,
"../../../scripts/models/SkillModel": void 0,
"../../../scripts/models/TrainingMpModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],