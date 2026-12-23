JigsawModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bc725mqSldEMrYThia5HXC2", "JigsawModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.JigsawModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/mgrs/LayerMgr"), r = t("../../scripts/net/HttpConst"), a = t("../../scripts/net/NetMgr"), c = t("../../scripts/utils/EvName"), p = t("../../scripts/gameconfigs/CFMgr"), l = t("../../scripts/mgrs/StoryDialogMgr"), h = function() {
function t() {
this.hengNum = 3;
this.shuNum = 4;
this.completeNum = 1;
this.receiveAwardId = 0;
this.taskRed = !1;
this.lightPicsOnce = [];
this.rewardArray = {};
this.lightPics = {};
this.receivedRewards = [];
this.taskData = {};
this.pro = 0;
this.group = 1;
this.endtime = 0;
this.endtime1 = 0;
this.assets = [];
}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst.GET_JIGSAW_DATA, this.onGetData, this);
i.MessageCenter.on(r.HttpConst.RANDOM_LIGHT_CELL, this.onRandomLightCell, this);
i.MessageCenter.on(r.HttpConst.SPECIFY_LIGHT_CELL, this.onSpecifyLightCell, this);
i.MessageCenter.on(r.HttpConst.GET_JIGSAW_TASK_DATA, this.onGetTaskData, this);
i.MessageCenter.on(r.HttpConst.RECEIVE_JIGSAW_AWARD, this.onReceiveAward, this);
i.MessageCenter.on(r.HttpConst.RECEIVE_JIGSAW_TASK_AWARD, this.onReceiveTaskAward, this);
i.MessageCenter.on(r.HttpConst.SUBMIT_JIGSAW_PREPARE_ITEM, this.onSubmitItem, this);
};
t.prototype.submitItem = function(t, e) {
a.NetMgr.http.sendRequest(r.HttpConst.SUBMIT_JIGSAW_PREPARE_ITEM, {
taskId: t,
itemMap: e
});
};
t.prototype.onSubmitItem = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.ts;
i.MessageCenter.dispatch(c.EvName.JIGSAW_SUBMIT_ITEM);
i.MessageCenter.dispatch(c.EvName.JIGSAW_REFRESH_RED);
}
};
t.prototype.receiveTaskAward = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.RECEIVE_JIGSAW_TASK_AWARD, {
id: t
});
};
t.prototype.onReceiveTaskAward = function(t, e) {
if (1 == e.eRet) {
l.default.addShowRewardUI1(e.rewardArray);
this.taskData = e.ts;
i.MessageCenter.dispatch(c.EvName.JIGSAW_RECEIVE_TASK_AWARD);
i.MessageCenter.dispatch(c.EvName.JIGSAW_REFRESH_RED);
}
};
t.prototype.receiveAward = function(t) {
this.receiveAwardId = t;
a.NetMgr.http.sendRequest(r.HttpConst.RECEIVE_JIGSAW_AWARD, {
id: t
});
};
t.prototype.onReceiveAward = function(t, e) {
if (1 == e.eRet) {
l.default.addShowRewardUI1(e.rewardArray);
this.receivedRewards = e.ads;
this.group = e.g;
this.isCompleteBoxId(this.receiveAwardId) ? i.MessageCenter.dispatch(c.EvName.JIGSAW_RECEIVE_COMPLETE_AWARD) : i.MessageCenter.dispatch(c.EvName.JIGSAW_RECEIVE_AWARD);
i.MessageCenter.dispatch(c.EvName.JIGSAW_REFRESH_RED);
}
};
t.prototype.getTaskData = function() {
a.NetMgr.http.sendRequest(r.HttpConst.GET_JIGSAW_TASK_DATA);
};
t.prototype.onGetTaskData = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.ts;
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawTaskUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, n.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
}
};
t.prototype.specifyLightCell = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.SPECIFY_LIGHT_CELL, {
ids: t
});
};
t.prototype.onSpecifyLightCell = function(t, e) {
if (1 == e.eRet) {
this.lightPics = e.cs;
this.pro = e.cv;
this.taskRed = e.tred;
this.lightPicsOnce = e.lls;
this.rewardArray = e.rewardArray;
i.MessageCenter.dispatch(c.EvName.JIGSAW_SPECIFY_LIGHT);
i.MessageCenter.dispatch(c.EvName.JIGSAW_REFRESH_RED);
}
};
t.prototype.randomLightCell = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.RANDOM_LIGHT_CELL, {
num: t
});
};
t.prototype.onRandomLightCell = function(t, e) {
if (1 == e.eRet) {
this.rewardArray = e.rewardArray;
this.lightPics = e.cs;
this.pro = e.cv;
this.taskRed = e.tred;
this.lightPicsOnce = e.lls;
this.showLightUpUI(1);
i.MessageCenter.dispatch(c.EvName.JIGSAW_RANDOM_LIGHT);
i.MessageCenter.dispatch(c.EvName.JIGSAW_REFRESH_RED);
}
};
t.prototype.getData = function() {
a.NetMgr.http.sendRequest(r.HttpConst.GET_JIGSAW_DATA);
};
t.prototype.onGetData = function(t, e) {
var o = this;
if (1 == e.eRet) {
this.lightPics = e.cs;
this.receivedRewards = e.ads;
this.taskData = e.ts;
this.pro = e.cv;
this.group = e.g;
this.taskRed = e.tred;
this.endtime = e.endtime;
this.endtime1 = e.endtime1;
}
cc.assetManager.getBundle("active").load([ "anniversary_jigsaw/jigsaw", "anniversary_jigsaw/jigsaw_u" ], cc.SpriteAtlas, function(t, s) {
s[0].addRef();
s[1].addRef();
o.assets = s;
i.MessageCenter.dispatch(c.EvName.GET_JIGSAW_DATA, e);
});
};
t.prototype.showLightUpUI = function(t) {
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawLightUpUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("JigsawLightUpUI").setData(t);
s.PopUpMgr.addPopUp(i, n.LayerMgr.popUpLayer, s.Modal.Translucent, !1);
});
};
t.prototype.showCountUI = function() {
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawCountUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("JigsawCountUI");
s.PopUpMgr.addPopUp(o, n.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
};
t.prototype.showSubmitUI = function(t) {
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawSubmitUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("JigsawSubmitUI").setData(t);
s.PopUpMgr.addPopUp(i, n.LayerMgr.popUpLayer, s.Modal.Translucent, !1);
});
};
t.prototype.showRewardUI = function(t, e) {
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawRewardUI", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
r.getComponent("JigsawRewardUI").setData([ t, e ]);
s.PopUpMgr.addPopUp(r, n.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
};
t.prototype.showPreviewUI = function(t, e) {
cc.assetManager.getBundle("prefabs").load("activeUI/jigsaw/JigsawPreviewUI", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
r.getComponent("JigsawPreviewUI").setData([ t, e ]);
s.PopUpMgr.addPopUp(r, n.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
};
t.prototype.isHaveCanReceiveTask = function() {
for (var t in this.taskData) if (1 == this.taskData[t][1]) return !0;
return !1;
};
t.prototype.isCompleteBoxId = function(t) {
return p.getItem(t, "anniversary_jigsaw_award").parameter.split(",").length > o.JigsawModel.shuNum;
};
t.prototype.getPicIndexInGroup = function(t) {
return t - (o.JigsawModel.group - 1) * o.JigsawModel.hengNum * o.JigsawModel.shuNum;
};
t.prototype.setPic = function(t, e, i) {
t.getComponent(cc.Sprite).spriteFrame = o.JigsawModel.assets[i].getSpriteFrame(e);
};
t.prototype.getLightTimesInGroup = function() {
var t = o.JigsawModel.lightPics, e = 0;
for (var i in t) p.getItem(parseInt(i), "anniversary_jigsaw_cell").group == o.JigsawModel.group && (e += t[i]);
return e;
};
t.prototype.allLight = function() {
var t = p.getTable("anniversary_jigsaw_cell");
for (var e in t) if (!o.JigsawModel.lightPics[e]) return !1;
return !0;
};
t.prototype.isAwardMeetConditions = function(t) {
var e = p.getItem(t, "anniversary_jigsaw_award");
if (1 == e.type) {
if ("0" == e.parameter) {
var i = p.getTable("anniversary_jigsaw_cell");
for (var s in i) if (!o.JigsawModel.lightPics[s]) return !1;
} else for (var n = e.parameter.split(","), r = 0; r < n.length; r++) if (!o.JigsawModel.lightPics[n[r]]) return !1;
} else if (3 == e.type && o.JigsawModel.pro < parseInt(e.parameter)) return !1;
return !0;
};
t.prototype.getAwardState = function(t) {
return o.JigsawModel.receivedRewards.includes(t) ? 2 : this.isAwardMeetConditions(t) ? 1 : 0;
};
t.prototype.isHaveCanReceiveAward = function() {
var t = p.getTable("anniversary_jigsaw_award");
for (var e in t) if (1 == this.getAwardState(parseInt(e))) return !0;
return !1;
};
t.prototype.hasRed = function() {
return this.isHaveCanReceiveTask() || this.isHaveCanReceiveAward();
};
return t;
}();
o.JigsawModel = new h();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],