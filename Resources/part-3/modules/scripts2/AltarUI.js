AltarUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60724s8+ahHGquQVBbPwqrp", "AltarUI");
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
o.AltarUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/models/CopyTeamModel"), p = t("../../../../scripts/models/UserModel"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../../scripts/gameconfigs/CFMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), m = t("../../../../scripts/gui/uicomponents/Alert"), v = t("../../../../scripts/mgrs/StoryDialogMgr"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.levelId = 0;
e.dialogues = [];
e.prefabName = "dragonfubeUI/AltarUI";
e.dragonArmatures = {};
e.dialogLayer = null;
e.btnListNode = [];
e.conclusionContainer = null;
e.conclusionText = null;
e.dragonData = {};
e.prizeDialogueId = 0;
e.closeBtn = null;
e.altarbtn = null;
e.altarbtn1 = null;
e.dialogueNode = null;
e.answerId = 0;
e.dragonId = 1;
e.currentShowStr = "";
e.isComplete = !1;
e.timeIdAy = [];
e.wordIndex = 0;
e.fieldId = 0;
e.islock = !1;
e.conclusionList = [];
e.answerlist = [];
e.optionsIndexs = [];
e.listBtn = [];
e.dragonActionState = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.closeBtn = this.getPathByNode("btnNode/backButton");
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("bg/spine" + Number(e + 1).toString());
this.dragonArmatures[Number(e + 1)] = o;
}
var i = this.getPathByNode("bg/player"), s = p.UserModel.getPlayerRole();
s.getComponent("Player").showFashionAnim = !1;
i.addChild(s);
for (e = 0; e < 3; e++) {
var n = this.getPathByNode("bg/dialogue/options" + Number(e + 1)), r = this.getPathByNode("bg/dialogue/options" + Number(e + 1) + "/Label");
this.btnListNode.push(r);
this.listBtn.push(n);
this.addButtonListen(n, this, this.onSelectCallBack, e);
}
this.conclusionContainer = this.getPathByNode("bg/dialogue/bubble");
this.conclusionContainer.active = !1;
this.conclusionText = this.getPathByNode("bg/dialogue/bubble/label").getComponent(cc.Label);
this.altarbtn = this.getPathByNode("bg/altar/altarUnprepared");
this.altarbtn1 = this.getPathByNode("bg/altar/altarPrepared");
this.addButtonListen(this.altarbtn, this, this.onAltarCallBack);
this.addButtonListen(this.altarbtn1, this, this.onAltarCallBack);
this.dialogueNode = this.getPathByNode("bg/dialogue");
};
e.prototype.start = function() {};
e.prototype.showConclusionText = function(t) {
if (0 != t) {
this.dragonArmatures[this.dragonId].getComponent(sp.Skeleton).setAnimation(0, "shuohua", !0);
this.currentShowStr = u.getText(t);
this.conclusionText.string = "";
this.conclusionContainer.active = !0;
this.typerEffect(this.currentShowStr + "   ", 120, this.backFun.bind(this));
} else {
this.conclusionContainer.active = !1;
l.CopyTeamModel.reqMakeWishDragon(this.answerId + 1);
}
};
e.prototype.typerEffect = function(t, e, o) {
for (var i = this.conclusionText, s = t.split(""), n = s.length, r = this, a = 0; a < n; ++a) {
var c = setTimeout(function() {
i.string = i.string + s[r.wordIndex++];
Number(r.wordIndex) > n - 1 && null != o && o();
}.bind(this), e * a);
this.timeIdAy.push(c);
}
};
e.prototype.cleanTimeValue = function() {
this.isComplete = !0;
this.currentShowStr.split("").length;
for (var t = 0; t < this.timeIdAy.length; t++) clearTimeout(this.timeIdAy[t]);
this.currentShowStr = "";
this.wordIndex = 0;
this.timeIdAy = [];
};
e.prototype.backFun = function() {
var t = this;
this.cleanTimeValue();
if (this.prizeDialogueId > 0) {
this.dragonData && this.dragonData.hasOwnProperty("rewardArray") && v.default.addShowRewardUI1(this.dragonData.rewardArray, 0, this.dragonData.equipObj, null, function() {
t.startQuestionBtn();
});
this.prizeDialogueId = 0;
} else if (this.fieldId > 0) {
this.fieldId = 0;
this.initQuestionBtns();
} else l.CopyTeamModel.reqMakeWishDragon(this.answerId + 1);
this.conclusionContainer.active = !1;
0 != this.dragonId && this.dragonArmatures[t.dragonId].getComponent(sp.Skeleton).setAnimation(0, "stand", !0);
};
e.prototype.startQuestionBtn = function() {
this.optionsIndexs.length > 0 ? this.getNowAnswerList() : this.getAnswers();
this.initQuestionBtns();
};
e.prototype.initQuestionBtns = function() {
this.hideQuestionBtns();
if (this.fieldId > 0) this.showConclusionText(this.fieldId); else {
this.islock = !1;
for (var t = 0; t < 3; t++) if (t < this.answerlist.length) {
this.btnListNode[t].getComponent(cc.Label).string = u.getText(this.answerlist[t]);
this.listBtn[t].active = !0;
} else this.listBtn[t].active = !1;
}
};
e.prototype.getNowAnswerList = function() {
this.getAnswers();
for (var t = 0; t < this.optionsIndexs.length; t++) {
this.answerId = this.optionsIndexs[t] - 1;
this.levelId++;
this.getAnswers();
}
};
e.prototype.getAnswers = function() {
var t = this.dialogues[this.levelId];
if (t) for (var e = 0; e < t.length; e++) if (0 == t[e].UpperAnswer || t[e].UpperAnswer == this.answerlist[this.answerId]) {
this.conclusionList = t[e].conclusion;
this.answerlist = t[e].answer;
this.fieldId = t[e].field;
break;
}
};
e.prototype.onSelectCallBack = function(t) {
if (!this.islock) {
this.islock = !0;
this.answerId = t.node.tag1;
this.showConclusionText(this.conclusionList[this.answerId]);
this.hideQuestionBtns();
this.levelId == this.dialogues.length - 1 && (this.closeBtn.active = !1);
}
};
e.prototype.onCloseCallBack = function() {
this.cleanTimeValue();
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onAltarCallBack = function(t) {
if (l.CopyTeamModel.judgeCallDragon()) {
t.getComponent(cc.Button).interactable = !1;
var e = this;
c.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer);
var s = i.addComponent("PromptUI");
s.setData(u.getText("7593"), !1, function() {
e.altarbtn.getComponent(cc.Button).interactable = !0;
e.altarbtn1.getComponent(cc.Button).interactable = !0;
}, function() {
l.CopyTeamModel.reqCallDragon();
});
s.setClickTime(3);
});
} else m.default.show(u.getText("7847"));
};
e.prototype.setData = function(t) {
this.dragonData = t;
if (this.dragonData.hasOwnProperty("currentDragonId")) {
this.altarbtn.getComponent(cc.Button).interactable = !1;
this.dragonData.hasOwnProperty("isDragonPrize") && (this.prizeDialogueId = this.dragonData.dialogue);
this.closeBtn.active = !0;
this.altarbtn.active = !1;
this.altarbtn1.getComponent(cc.Button).interactable = !1;
this.altarbtn1.active = !0;
this.dragonId = this.dragonData.currentDragonId;
this.answerId = 0;
this.levelId = 0;
this.islock = !1;
this.optionsIndexs = [];
this.initQuestions();
this.dragonData.hasOwnProperty("options") && (this.optionsIndexs = this.dragonData.options);
for (var e in this.dragonArmatures) Number(e) == this.dragonId && (this.dragonArmatures[this.dragonId].active = !0);
var o = this, i = this.dragonArmatures[this.dragonId].getComponent(sp.Skeleton);
i.setAnimation(0, "chuxian", !1);
this.dragonActionState = 0;
i.setCompleteListener(function() {
if (0 == o.dragonActionState) {
o.dragonActionState = -1;
o.prizeDialogueId > 0 ? o.showConclusionText(o.prizeDialogueId) : o.startQuestionBtn();
o.dragonArmatures[o.dragonId].getComponent(sp.Skeleton).setAnimation(0, "stand", !0);
}
});
}
};
e.prototype.nextStepCallBack = function() {
this.levelId++;
if (this.dialogues.hasOwnProperty(this.levelId) && this.dialogues[this.levelId]) {
this.getAnswers();
this.initQuestionBtns();
}
};
e.prototype.resetDragonData = function(t, e) {
if (this.dragonId > 0) {
var o = this.dragonArmatures[this.dragonId].getComponent(sp.Skeleton);
o.setAnimation(0, "xuxuan", !1);
this.dragonActionState = 1;
var i = this;
o.setCompleteListener(function() {
if (1 == i.dragonActionState) {
i.dragonActionState = -1;
v.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj, null, i.playFinishAction.bind(i));
}
});
}
this.dragonData = null;
this.answerId = 0;
this.levelId = 0;
this.conclusionList = [];
this.answerlist = [];
this.optionsIndexs = [];
this.hideQuestionBtns();
};
e.prototype.playFinishAction = function() {
var t = this, e = this.dragonArmatures[this.dragonId].getComponent(sp.Skeleton);
e.setAnimation(0, "xiaoshi", !1);
this.dragonActionState = 2;
e.setCompleteListener(function() {
if (2 == t.dragonActionState) {
t.dragonActionState = -1;
t.dragonArmatures[t.dragonId].active = !1;
t.islock = !1;
t.dragonId = 0;
t.altarbtn.active = !0;
t.altarbtn.getComponent(cc.Button).interactable = !0;
t.altarbtn1.active = !1;
t.closeBtn.active = !0;
}
});
};
e.prototype.hideQuestionBtns = function() {
for (var t = 0; t < this.listBtn.length; t++) this.listBtn[t].active = !1;
};
e.prototype.initQuestions = function() {
this.dialogues = [];
var t = g.getTable("DragonDialogue");
for (var e in t) if (this.dragonId == t[e].dragon) {
var o = t[e].level - 1;
this.dialogues[o] || (this.dialogues[o] = []);
this.dialogues[o].push(t[e]);
}
};
e.prototype.setDataDragon = function(t, e) {
this.setData(e);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.NEXT_WISH_DRAGON, this.nextStepCallBack, this);
r.MessageCenter.on(h.EvName.RESET_DRAGON, this.resetDragonData, this);
r.MessageCenter.on(h.EvName.SET_DATA_DRAGON, this.setDataDragon, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.NEXT_WISH_DRAGON, this.nextStepCallBack, this);
r.MessageCenter.off(h.EvName.RESET_DRAGON, this.resetDragonData, this);
r.MessageCenter.off(h.EvName.SET_DATA_DRAGON, this.setDataDragon, this);
};
e.prototype.onDestroy = function() {
this.cleanTimeValue();
t.prototype.onDestroy.call(this);
};
return n([ I ], e);
}(d.UIComponent));
o.AltarUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/CopyTeamModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],