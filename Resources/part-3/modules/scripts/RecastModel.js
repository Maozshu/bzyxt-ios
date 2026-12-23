RecastModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f260fHrU8RCqJHbj6SN0wBt", "RecastModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RecastModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../mgrs/TimeMgr"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../gameconfigs/LangMgr"), c = t("./InhertEquipModel"), p = t("../mgrs/StoryDialogMgr"), h = t("./StoreModel"), u = t("../net/NetMgr"), f = function() {
function t() {
this.formulaArr = [];
this.formulaArr = [];
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(a.HttpConst.CHECK_LIVE, function(e, o) {
o.hasOwnProperty("formulaArr") && (t.formulaArr = o.formulaArr);
o.hasOwnProperty("inherit") && o.inherit.length && c.InhertEquipModel.allInhertEquips.hasOwnProperty(o.inherit[0]) && delete c.InhertEquipModel.allInhertEquips[o.inherit[0]];
i.MessageCenter.dispatch(s.EvName.CHANG_MENU_PAGE, {
index: 3,
viewName: "forgingUI/ForgingSystemUI",
scriptName: "ForgingSystemUI",
data: o
});
}, this);
i.MessageCenter.on(a.HttpConst.BEGINCAST, function(t, e) {
if (1 == e.eRet) {
r.TimeMgr.sserverT = e.sTime;
r.TimeMgr.startTime = Date.now();
e.type = 1;
i.MessageCenter.dispatch(s.EvName.BEGIN_CAST_EVENT, e);
} else 7 == e.eRet ? n.default.show(l.getText(1345)) : 8 == e.eRet ? cc.log("服务器获取锁定装备数据出错") : 9 == e.eRet && cc.log("锁定装备不能分解");
e.hasOwnProperty("inherit") && e.inherit.length && c.InhertEquipModel.allInhertEquips.hasOwnProperty(e.inherit[0]) && delete c.InhertEquipModel.allInhertEquips[e.inherit[0]];
}, this);
i.MessageCenter.on(a.HttpConst.END_CAST, function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("inherit") && e.inherit.length && (c.InhertEquipModel.allInhertEquips[e.inherit[0]] = e.inherit[1]);
p.default.addShowRewardUI1({}, 0, e.equipObj);
e.type = 0;
i.MessageCenter.dispatch(s.EvName.END_CAST_EVENT, e);
} else 2 == e.eRet && h.StoreModel.openChargeList();
}, this);
i.MessageCenter.on(a.HttpConst.BEGIN_MAKE_QUIP, function(t, e) {
if (1 == e.eRet) {
r.TimeMgr.sserverT = e.sTime;
r.TimeMgr.startTime = Date.now();
e.type = 2;
i.MessageCenter.dispatch(s.EvName.BEGIN_CAST_EVENT, e);
}
}, this);
i.MessageCenter.on(a.HttpConst.END_MAKE_QUIP, function(t, e) {
if (1 == e.eRet) {
p.default.addShowRewardUI1(e.hasOwnProperty("rewardArray") ? e.rewardArray : {}, 0, e.equipObj);
e.type = 1;
i.MessageCenter.dispatch(s.EvName.END_CAST_EVENT, e);
} else 2 == e.eRet && h.StoreModel.openChargeList();
}, this);
i.MessageCenter.on(a.HttpConst.BEGINE_MAKE_MEDICINE, function(t, e) {
if (1 == e.eRet) {
r.TimeMgr.sserverT = e.sTime;
r.TimeMgr.startTime = Date.now();
e.type = 3;
i.MessageCenter.dispatch(s.EvName.BEGIN_CAST_EVENT, e);
}
}, this);
i.MessageCenter.on(a.HttpConst.END_MAKE_MEDICINE, function(t, e) {
if (1 == e.eRet) {
p.default.addShowRewardUI1(e.hasOwnProperty("rewardArray") ? e.rewardArray : {}, 0, e.equipObj);
e.type = 2;
i.MessageCenter.dispatch(s.EvName.END_CAST_EVENT, e);
} else 2 == e.eRet && h.StoreModel.openChargeList();
}, this);
};
t.prototype.CheckFormula = function(t) {
for (var e = 0; e < this.formulaArr.length; e++) if (t == parseInt(this.formulaArr[e])) return !0;
return !1;
};
t.prototype.reqCheckCastState = function() {
u.NetMgr.http.sendRequest(a.HttpConst.CHECK_LIVE, {});
};
t.prototype.reqBeginRecast = function(t, e) {
var o = {
itemID: t,
quality: e
};
u.NetMgr.http.sendRequest(a.HttpConst.BEGINCAST, o);
};
t.prototype.reqEndCast = function(t) {
u.NetMgr.http.sendRequest(a.HttpConst.END_CAST, {
flag: t
});
};
t.prototype.reqBuildEquip = function(t, e) {
var o = {
itemID: t,
itemNum: e
};
u.NetMgr.http.sendRequest(a.HttpConst.BEGIN_MAKE_QUIP, o);
};
t.prototype.reqEndMakeEquip = function(t) {
u.NetMgr.http.sendRequest(a.HttpConst.END_MAKE_QUIP, {
flag: t
});
};
t.prototype.reqBeginMakeMedicine = function(t, e) {
var o = {
itemID: t,
itemNum: e
};
u.NetMgr.http.sendRequest(a.HttpConst.BEGINE_MAKE_MEDICINE, o);
};
t.prototype.reqEndMedicine = function(t) {
u.NetMgr.http.sendRequest(a.HttpConst.END_MAKE_MEDICINE, {
flag: t
});
};
return t;
}();
o.RecastModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InhertEquipModel": "InhertEquipModel",
"./StoreModel": "StoreModel"
} ],