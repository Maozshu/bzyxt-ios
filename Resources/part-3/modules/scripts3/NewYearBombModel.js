NewYearBombModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20caenvtEtH1IxvwmfBUv+g", "NewYearBombModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NewYearBombModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/mgrs/BundleMgr"), r = t("../../scripts/mgrs/GSceneMgr"), a = t("../../scripts/mgrs/LayerMgr"), c = t("../../scripts/models/NewYearActiveModel"), p = t("../../scripts/utils/EvName"), l = t("../net3/HttpConst3"), h = t("../../scripts/gameconfigs/LangMgr"), u = t("../../scripts/gameconfigs/CFMgr"), d = t("../../scripts/net/NetMgr"), g = t("../utils3/EvName3"), m = t("../../scripts/models/InventoryModel"), f = t("../../scripts/utils/EqUtils"), y = t("./WarmUpModel"), v = t("../../scripts/models/vos/RoleBaseInfo"), _ = t("../../scripts/mgrs/StoryDialogMgr"), M = t("../../scripts/gui/uicomponents/Alert"), C = t("../../scripts/models/ColorVerModel"), I = t("../../scripts/mgrs/TimeMgr"), b = t("../../scripts/models/RoleOtherInfo"), N = function() {
function t() {
this.layerNode = null;
this.actionPlayState = !1;
this.fakePlayerAy = null;
this.awardNum = 0;
this.showingPage = !1;
this.curBeastHp = 0;
this.beastId = 0;
this.curSelectType = 0;
this.endTime = 0;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(p.EvName.REACH_ACTIVE_DESTINATION, function() {
var e = r.GSceneMgr.getCurSceneID();
if (!c.NewYearActiveModel.judgeMapId(e) && !t.layerNode) {
cc.log("打开界面");
n.default.loadFrom(n.default.prefabs, "activeUI/yearBeastUI/NewYearActiveUI", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
t.layerNode = o;
o.addComponent("NewYearActiveUI");
s.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer, 0);
});
}
}, this);
i.MessageCenter.on(l.HttpConst3.GET_NIAN_SHOU_DATA, function(e, o) {
if (1 == o.eRet) {
t.curBeastHp = o.hp;
t.beastId = o.id;
t.endTime = o.eTime;
r.GSceneMgr.mode = 11;
C.ColorVerModel.changeColorBeforeEnter(function() {
r.GSceneMgr.go2Scene(40036, cc.v3(750, 250));
}, 0);
} else M.default.show(h.getText(1093));
}, this);
i.MessageCenter.on(l.HttpConst3.BOMB_NIAN_SHOU, function(e, o) {
if (1 == o.eRet) {
var s = void 0;
if (t.beastId == o.id) s = t.curBeastHp - o.hp; else {
var n = u.getSnowData(2);
s = t.curBeastHp;
for (var r in n) {
var a = parseInt(r);
if (!(a <= t.beastId)) if (a == o.id) s += n.hp - o.hp; else {
if (!(a < o.id)) break;
s += n.hp;
}
}
}
t.curBeastHp = o.hp;
t.beastId = o.id;
o.dmg = s;
o.type = t.curSelectType;
i.MessageCenter.dispatch(g.EvName3.BOMB_NIAN_EVT, o);
}
}, this);
i.MessageCenter.on(p.EvName.CLEAR_LAYER_NODE, function() {
t.clearLayerNode();
}, this);
i.MessageCenter.on(l.HttpConst3.GET_NIAN_TASK_DATA, function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(g.EvName3.GET_NIAN_DATA_EVT, e);
}, this);
i.MessageCenter.on(l.HttpConst3.SUBMIT_NIAN_ITEM, function(t, e) {
if (1 == e.eRet) {
b.RoleOtherInfo.setActivityData(78, 0);
i.MessageCenter.dispatch(g.EvName3.SUBMIT_NIAN_ITEM_EVT, e);
i.MessageCenter.dispatch(p.EvName.REFRESH_ACTIVE_TIP);
(e.rewardArray || e.equipObj) && _.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
}
}, this);
i.MessageCenter.on(l.HttpConst3.NIAN_TASK_COMPLETE, function(t, e) {
if (1 == e.eRet) {
b.RoleOtherInfo.setActivityData(78, 0);
i.MessageCenter.dispatch(g.EvName3.FINISH_NIAN_TASK_EVT, e);
i.MessageCenter.dispatch(p.EvName.REFRESH_ACTIVE_TIP);
(e.rewardArray || e.equipObj) && _.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
}
}, this);
i.MessageCenter.on(l.HttpConst3.NIAN_TASK_REFRESH, function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(g.EvName3.REFRESH_NIAN_TASK_EVT, e);
}, this);
};
t.prototype.reqUseFireWork = function(t, e, o) {
this.curSelectType = t + 1;
d.NetMgr.http.sendRequest(l.HttpConst3.BOMB_NIAN_SHOU, {
itemId: e,
type: o
});
};
t.prototype.reqGetActiveData = function() {
d.NetMgr.http.sendRequest(l.HttpConst3.GET_NIAN_SHOU_DATA, {});
};
t.prototype.reqGetTaskData = function() {
d.NetMgr.http.sendRequest(l.HttpConst3.GET_NIAN_TASK_DATA, {});
};
t.prototype.reqRefreshTask = function(t) {
d.NetMgr.http.sendRequest(l.HttpConst3.NIAN_TASK_REFRESH, {
taskId: t
});
};
t.prototype.reqCompleteTask = function(t) {
d.NetMgr.http.sendRequest(l.HttpConst3.NIAN_TASK_COMPLETE, {
taskId: t
});
};
t.prototype.reqSubmitItem = function(t, e, o) {
d.NetMgr.http.sendRequest(l.HttpConst3.SUBMIT_NIAN_ITEM, {
taskId: t,
itemMap: e,
equipMap: o
});
};
t.prototype.checkSpTask = function(t) {
var e = u.getItem(t, "nianshou_task");
return 2 == u.getItem(e.task_level, "nianshou_task_level").type;
};
t.prototype.getNeedNum = function(t) {
var e, o = u.getItem(t, "nianshou_task").task_type;
switch (o[0]) {
case 9:
case 15:
case 16:
e = 1;
break;

default:
e = o[1];
}
return e;
};
t.prototype.getItemOrEquipNum = function(t) {
var e = 0;
if (0 == u.getItem(t, "item").Limit) {
var o = m.InventoryModel.equipmentDic;
for (var i in o) if (o[i].itemID == t) {
var s = f.EqUtils.equipChangeNormalEq(i, o[i]);
y.WarmUpModel.isEquipCanSubmit(s) && (e += f.EqUtils.equipNum(s.uID));
}
} else e += v.RoleBaseInfo.getItemNum(t);
return e;
};
t.prototype.getSnowInfo = function() {
return u.getSnowData(2)[this.beastId];
};
t.prototype.clearLayerNode = function() {
this.layerNode = null;
};
t.prototype.removeLayer = function() {
if (this.layerNode) {
this.layerNode.removeFromParent(!0);
this.layerNode.destroy();
this.clearLayerNode();
}
};
t.prototype.checkDuringTime = function() {
return I.TimeMgr.getSTimestamp() < this.endTime;
};
t.prototype.getBeastHp = function() {
return this.curBeastHp;
};
t.prototype.destroy = function() {
this.removeLayer();
};
return t;
}();
o.NewYearBombModel = new N();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/ColorVerModel": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/NewYearActiveModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EqUtils": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3",
"./WarmUpModel": "WarmUpModel"
} ],