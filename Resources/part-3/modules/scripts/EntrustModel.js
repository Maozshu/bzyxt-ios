EntrustModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6883yZKyRCCZ5KQ3nkOr/u", "EntrustModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EntrustModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../mgrs/BundleMgr"), a = t("../core/ui/mgrs/PopUpMgr"), s = t("../mgrs/LayerMgr"), l = t("../utils/EvName"), c = t("../gui/uicomponents/Alert"), p = t("../gameconfigs/LangMgr"), h = t("../gameconfigs/CFMgr"), u = t("../mgrs/StoryDialogMgr"), f = t("../net/NetMgr"), d = t("./vos/RoleBaseInfo"), g = t("./InventoryModel"), m = t("./StoreModel"), y = function() {
function t() {
this.entrustNum = 0;
this.curTarget = null;
}
t.prototype.init = function() {
var t = this;
this.entrustNum = 0;
i.MessageCenter.on(n.HttpConst.GET_CIRCLE_TASK_LIST, function(e, o) {
if (1 == o.eRet) {
t.entrustNum = o.cNum;
r.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
a.PopUpMgr.addPopUp(i, s.LayerMgr.popUpLayer);
i.addComponent("HangTaskBg").showHangTaskUI(o.taskArr);
});
}
}, this);
i.MessageCenter.on(n.HttpConst.QUICK_FINISH_TASK, function(e, o) {
if (1 == o.eRet) {
var n = {
target: t.curTarget,
caidan: o.caidan
};
i.MessageCenter.dispatch(l.EvName.QUICK_FINISH_TASK_EVENT, n);
} else 2 == o.eRet && m.StoreModel.openChargeList();
}, this);
i.MessageCenter.on(n.HttpConst.DELEGATE_TASK, function(e, o) {
if (1 == o.eRet) {
var n = {
target: t.curTarget,
time: o.sTime
};
i.MessageCenter.dispatch(l.EvName.START_ENTRUST_TASK_EVENT, n);
} else 4 == o.eRet ? cc.log("服务器获取锁定装备数据出错") : 5 == o.eRet ? c.default.show(p.getText(8156)) : c.default.show(p.getText(1608));
}, this);
i.MessageCenter.on(n.HttpConst.CHANGE_DELEGATE_TASK, function(e, o) {
if (1 == o.eRet) {
var n = {};
for (var r in o.taskObj) {
var a = o.taskObj[r], s = {};
s.id = r;
s.state = a.s;
s.type = a.t;
s.lv = a.lv;
s.award = a.aw;
s.param = a.c;
s.sTime = a.d;
n[r] = s;
}
t.entrustNum = o.num;
i.MessageCenter.dispatch(l.EvName.CHANGE_ENTRUST_TASK_EVENT, n);
} else 4 == o.eRet ? c.default.show(p.getText("jh59")) : 3 == o.eRet && c.default.show(p.getText(1455));
}, this);
i.MessageCenter.on(n.HttpConst.CIRCLE_TASK_TASK, function(e, o) {
if (1 == o.eRet) {
i.MessageCenter.dispatch(l.EvName.SUCCESS_TASK_EVENT, {
target: t.curTarget
});
u.default.addShowRewardUI1(o.rewardObj, 0);
}
}, this);
};
t.prototype.reqCircleHangTask = function() {
f.NetMgr.http.sendRequest(n.HttpConst.GET_CIRCLE_TASK_LIST, {});
};
t.prototype.reqQuickFinishTask = function(t, e) {
this.curTarget = e;
f.NetMgr.http.sendRequest(n.HttpConst.QUICK_FINISH_TASK, {
taskID: t
});
};
t.prototype.reqDelegateTask = function(t, e) {
this.curTarget = e;
if (2 == t.type) {
var o = h.getItem(t.param[1], "item"), i = p.getText(1611);
if (1 == o.Type) {
var r = g.InventoryModel.equipmentDic;
if (r.hasOwnProperty(t.param[1]) && r[t.param[1]].num > 0) {
var a = h.getItem(t.param[1], "item");
i = (i = i.replace(/\[1\]/, p.getText(a.Name))).replace(/\[2\]/, "1");
c.default.show(i, [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && f.NetMgr.http.sendRequest(n.HttpConst.DELEGATE_TASK, {
taskID: t.id,
equipID: t.param[1]
});
});
} else c.default.show(p.getText(1608));
} else if (d.RoleBaseInfo.getItemNum(t.param[1]) >= t.param[2]) {
var s = h.getItem(t.param[1], "item");
i = (i = i.replace(/\[1\]/, p.getText(s.Name))).replace(/\[2\]/, t.param[2]);
c.default.show(i, [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && f.NetMgr.http.sendRequest(n.HttpConst.DELEGATE_TASK, {
taskID: t.id
});
});
} else c.default.show(p.getText(1608));
} else 4 == t.type ? d.RoleBaseInfo.coins >= parseInt(t.param[1]) ? c.default.show(p.getText(1612).replace(/\[1\]/, t.param[1]), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && f.NetMgr.http.sendRequest(n.HttpConst.DELEGATE_TASK, {
taskID: t.id
});
}) : c.default.show(p.getText(1608)) : f.NetMgr.http.sendRequest(n.HttpConst.DELEGATE_TASK, {
taskID: t.id
});
};
t.prototype.reqChangeDelegateTask = function(t, e) {
f.NetMgr.http.sendRequest(n.HttpConst.CHANGE_DELEGATE_TASK, {
tIDArr: t,
type: e
});
};
t.prototype.reqGetDelegateReward = function(t, e) {
this.curTarget = e;
f.NetMgr.http.sendRequest(n.HttpConst.CIRCLE_TASK_TASK, {
taskID: t
});
};
return t;
}();
o.EntrustModel = new y();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InventoryModel": "InventoryModel",
"./StoreModel": "StoreModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],