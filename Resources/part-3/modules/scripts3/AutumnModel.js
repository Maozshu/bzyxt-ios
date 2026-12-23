AutumnModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5645Pb3x5LfZYCdYavNVJa", "AutumnModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AutumnModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/BundleMgr"), a = t("../../scripts/mgrs/StoryDialogMgr"), c = t("../../scripts/models/vos/RoleBaseInfo"), p = t("../../scripts/net/HttpConst"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/gameconfigs/LangMgr"), d = t("../../scripts/mgrs/LayerMgr"), g = function() {
function t() {
this.maxNum = 0;
}
t.prototype.init = function() {
var t = this;
this.maxNum = 3;
i.MessageCenter.on(p.HttpConst.GET_MA_ACTIVITY, function(e, o) {
if (1 == o.eRet) {
t.maxNum = o.rts;
if (0 == t.maxNum) n.default.show(u.getText(7501)); else {
var i = {
rts: o.rts,
sn: o.sn,
nt: o.nt
};
r.default.prefabs.load("activeUI/AutumnFestivalUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("AutumnFestivalUI").setData(i);
s.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer, s.Modal.Transparent, !0, !0);
});
}
} else 3 == o.eRet && n.default.show(u.getText(1e3));
}, this);
i.MessageCenter.on(p.HttpConst.SUBMIT_NUM_MA, function(e, o) {
o.hasOwnProperty("rts") && (t.maxNum = o.rts);
1 == o.eRet ? i.MessageCenter.dispatch(h.EvName.AUTUMN_REWARD_EVENT, o) : 4 == o.eRet || 6 == o.eRet || 10 == o.eRet && n.default.show(u.getText(1e3));
}, this);
i.MessageCenter.on(p.HttpConst.REWARD_MA_ACTIVITY, function(e, o) {
o.hasOwnProperty("rts") && (t.maxNum = o.rts);
if (1 == o.eRet) {
i.MessageCenter.dispatch(h.EvName.AUTUMN_REWARD_EVENT, {
rts: o.rts,
sn: o.sn,
nt: o.nt
});
a.default.addShowRewardUI1(o.rewardArray, 0, {});
} else if (6 == o.eRet) n.default.show(u.getText(1e3)); else if (2 == o.eRet || 3 == o.eRet || 4 == o.eRet) {
i.MessageCenter.dispatch(h.EvName.AUTUMN_REWARD_EVENT, {
rts: o.rts,
sn: o.sn,
nt: o.nt
});
n.default.show(u.getText(7501));
}
}, this);
};
t.prototype.reqNewRolePay = function() {
l.NetMgr.http.sendRequest(p.HttpConst.GET_CRL_ACTIVE_DATA, {
roleID: c.RoleBaseInfo.roleID
});
};
t.prototype.reqAutumnAction = function() {
l.NetMgr.http.sendRequest(p.HttpConst.GET_MA_ACTIVITY, {}, null);
};
t.prototype.reqsumitNum = function(t) {
l.NetMgr.http.sendRequest(p.HttpConst.SUBMIT_NUM_MA, {
num: t
});
};
t.prototype.reqRewardAction = function() {
l.NetMgr.http.sendReqWithMask(p.HttpConst.REWARD_MA_ACTIVITY, {});
};
return t;
}();
o.AutumnModel = new g();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],