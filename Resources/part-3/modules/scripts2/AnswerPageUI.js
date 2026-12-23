AnswerPageUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "81f0aO8GWxF6oKWBGdd3Usk", "AnswerPageUI");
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
o.AnswerPageUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/ExaminationModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/utils/MadUtilsTS"), m = t("../../../scripts/utils/LayerMask"), v = cc._decorator, y = v.ccclass, I = v.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "Question/Paper";
e.title = null;
e.proTxt = null;
e.fullTxt = null;
e.crrTxt = null;
e.awardTxt = null;
e.qTxt = null;
e.txtList = [];
e.finishTxt = null;
e.nextBtn = null;
e.lamp = null;
e.popLayer = null;
e.popText = null;
e.teacherPng = null;
e.guData = null;
e.tongData = null;
e.player = null;
e.isActive = !1;
e.rightArr = [];
e.answerArr = [];
e.qArr = [];
e.crrCount = 0;
e.count = 0;
e.countDown = 0;
e.qId = 0;
e.selection = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.initPerson("p_0", l.ExamModel.generateFakeData());
this.player = this.initPerson("p_1", u.RoleOtherInfo.getRoleCoatBaseData());
this.initPerson("p_2", l.ExamModel.generateFakeData());
};
e.prototype.initPerson = function(t, e) {
var o = this.getPathByNode(t);
if (o && 0 == o.childrenCount) {
var i = g.UserModel.getPlayerAvatar("p_0");
f.MadUtilsTS.changeLayerFor(i, m.LayerMask.default);
o.addChild(i);
var s = i.getComponent("PlayerAvatar");
s.refreshLook(e, !0, "stand_B");
return s;
}
};
e.prototype.start = function() {
this.teacherPng.setAnimation(0, "01", !0);
this.updatePage();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.UPDATE_ANSWER_PAGE, this.onAnswerCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.UPDATE_ANSWER_PAGE, this.onAnswerCallBack, this);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.crrCount = t.rightNum;
this.qArr = t.questionList;
this.count = t.currentAnswerNum;
this.isActive = e;
this.rightArr = [];
this.rightArr = t.hasOwnProperty("historyRightList") ? t.historyRightList : [];
this.proTxt.string = r.getText(6008).replace(/\[1\]/, this.count + 1).replace(/\[2\]/, this.qArr.length);
var o = a.getItem(t.paperId, "paper"), i = r.getText(7021);
this.rightArr.length == this.qArr.length ? i += r.getText(791) : i += r.getText(o.reward_text);
this.fullTxt.string = i;
this.teacherPng.skeletonData = this.isActive ? this.tongData : this.guData;
};
e.prototype.updatePage = function() {
this.player.setAnimation("stand_B");
this.qId = this.qArr[this.count];
var t = a.getItem(this.qId, "question"), e = t.real, o = [ "A", "B", "C", "D" ];
this.title.string = r.getText(6386).replace(/\[1\]/, this.count + 1);
this.proTxt.string = r.getText(6008).replace(/\[1\]/, this.count + 1).replace(/\[2\]/, this.qArr.length);
this.crrTxt.string = r.getText(6383).replace(/\[1\]/, this.crrCount);
this.popLayer.active = !1;
this.awardTxt.string = r.getText(6385).replace(/\[1\]/, this.hasBeenCorrected(this.qId) ? r.getText(791) : r.getText(t.reward_num));
var i = r.getText(t.text);
this.qTxt.string = i;
this.answerArr = this.doRandom(e);
for (var s = 0; s < this.answerArr.length; s++) {
this.txtList[s].getChildByName("Label").getComponent(cc.Label).string = o[s] + "." + r.getText(this.answerArr[s]);
this.txtList[s].getComponent(cc.Toggle).isChecked = !1;
}
this.nextBtn.active = !1;
for (var n = 0; n < this.txtList.length; n++) {
this.txtList[n].getChildByName("SpriteR").active = !1;
this.txtList[n].getChildByName("SpriteW").active = !1;
}
this.lamp.active = !1;
this.setChooseInteractable(!0);
};
e.prototype.onAnswerCallBack = function(t, e) {
if (e.close) c.PopUpMgr.removePopUp(this.node); else {
var o = this.selection;
this.count++;
for (var i = 0; i < this.answerArr.length; i++) this.answerArr[i] == e.rightAnswer && (o = i);
if (1 == e.right) {
this.crrCount++;
this.crrTxt.string = r.getText(6383).replace(/\[1\]/, this.crrCount);
this.teacherPng.setAnimation(0, "02", !1);
this.teacherPng.setCompleteListener(this.onActionFinish.bind(this));
} else {
this.awardTxt.string = r.getText(6389) + [ "A", "B", "C", "D" ][o];
this.teacherPng.setAnimation(0, "03", !1);
this.teacherPng.setCompleteListener(this.onActionFinish.bind(this));
this.txtList[this.selection].getChildByName("SpriteW").active = !0;
}
this.popText.string = r.getText(e.right ? 6384 : 6388);
this.popLayer.active = !0;
this.nextBtn.active = !0;
if (this.count >= this.qArr.length || 1 == e.finish) {
this.nextBtn.active = !1;
this.finishTxt.node.active = !0;
this.countDown = 3;
}
this.txtList[o].getChildByName("SpriteR").active = !0;
}
};
e.prototype.onActionFinish = function() {
this.teacherPng.setAnimation(0, "01", !0);
this.teacherPng.setCompleteListener(function() {});
this.popLayer.active = !1;
this.lamp.active = !1;
this.player.setAnimation("stand_B");
};
e.prototype.onSelectCallBack = function(t, e) {
var o = parseInt(e);
this.selection = o;
this.lamp.active = !0;
l.ExamModel.answerQuestion(this.qId, this.answerArr[o]);
this.setChooseInteractable(!1);
this.player.setAnimation("stand_Bs");
};
e.prototype.setChooseInteractable = function(t) {
for (var e = 0; e < this.txtList.length; ++e) this.txtList[e].getComponent(cc.Toggle).interactable = t;
};
e.prototype.onNextBtn = function() {
if (this.count >= this.qArr.length) l.ExamModel.answerResult(); else {
"01" != this.teacherPng.animation && this.teacherPng.setAnimation(0, "01", !0);
this.updatePage();
}
};
e.prototype.onBackBtn = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.hasBeenCorrected = function(t) {
for (var e = 0; e < this.rightArr.length; e++) if (this.rightArr[e] == t) return !0;
return !1;
};
e.prototype.doRandom = function(t) {
for (var e = [], o = t.slice(0), i = 0; i < t.length; i++) {
var s = Math.floor(Math.random() * o.length);
e.push(o[s]);
o.splice(s, 1);
}
return e;
};
e.prototype.update = function(t) {
if (this.countDown > 0) {
this.finishTxt.string = r.getText(this.isActive ? 7017 : 6390).replace(/\[1\]/, Math.floor(this.countDown));
this.countDown - t < 0 && l.ExamModel.answerResult();
this.countDown -= t;
}
};
n([ I(cc.Label) ], e.prototype, "title", void 0);
n([ I(cc.Label) ], e.prototype, "proTxt", void 0);
n([ I(cc.Label) ], e.prototype, "fullTxt", void 0);
n([ I(cc.Label) ], e.prototype, "crrTxt", void 0);
n([ I(cc.Label) ], e.prototype, "awardTxt", void 0);
n([ I(cc.Label) ], e.prototype, "qTxt", void 0);
n([ I(cc.Node) ], e.prototype, "txtList", void 0);
n([ I(cc.Label) ], e.prototype, "finishTxt", void 0);
n([ I(cc.Node) ], e.prototype, "nextBtn", void 0);
n([ I(cc.Node) ], e.prototype, "lamp", void 0);
n([ I(cc.Node) ], e.prototype, "popLayer", void 0);
n([ I(cc.Label) ], e.prototype, "popText", void 0);
n([ I(sp.Skeleton) ], e.prototype, "teacherPng", void 0);
n([ I(sp.SkeletonData) ], e.prototype, "guData", void 0);
n([ I(sp.SkeletonData) ], e.prototype, "tongData", void 0);
return n([ y ], e);
}(p.UIComponent);
o.AnswerPageUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ExaminationModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],