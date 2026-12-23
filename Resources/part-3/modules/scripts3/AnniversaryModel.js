AnniversaryModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9acb3p1W5pNOIFvL9YwzpWR", "AnniversaryModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AnniversaryModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/net/NetMgr"), p = t("../../scripts/gameconfigs/LangMgr"), l = t("../../scripts/gameconfigs/CFMgr"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/mgrs/StoryDialogMgr"), d = t("./RogueModel"), g = t("../../scripts/mgrs/LocalStorageMgr"), m = t("../../scripts/models/vos/RoleBaseInfo"), f = t("../../scripts/models/RoleOtherInfo"), y = function() {
function t() {
this.liveness = 0;
this.receivedRewards = [];
this.receivedVipRewards = [];
this.receivedTasks = [];
this.taskRates = {};
this.lTaskRates = {};
this.endT = 0;
this.isVip = 0;
this.storeT = [ 0, 0 ];
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(a.HttpConst.ANN_PASS_GET_DATA, function(e, o) {
if (1 == o.eRet) {
var a = o.anniversaryPassData;
t.liveness = a.n;
t.isVip = a.vip;
t.receivedRewards = a.rd;
t.receivedVipRewards = a.vrd;
t.lTaskRates = a.td;
t.receivedTasks = a.dt;
t.taskRates = a.dv;
t.endT = o.endtime;
t.storeT[0] = o.activebegintime;
t.storeT[1] = o.activeendtime;
i.MessageCenter.dispatch(h.EvName.ANN_OPEN, !0);
r.default.prefabs.load("activeUI/anniversary/AnniversaryMainUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("AnniversaryMainUI");
s.PopUpMgr.addPopUp(o);
});
g.LocalStorageMgr.setItem("anni" + m.RoleBaseInfo.roleID, 1);
} else {
g.LocalStorageMgr.removeItem("anni" + m.RoleBaseInfo.roleID);
n.default.show(p.getText(1093));
i.MessageCenter.dispatch(h.EvName.ANN_OPEN, !1);
}
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_BUY_UP, function(e, o) {
if (1 == o.eRet) {
t.isVip = 1;
i.MessageCenter.dispatch(h.EvName.ANN_UPGRADE_SUCCESS);
n.default.show(p.getText(7297));
} else 4 == o.eRet && n.default.show(p.getText("8845"));
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_RECEIVE_AWARD, function(e, o) {
if (1 == o.eRet) {
var s = o.vip > 0 ? t.receivedVipRewards : t.receivedRewards;
s.includes(o.id) || s.push(o.id);
o.rewardArray && !cc.js.isEmptyObject(o.rewardArray) && u.default.addShowRewardUI1(o.rewardArray);
i.MessageCenter.dispatch(h.EvName.ANN_RECEIVE_AWARD, o);
}
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_BUY_LIVENESS, function(e, o) {
if (1 == o.eRet) {
t.liveness = o.n;
for (var s in o.td) t.lTaskRates[s] = o.td[s];
i.MessageCenter.dispatch(h.EvName.ANN_LIVENESS_CHANGED);
} else 3 == o.eRet && n.default.show(p.getText("7353"));
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_START_ROGUE, function(t, e) {
1 == e.eRet && r.default.prefabs.load("activeUI/anniversary/AnniversaryRogueUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), n = i.addComponent("AnniversaryRogueUI");
s.PopUpMgr.addPopUp(i);
n.setData(e.rgData);
});
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_CHOOS_ROGUE, function(t, e) {
if (1 == e.eRet) {
d.RogueModel.historyEnter();
i.MessageCenter.dispatch(h.EvName.ANN_CHOOSE_ROGUE);
}
}, this);
i.MessageCenter.on(a.HttpConst.ANN_PASS_FINISH_TASK, function(e, o) {
if (1 == o.eRet) {
for (var s = void 0, n = 0; n < o.dt.length; n++) if (!t.receivedTasks.includes(o.dt[n])) {
s = o.dt[n];
break;
}
t.receivedTasks = o.dt;
i.MessageCenter.dispatch(h.EvName.ANN_SCORE_RECEIVE_REWARD, s);
u.default.addShowRewardUI1(o.rewardArray);
}
}, this);
i.MessageCenter.on(h.EvName.UPDATE_ANNI_RED, function(t, e) {
f.RoleOtherInfo.anniTip = e > 0;
}, this);
};
t.prototype.reqGetAnnPassData = function() {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_GET_DATA);
};
t.prototype.reqBuyAnnUpgradePass = function() {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_BUY_UP);
};
t.prototype.reqReceiveAnnPassAward = function(t, e) {
var o = {
id: t,
vip: e ? 1 : 0
};
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_RECEIVE_AWARD, o);
};
t.prototype.reqBuyAnnPassLiveness = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_BUY_LIVENESS, {
num: t
});
};
t.prototype.reqStartAnnRogue = function() {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_START_ROGUE);
};
t.prototype.reqChooseAnnRogue = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_CHOOS_ROGUE, {
id: t
});
};
t.prototype.reqFinishTask = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.ANN_PASS_FINISH_TASK, {
taskId: t
});
};
t.prototype.checkTaskReceived = function(t) {
return this.receivedTasks.includes(t);
};
t.prototype.openUpgradeUI = function() {
r.default.prefabs.load("activeUI/anniversary/AnniversaryUpgradeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("AnniversaryUpgradeUI");
s.PopUpMgr.addPopUp(o);
});
};
t.prototype.checkTaskTip = function() {
var t = this.liveness, e = l.getTable("anniversary_pass_award"), o = l.getTable("anniversary_pass_task"), i = [];
for (var s in e) e[s].award3 > 0 && t < e[s].liveness && i.push(e[s].award3);
var n = !1;
for (var s in o) {
var r = o[s], a = this.getTaskValue(s), c = this.taskRates[s] ? this.taskRates[s] : 0;
if (!this.receivedTasks.includes(parseInt(s)) && !i.includes(parseInt(s)) && (6 == r.type ? c >= 4 : c >= a)) {
n = !0;
break;
}
}
return n;
};
t.prototype.getTaskValue = function(t) {
var e = l.getItem(t, "anniversary_pass_task"), o = e.value;
switch (e.type) {
case 7:
o = 1;
}
return o;
};
t.prototype.destroy = function() {};
return t;
}();
o.AnniversaryModel = new y();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LocalStorageMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"./RogueModel": "RogueModel"
} ],