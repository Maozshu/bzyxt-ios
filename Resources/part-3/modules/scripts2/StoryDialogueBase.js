StoryDialogueBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "46a05etVu1JkYDQpQG3LAp1", "StoryDialogueBase");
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
o.StoryDialogueBase = void 0;
var r = t("../../../scripts/mgrs/BundleMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/TaskSystemMgr"), l = t("../../../scripts/mgrs/LogOutMgr"), p = t("../../../scripts/models/TaskModel"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/mgrs/LoginMgr"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isComplete = !1;
e.curIndex = 0;
e.dialogArray = [];
e.currentShowStr = "";
e.currentDialogType = 0;
e.wordIndex = 0;
e.taskType = 0;
e.timeIdAy = [];
e.chooseAy = [];
e.btnListLabelAy = [];
e.taskObject = {};
e.taskState = 0;
e.npcId = 0;
e.circleTaskInfo = {};
e.tempText = null;
e.showText = null;
e.dialogBg = null;
e.lockLayer = !1;
e.talkId = 0;
e.replaceNameStr = "";
e.playerHeadSpr = null;
e.npcHeadSpr = null;
e.rightDialogBg = null;
e.container = null;
e.cycleTaskNpc = null;
e.cycleTaskNpcKey = "";
e.markNpc = null;
e.reskey = "";
e.layout = null;
e.btnList_bt1 = null;
e.btnList_bt2 = null;
e.btnList_bt3 = null;
e.talk2_label2 = null;
e.talk1_label1 = null;
e.btnList = null;
e.spr1 = null;
e.spr2 = null;
e.talk1 = null;
e.talk2 = null;
e.mark1 = null;
e.mark2 = null;
e.top_jumpTxt = null;
e.tempLabel = null;
e.replaceNpcMap = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.layout = this.getPathByNode("layout");
this.btnList_bt1 = this.getPathByNode("btnList/bt1");
this.btnList_bt2 = this.getPathByNode("btnList/bt2");
this.btnList_bt3 = this.getPathByNode("btnList/bt3");
this.btnList = this.getPathByNode("btnList");
this.spr1 = this.getPathByNode("spr1");
this.spr2 = this.getPathByNode("spr2");
this.talk2 = this.getPathByNode("talk2");
this.talk1 = this.getPathByNode("talk1");
this.mark1 = this.getPathByNode("mark1");
this.mark2 = this.getPathByNode("mark2");
this.talk1_label1 = this.getPathByNode("talk1/label1");
this.talk2_label2 = this.getPathByNode("talk2/label2");
this.top_jumpTxt = this.getPathByNode("top/jumpTxt");
this.tempLabel = this.getPathByNode("tempLabel").getComponent(cc.Label);
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("btnList/bt" + Math.ceil(e + 1).toString() + "/Background/Label");
this.btnListLabelAy.push(o);
}
this.baseInitData();
this.addButtonListen(this.layout, this, this.onNextCallBack);
this.addButtonListen(this.btnList_bt1, this, this.onSelectCallBack, 0);
this.addButtonListen(this.btnList_bt2, this, this.onSelectCallBack, 1);
this.addButtonListen(this.btnList_bt3, this, this.onSelectCallBack, 2);
this.addButtonListen(this.top_jumpTxt, this, this.onJumpDialogTap);
this.top_jumpTxt.active = !0;
f.MessageCenter.dispatch(m.EvName.MAIN_MENU_EVENT, 0);
this.node.getComponent(cc.Widget).updateAlignment();
(v.LoginMgr.checkMiniGame() || v.LoginMgr.checkMiniH5()) && (this.top_jumpTxt.getComponent(cc.Widget).top += 120);
f.MessageCenter.dispatch(m.EvName.PARTNER_CONTROL, {
act: !0
});
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1;
l.default.log("current tag = " + e.toString());
this.showSelectTap(e);
};
e.prototype.onJumpDialogTap = function() {
if (this.chooseAy.length) {
c.default.clearBlankArray();
this.optionTaskUI();
} else this.closeTaskShowUI();
};
e.prototype.onNextCallBack = function() {
if (!this.lockLayer) if (this.isComplete) {
this.curIndex++;
this.isComplete = !1;
if (this.curIndex >= this.dialogArray.length) this.closeTaskShowUI(); else {
var t = this.dialogArray[this.curIndex].split(",");
this.currentShowStr = this.getCurrentDialogString(t[2]);
this.calculationBgAndWord();
this.typerEffect(this.currentShowStr, 50, this.backFun.bind(this));
}
} else {
var e = this.currentShowStr.length, o = 0 == this.currentDialogType ? this.talk2_label2.getComponent(cc.Label) : this.talk1_label1.getComponent(cc.Label);
if (o.string.length > 0 && o.string.length < e) {
o.string = this.currentShowStr;
this.tempLabel.string = this.currentShowStr;
this.tempLabel._forceUpdateRenderData();
o.string = this.currentShowStr;
this.backFun();
}
}
};
e.prototype.backFun = function() {
this.isComplete = !0;
for (var t = this.currentShowStr.split("").length, e = 0; e < t; e++) clearTimeout(this.timeIdAy[e]);
this.wordIndex = 0;
this.timeIdAy = [];
};
e.prototype.optionTaskUI = function() {
this.btnList.active = !0;
this.lockLayer = !0;
if (3 == this.chooseAy.length) {
this.btnList_bt3.active = !0;
this.btnListLabelAy[0].getComponent(cc.Label).string = h.getText(this.chooseAy[1]);
this.btnListLabelAy[1].getComponent(cc.Label).string = h.getText(this.chooseAy[2]);
this.btnListLabelAy[2].getComponent(cc.Label).string = h.getText(this.chooseAy[0]);
this.btnList_bt1.tag1 = 1;
this.btnList_bt2.tag1 = 2;
this.btnList_bt3.tag1 = 0;
} else {
this.btnList_bt3.active = !1;
this.btnListLabelAy[0].getComponent(cc.Label).string = h.getText(this.chooseAy[0]);
this.btnListLabelAy[1].getComponent(cc.Label).string = h.getText(this.chooseAy[1]);
}
};
e.prototype.showSelectTap = function() {};
e.prototype.closeTaskShowUI = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.baseInitData = function() {
this.chooseAy = [];
this.dialogArray = [];
this.timeIdAy = [];
this.currentShowStr = "";
this.tempText = null;
this.showText = null;
this.dialogBg = null;
this.lockLayer = !1;
this.isComplete = !1;
this.curIndex = 0;
this.playerHeadSpr = null;
this.npcHeadSpr = null;
this.wordIndex = 0;
this.currentDialogType = 0;
this.rightDialogBg = null;
this.container = null;
this.taskType = 1;
this.circleTaskInfo = {};
this.npcId = 0;
this.cycleTaskNpc = null;
this.cycleTaskNpcKey = "";
this.markNpc = null;
this.taskObject = {};
this.replaceNameStr = "";
};
e.prototype.setDatas = function(t, e) {
void 0 === e && (e = {});
};
e.prototype.setCurrentTaskIdOrNpcId = function() {};
e.prototype.setShowDialogUI = function() {};
e.prototype.calculationBgAndWord = function() {
var t = this.dialogArray[this.curIndex].split(",");
this.currentDialogType = t[0];
if (0 == parseInt(t[0])) {
this.spr2.active = !0;
this.talk2.active = !0;
this.changeRoleHeadSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
} else {
this.spr1.active = !0;
this.talk1.active = !0;
this.changeNpcHeadSprite(t[1]);
cc.log("------------fafdfdf---------" + t[1]);
this.mark1.active = !1;
this.mark2.active = !0;
}
};
e.prototype.typerEffect = function(t, e, o) {
var i = 0 == this.currentDialogType ? this.talk2_label2.getComponent(cc.Label) : this.talk1_label1.getComponent(cc.Label);
i.string = "";
this.tempLabel.string = t;
this.tempLabel._forceUpdateRenderData();
i.node.setContentSize(this.tempLabel.node.getContentSize());
for (var s = t.split(""), n = s.length, r = this, a = 0; a < n; ++a) {
var c = setTimeout(function() {
i.string = i.string + s[r.wordIndex++];
if (Math.ceil(r.wordIndex) > n - 1 && null != o) {
cc.log("----finish------");
o();
}
}.bind(this), e * a);
this.timeIdAy.push(c);
}
};
e.prototype.changeNpcHeadSprite = function() {};
e.prototype.changeRoleHeadSprite = function() {};
e.prototype.setShowBubbleUI = function() {};
e.prototype.getCurrentDialogString = function() {
return "";
};
e.prototype.specialCycleTaskUI = function() {
if (1000010 == this.taskObject.taskObj.TaskID) {
var t = u.getItem(this.circleTaskInfo.visitNpc, "npc").ModelID;
this.cycleTaskNpcKey = t;
}
};
e.prototype.showCartoonUI = function(t, e, o) {
void 0 === o && (o = 0);
r.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
d.PopUpMgr.addPopUp(s, g.LayerMgr.popUpLayer);
s.addComponent("TaskCartoonUI").setShowDatas(t, e);
});
};
e.prototype.showTaskDialogUI = function(t) {
r.default.prefabs.load("taskui/taskframework", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("TaskFrameWork").setDatas(t);
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.backFun();
p.TaskModel.showFrameWork = !1;
f.MessageCenter.dispatch(m.EvName.MAIN_MENU_EVENT, 1);
f.MessageCenter.dispatch(m.EvName.PARTNER_CONTROL, {
act: !1
});
};
return n([ y ], e);
}(a.UIComponent);
o.StoryDialogueBase = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],