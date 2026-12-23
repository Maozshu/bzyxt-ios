TaskFrameWork: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e2c2aTofiJMC63eGBSgdAuJ", "TaskFrameWork");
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
o.TaskFrameWork = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/TaskSystemMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/mgrs/LogOutMgr"), u = t("../../../../scripts/models/TaskModel"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), m = t("../../../../scripts/gameconfigs/AppData"), v = t("../../../../scripts/core/events/MessageCenter"), y = t("../../../../scripts/utils/EvName"), I = t("../../../../scripts/mgrs/SoundMgr"), b = t("../../../../scripts/mgrs/LoginMgr"), C = t("../../../../scripts/models/WeiXinQQModel"), _ = t("../../../../scripts/mgrs/GSceneMgr"), M = cc._decorator.ccclass, B = function(t) {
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
e.fakeHeadSpr = null;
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
e.spr3 = null;
e.spr4 = null;
e.talk1 = null;
e.talk2 = null;
e.mark1 = null;
e.mark2 = null;
e.top_jumpTxt = null;
e.tempLabel = null;
e.cirClePic = [];
e.oneNde = null;
e.oneLabel = null;
e.bgMusic = {};
e.bgVoice = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.layout = this.getPathByNode("layout");
this.btnList_bt1 = this.getPathByNode("btnList/bt1");
this.btnList_bt2 = this.getPathByNode("btnList/bt2");
this.btnList_bt3 = this.getPathByNode("btnList/bt3");
this.oneNde = this.getPathByNode("btnListOne");
this.oneLabel = this.getPathByNode("btnListOne/bt1/Background/Label");
this.btnList = this.getPathByNode("btnList");
this.spr1 = this.getPathByNode("spr1");
this.spr2 = this.getPathByNode("spr2");
this.spr3 = this.getPathByNode("spr3");
this.spr4 = this.getPathByNode("spr4");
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
var i = this.getPathByNode("circleRoel0"), s = this.getPathByNode("circleRoel1");
this.cirClePic.push(i);
this.cirClePic.push(s);
this.baseInitData();
this.addButtonListen(this.layout, this, this.onNextCallBack);
this.addButtonListen(this.btnList_bt1, this, this.onSelectCallBack, 0);
this.addButtonListen(this.btnList_bt2, this, this.onSelectCallBack, 1);
this.addButtonListen(this.btnList_bt3, this, this.onSelectCallBack, 2);
this.addButtonListen(this.top_jumpTxt, this, this.onJumpDialogTap);
var n = this.getPathByNode("btnListOne/bt1");
this.addButtonListen(n, this, this.onSelectCallBack, 0);
this.node.getComponent(cc.Widget).updateAlignment();
v.MessageCenter.dispatch(y.EvName.MAIN_MENU_EVENT, 0);
v.MessageCenter.dispatch(y.EvName.STOP_PLAYER);
if (b.LoginMgr.checkMiniGame()) {
this.talk1_label1.getComponent(cc.LabelOutline).width = 0;
this.talk2_label2.getComponent(cc.LabelOutline).width = 0;
this.top_jumpTxt.getComponent(cc.Widget).top += 120;
} else b.LoginMgr.checkMiniH5() && (this.top_jumpTxt.getComponent(cc.Widget).top += 120);
};
e.prototype.start = function() {
this.setCurrentTaskIdOrNpcId(this.taskObject);
this.setShowBubbleUI();
this.setShowDialogUI();
"zh" == m.lang && this.specialCycleTaskUI();
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1;
d.default.log("current tag = " + e.toString());
this.showSelectTap(e + 1);
};
e.prototype.onNextCallBack = function() {
if (!this.lockLayer) if (this.isComplete) {
this.curIndex++;
this.isComplete = !1;
if (this.curIndex >= this.dialogArray.length) this.closeTaskShowUI(); else {
var t = this.dialogArray[this.curIndex].split(",");
this.currentShowStr = this.getCurrentDialogString(t[2]);
this.calculationBgAndWord();
this.changeBgMusic();
this.changeVoice();
this.typerEffect(this.currentShowStr, 50, this.backFun.bind(this));
}
} else {
var e = this.currentShowStr.length, o = 1 == this.currentDialogType ? this.talk1_label1.getComponent(cc.Label) : this.talk2_label2.getComponent(cc.Label);
if (o.string.length > 0 && o.string.length < e) {
o.string = this.currentShowStr;
this.tempLabel.string = this.currentShowStr;
this.tempLabel._forceUpdateRenderData();
o.node.setContentSize(this.tempLabel.node.getContentSize());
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
this.lockLayer = !0;
if (1 == this.chooseAy.length) {
this.oneNde.active = !0;
this.oneLabel.getComponent(cc.Label).string = r.getText(this.chooseAy[0]);
} else {
this.btnList.active = !0;
this.btnList_bt3.active = this.chooseAy.length > 2;
1 == this.chooseAy.length && (this.btnList_bt2.active = !1);
for (var t = 0; t < this.chooseAy.length; t++) this.btnListLabelAy[t].getComponent(cc.Label).string = r.getText(this.chooseAy[t]);
}
this.top_jumpTxt.getComponent(cc.Label).string = r.getText("682");
this.top_jumpTxt.active = !0;
};
e.prototype.showSelectTap = function(t) {
void 0 === t && (t = 0);
g.PopUpMgr.removePopUp(this.node);
var e = this.taskObject.taskObj.finish_action;
2 == this.taskObject.taskObj.Picture[0] ? this.showCartoonUI(this.taskObject, 1, t) : e.length > 0 && 2 == e[0] ? p.default.afterFinishTaskAction(e[1], this.taskObject, t, 1) : u.TaskModel.reqFinishTaskMsg(this.taskObject, t);
};
e.prototype.closeTaskShowUI = function() {
if (1 == this.taskState) this.chooseAy.length ? this.optionTaskUI() : this.showSelectTap(); else if (2 == this.taskState) {
if (5 == this.taskType || 6 == this.taskType || 7 == this.taskType || 8 == this.taskType) {
if (6 == this.taskType) {
var t = this.circleTaskInfo.evilObj.sceneId;
h.RoleBaseInfo.visitorTaskData[t] = this.circleTaskInfo.evilObj;
}
this.taskObject.circleTaskObj = this.circleTaskInfo;
}
g.PopUpMgr.removePopUp(this.node);
if (5 == this.taskType || 6 == this.taskType || 7 == this.taskType || 8 == this.taskType || 9 == this.taskType || 10 == this.taskType || 11 == this.taskType || 12 == this.taskType || 13 == this.taskType) p.default.operationalTasks(0, this.taskObject); else {
var e = this.taskObject.taskObj.receive_action;
if (2 == this.taskObject.taskObj["Pre-Picture"][0]) this.showCartoonUI(this.taskObject, 0, this.npcId); else if (e.length > 0 && 2 == e[0]) p.default.afterFinishTaskAction(e[1], this.taskObject, this.npcId, 0); else {
this.lockLayer = !0;
u.TaskModel.reqGetTask(this.taskObject, 0, this.npcId);
}
}
}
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
this.fakeHeadSpr = null;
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
if (cc.isValid(this.node, !0)) {
this.taskObject = t;
this.circleTaskInfo = e;
this.taskState = t.npcState;
this.taskType = t.taskObj.Type;
}
};
e.prototype.setCurrentTaskIdOrNpcId = function(t) {
var e = 1 == t.npcState ? t.taskObj.FinishDialog : t.taskObj.ReceiveDialog;
this.npcId = 2 == t.npcState ? t.taskObj.ReceiveNpc : t.taskObj.FinishNpc;
1 == e.length ? this.talkId = e[0] : this.talkId = h.RoleBaseInfo.sexId > 0 ? e[1] : e[0];
};
e.prototype.setShowDialogUI = function() {
var t = "1000";
t = 999999 == this.npcId || 0 == this.npcId ? "1000" : a.getItem(this.npcId, "npc").ModelID;
if (0 != this.dialogArray.length) {
var e = this.dialogArray[0].split(",");
this.currentDialogType = e[0];
1 == e[0] && (t = e[1]);
this.reskey = t;
var o = this;
"10766" == t && (t = "10774");
C.WeiXinQQModel.isWeiXinGame() ? t = C.WeiXinQQModel.getSpecialNpcName(t) : C.WeiXinQQModel.isBytedanceGame() && (t = C.WeiXinQQModel.getBytedanceNpcName(t));
this.setColorSpriteFrame(o.spr1, "npcs/" + t);
var i = 1;
0 == e[0] && (i = e[1]);
u.TaskModel.birthdayTaskCheck() ? c.default.prefabs.load("home/PandaDressUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e), n = s.addComponent("PandaRoleUI");
n.setDressData(i);
o.playerHeadSpr = n;
if (cc.isValid(o.spr2, !0)) {
o.spr2.addChild(s);
o.calculationBgAndWord();
o.typerEffect(o.currentShowStr, 50, o.backFun.bind(o));
}
}) : c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, e) {
var s = cc.instantiate(e), n = _.GSceneMgr.mode == _.GSceneMgr.modeMap.rogue ? s.addComponent("RogueDressUI") : s.addComponent("RoleDressUI");
n.setDressData({
colorvalue: 1
}, 0, i);
o.playerHeadSpr = n;
if (cc.isValid(o.spr2, !0)) {
o.spr2.addChild(s);
o.calculationBgAndWord();
o.typerEffect(o.currentShowStr, 50, o.backFun.bind(o));
}
});
var s = u.TaskModel.getPresetDressId(this.dialogArray);
s && c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e), n = i.addComponent("CheckOtherDressUI");
n.setForm(s);
o.fakeHeadSpr = n;
cc.isValid(o.spr4) && o.spr4.addChild(i);
});
}
};
e.prototype.calculationBgAndWord = function() {
var t = this.dialogArray[this.curIndex].split(",");
this.currentDialogType = t[0];
var e = parseInt(t[0]);
if (0 == e) {
this.spr3.active = !1;
this.spr2.active = !0;
this.talk2.active = !0;
this.spr4.active = !1;
this.changeRoleHeadSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
} else if (1 == e) {
this.spr1.active = !0;
this.talk1.active = !0;
this.changeNpcHeadSprite(t[1]);
this.mark1.active = !1;
this.mark2.active = !0;
} else if (2 == e) {
this.spr2.active = !1;
this.talk2.active = !0;
this.spr3.active = !0;
this.spr4.active = !1;
this.changeRoleToNpcSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
} else if (3 == e) {
this.spr2.active = !1;
this.spr3.active = !1;
this.spr4.active = !0;
this.changeRoleHeadSprite(t[1]);
this.mark1.active = !0;
this.mark2.active = !1;
}
this.setCircleNpc(e);
};
e.prototype.typerEffect = function(t, e, o) {
var i = 1 == this.currentDialogType ? this.talk1_label1.getComponent(cc.Label) : this.talk2_label2.getComponent(cc.Label);
i.string = "";
this.tempLabel.string = t;
this.tempLabel._forceUpdateRenderData();
i.node.setContentSize(this.tempLabel.node.getContentSize());
for (var s = t.split(""), n = s.length, r = this, a = 0; a < n; ++a) {
var c = setTimeout(function() {
i.string = i.string + s[r.wordIndex++];
Math.ceil(r.wordIndex) > n - 1 && null != o && o();
}.bind(this), e * a);
this.timeIdAy.push(c);
}
};
e.prototype.changeNpcHeadSprite = function(t) {
if (0 != this.reskey.length) {
C.WeiXinQQModel.isWeiXinGame() ? t = C.WeiXinQQModel.getSpecialNpcName(t) : C.WeiXinQQModel.isBytedanceGame() && (t = C.WeiXinQQModel.getBytedanceNpcName(t));
this.setColorSpriteFrame(this.spr1, "npcs/" + t);
}
};
e.prototype.changeRoleHeadSprite = function(t) {
d.default.log("切换玩家表情 = " + t.toString());
this.playerHeadSpr.changeRoleExpress(t);
};
e.prototype.changeRoleFakeSprite = function(t) {
d.default.log("切换玩家表情 = " + t.toString());
this.fakeHeadSpr.changeRoleExpress(t);
};
e.prototype.changeRoleToNpcSprite = function(t) {
0 != this.reskey.length && this.setColorSpriteFrame(this.spr3, "npcs/" + t);
};
e.prototype.setShowBubbleUI = function() {
var t = a.getItem(this.talkId, "dialog");
if (t) {
t.hasOwnProperty("Choose") && (this.chooseAy = t.Choose);
this.dialogArray = t.Dialog.split("|");
var e = this.dialogArray[0].split(",");
this.currentShowStr = this.getCurrentDialogString(e[2]);
this.top_jumpTxt.active = 0 == this.chooseAy.length;
this.setMusicAndSound(t);
}
};
e.prototype.setMusicAndSound = function(t) {
if (t.hasOwnProperty("music")) for (var e = t.music.split("|"), o = 0; o < e.length && "0" != e; o++) {
var i = e[o].split(",");
this.bgMusic[Number(i[0])] = i[1];
}
if (t.hasOwnProperty("sound")) for (var s = t.sound.split("|"), n = 0; n < s.length && "0" != s; n++) {
var r = s[n].split(",");
this.bgVoice[Number(r[0])] = r[1];
}
this.changeBgMusic();
this.changeVoice();
};
e.prototype.getCurrentDialogString = function(t) {
if (5 == this.taskType) {
var e = r.getText(t).replace(/1/, this.circleTaskInfo.visitMap);
"tw" == m.lang && (e = e.replace(/2/, this.circleTaskInfo.visitName));
return e;
}
return 7 == this.taskType ? r.getText(t).replace(/1/, this.circleTaskInfo.visitMap).replace(/2/, this.circleTaskInfo.visitName) : 6 == this.taskType ? r.getText(t).replace(/1/, this.circleTaskInfo.visitMap).replace(/2/, this.circleTaskInfo.visitName) : 8 == this.taskType ? r.getText(t).replace(/1/, this.circleTaskInfo.collectName) : r.getText(t);
};
e.prototype.specialCycleTaskUI = function() {
if (1000010 == this.taskObject.taskObj.TaskID) {
var t = a.getItem(this.circleTaskInfo.visitNpc, "npc").ModelID;
this.setColorSpriteFrame(this.cirClePic[0], "npcs/" + t, !1);
this.setColorSpriteFrame(this.cirClePic[1], "npcs/" + t, !0);
}
};
e.prototype.setCircleNpc = function(t) {
if ("zh" == m.lang && 5 == this.taskType) if (0 == t) {
this.cirClePic[0].active = !0;
this.cirClePic[1].active = !1;
} else {
this.cirClePic[0].active = !1;
this.cirClePic[1].active = !0;
}
};
e.prototype.showCartoonUI = function(t, e, o) {
void 0 === o && (o = 0);
c.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
g.PopUpMgr.addPopUp(n, f.LayerMgr.popUpLayer);
n.addComponent("TaskCartoonUI").setShowDatas(t, e, o);
});
};
e.prototype.onJumpDialogTap = function() {
if (this.chooseAy.length) {
g.PopUpMgr.removePopUp(this.node);
p.default.clearBlankArray();
} else this.closeTaskShowUI();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.timeIdAy.length; ++e) clearTimeout(this.timeIdAy[e]);
this.timeIdAy = [];
v.MessageCenter.dispatch(y.EvName.MAIN_MENU_EVENT, 1);
v.MessageCenter.dispatch(y.EvName.CHANGE_PLAYER_MOVE_STATE, !0);
u.TaskModel.showFrameWork = !1;
};
e.prototype.changeBgMusic = function() {
var t = this.curIndex + 1;
this.bgMusic.hasOwnProperty(t) && ("0" == this.bgMusic[t] ? v.MessageCenter.dispatch(y.EvName.CHANGE_BGM) : I.SoundMgr.playBgMusic(this.bgMusic[t]));
};
e.prototype.changeVoice = function() {
var t = this.curIndex + 1;
this.bgVoice.hasOwnProperty(t) && I.SoundMgr.playEffect(this.bgVoice[t]);
};
return n([ M ], e);
}(l.UIComponent);
o.TaskFrameWork = B;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LogOutMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/TaskModel": void 0,
"../../../../scripts/models/TaskSystemMgr": void 0,
"../../../../scripts/models/WeiXinQQModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],