ExaminationModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ac718GvGrNA7L3ZySd+la/L", "ExaminationModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ExamModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../core/ui/mgrs/PopUpMgr"), r = t("../gui/uicomponents/Alert"), a = t("../mgrs/BundleMgr"), s = t("../mgrs/LayerMgr"), l = t("../net/HttpConst"), c = t("../utils/EvName"), p = t("../gameconfigs/LangMgr"), h = t("./vos/RoleBaseInfo"), u = t("../net/NetMgr"), f = t("../mgrs/StoryDialogMgr"), d = function() {
function t() {
this.bankId = 0;
this.paperId = 0;
this.reviewStatus = 0;
this.isActive = !1;
this.curQuestionId = 0;
}
t.prototype.init = function() {
this.bankId = 0;
this.paperId = 0;
this.reviewStatus = 0;
this.isActive = !1;
this.curQuestionId = -1;
var t = this;
i.MessageCenter.on(l.HttpConst.GET_BANK_LIST, function(e, o) {
1 == o.eRet && (t.isActive ? cc.log("进入活动答题") : a.default.prefabs.load("Question/NormalTest", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("StartExamUI").setData(o.bankList);
n.PopUpMgr.addPopUp(i, s.LayerMgr.popUpLayer);
}));
}, this);
i.MessageCenter.on(l.HttpConst.GET_PAPER_LIST, function(e, o) {
if (1 == o.eRet) {
t.bankId = o.bankId;
i.MessageCenter.dispatch(c.EvName.LOAD_PAPER_LIST, o);
} else 2 == o.eRet && r.default.show(p.getText(6402));
}, this);
i.MessageCenter.on(l.HttpConst.GET_QUESTION_LIST, function(e, o) {
if (1 == o.eRet) {
t.paperId = o.paperId;
i.MessageCenter.dispatch(c.EvName.START_EXAMINATION);
o.currentAnswerNum >= o.questionMaxNum ? t.answerResult() : a.default.prefabs.load("Question/Paper", cc.Prefab, function(e, i) {
var r = cc.instantiate(i);
r.getComponent("AnswerPageUI").setData(o, t.isActive);
n.PopUpMgr.addPopUp(r, s.LayerMgr.popUpLayer);
});
} else 2 == o.eRet ? r.default.show(p.getText(6403)) : 3 == o.eRet || 4 == o.eRet ? r.default.show(p.getText(6404)) : 6 == o.eRet && r.default.show(p.getText(7012));
}, this);
i.MessageCenter.on(l.HttpConst.ANSWER_QUESTION, function(t, e) {
1 == e.eRet ? i.MessageCenter.dispatch(c.EvName.UPDATE_ANSWER_PAGE, e) : 2 == e.eRet && r.default.show(p.getText(1093));
}, this);
i.MessageCenter.on(l.HttpConst.ANSWER_RESULT, function(e, o) {
if (1 == o.eRet) {
a.default.prefabs.load("Question/Result", cc.Prefab, function(e, i) {
var r = cc.instantiate(i);
r.getComponent("AnswerResultUI").setData(o, t.isActive, t.reviewStatus);
n.PopUpMgr.addPopUp(r, s.LayerMgr.popUpLayer);
});
i.MessageCenter.dispatch(c.EvName.UPDATE_ANSWER_PAGE, {
close: !0
});
} else 2 == o.eRet && r.default.show(p.getText(1093));
}, this);
i.MessageCenter.on(l.HttpConst.RESET_ANSWER, function(e, o) {
if (1 == o.eRet) {
i.MessageCenter.dispatch(c.EvName.START_EXAMINATION);
o.rightNum = 0;
o.paperId = t.paperId;
a.default.prefabs.load("Question/Paper", cc.Prefab, function(e, i) {
var r = cc.instantiate(i);
r.getComponent("AnswerPageUI").setData(o, t.isActive);
n.PopUpMgr.addPopUp(r, s.LayerMgr.popUpLayer);
});
cc.log("重新答题");
} else 6 == o.eRet && r.default.show(p.getText(6406));
}, this);
i.MessageCenter.on(l.HttpConst.ANSWER_REWARD, function(e, o) {
if (1 == o.eRet) {
t.destroy();
o.hasOwnProperty("rewardArray") && f.default.addShowRewardUI1(o.rewardArray, 0);
}
}, this);
};
t.prototype.getBankList = function(t) {
void 0 === t && (t = !1);
this.isActive = t;
u.NetMgr.http.sendRequest(l.HttpConst.GET_BANK_LIST, {
roleID: h.RoleBaseInfo.roleID
});
};
t.prototype.getPaperList = function(t) {
6 == t && (this.isActive = !0);
u.NetMgr.http.sendRequest(l.HttpConst.GET_PAPER_LIST, {
roleID: h.RoleBaseInfo.roleID,
bankId: t
});
};
t.prototype.getQuestionList = function(t, e) {
this.reviewStatus = e;
0 == t && (t = this.paperId);
var o = {
roleID: h.RoleBaseInfo.roleID,
bankId: this.bankId,
paperId: t
};
u.NetMgr.http.sendRequest(l.HttpConst.GET_QUESTION_LIST, o);
};
t.prototype.answerQuestion = function(t, e) {
if (t != this.curQuestionId) {
this.curQuestionId = t;
var o = {
roleID: h.RoleBaseInfo.roleID,
questionId: t,
answer: e
};
u.NetMgr.http.sendRequest(l.HttpConst.ANSWER_QUESTION, o);
}
};
t.prototype.answerResult = function() {
var t = {
roleID: h.RoleBaseInfo.roleID,
bankId: this.bankId,
paperId: this.paperId
};
u.NetMgr.http.sendRequest(l.HttpConst.ANSWER_RESULT, t);
};
t.prototype.resetAnswer = function() {
this.curQuestionId = -1;
var t = {
roleID: h.RoleBaseInfo.roleID,
bankId: this.bankId,
paperId: this.paperId
};
u.NetMgr.http.sendRequest(l.HttpConst.RESET_ANSWER, t);
};
t.prototype.getAnswerReward = function() {
var t = {
roleID: h.RoleBaseInfo.roleID,
bankId: this.bankId,
paperId: this.paperId
};
u.NetMgr.http.sendRequest(l.HttpConst.ANSWER_REWARD, t);
};
t.prototype.loadActivePaperList = function() {
a.default.prefabs.load("Question/PaperList", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("ChoosePaperUI").bankId = 6;
n.PopUpMgr.addPopUp(o, s.LayerMgr.popUpLayer);
});
};
t.prototype.generateFakeData = function() {
var t = {};
t.age = this.getRandomNum([ [ 13, 60 ] ]);
t.coat = this.getRandomNum([ [ 2719, 2729 ], [ 2742, 2744 ] ]);
t.sex = this.getRandomNum([ [ 0, 1 ] ]);
t.equip = this.getRandomNum([ [ 1016, 1022 ], [ 1114, 1122 ], [ 1214, 1222 ], [ 1307, 1311 ], [ 1407, 1411 ], [ 1508, 1512 ] ]);
t.face = this.getRandomNum([ [ -1, 4 ] ]);
t.fashi = this.getRandomNum([ [ 2623, 2649 ] ]);
t.head = 0;
t.isShowName = !0;
t.school = this.getRandomNum([ [ 0, 6 ] ]);
t.sexState = t.sex;
t.titleId = 0;
t.userName = "";
t.roleSkillLevel = this.getRandomNum([ [ 1, 600 ] ]);
return t;
};
t.prototype.getRandomNum = function(t) {
var e = Math.floor(Math.random() * t.length);
return Math.floor(Math.random() * (t[e][1] - t[e][0] + 1) + t[e][0]);
};
t.prototype.destroy = function() {
this.bankId = 0;
this.paperId = 0;
this.isActive = !1;
this.curQuestionId = -1;
this.reviewStatus = 0;
};
return t;
}();
o.ExamModel = new d();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],