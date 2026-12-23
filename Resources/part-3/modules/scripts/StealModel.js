StealModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a63cYZspxJ5qN7+c1cD0lo", "StealModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.StealModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../net/HttpConst"), a = t("../gameconfigs/LangMgr"), s = t("../mgrs/BundleMgr"), l = t("../mgrs/LayerMgr"), c = t("../core/ui/mgrs/PopUpMgr"), p = t("../utils/EvName"), h = t("../mgrs/GSceneMgr"), u = t("../net/NetMgr"), f = function() {
function t() {
this.inPrison = !1;
this.canSteal = !1;
this.npcSceneID = 0;
this.npcData = null;
this.inPrison = !1;
this.canSteal = !1;
this.npcSceneID = 0;
this.npcData = null;
}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst.GET_STEAL_NPC_INFO, function(t, e) {
var o = e;
3 == o.eRet ? n.default.show(a.getText(3513)) : 2 == o.eRet ? n.default.show(a.getText(3514)) : 1 == o.eRet && s.default.prefabs.load("stealUI/StealPanelUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e), n = i.addComponent("StealPanel");
c.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
n.setData({
npcID: o.npcid,
npclv: o.npclv,
rage: o.angry,
stealLv: o.lv
});
});
}, this);
i.MessageCenter.on(r.HttpConst.REQ_STRETCH, function(t, e) {
var o = e;
1 == o.eRet && i.MessageCenter.dispatch(p.EvName.ON_REQ_STRETCH, o.angry);
}, this);
i.MessageCenter.on(r.HttpConst.DO_STEAL, function(t, e) {
var o = e;
1 == o.eRet && i.MessageCenter.dispatch(p.EvName.ON_RAGE_CHANGE, o);
}, this);
i.MessageCenter.on(r.HttpConst.END_PRISON, function(t, e) {
var o = e;
1 == o.eRet ? 2 == o.type ? i.MessageCenter.dispatch(p.EvName.ON_SENTENCE_END) : h.GSceneMgr.go2Scene(1130) : 1 == o.type ? n.default.show(a.getText(3589)) : s.default.prefabs.load("stealUI/PrisonTimeAlert", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("PrisonTimeAlert").time1 = Math.floor(.001 * o.stime);
c.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer, 1, !0);
});
}, this);
};
t.prototype.reqStretch = function(t) {
u.NetMgr.http.sendReqWithMask(r.HttpConst.REQ_STRETCH, {
npcid: t
});
};
t.prototype.reqNpcInfo = function(t) {
u.NetMgr.http.sendRequest(r.HttpConst.GET_STEAL_NPC_INFO, {
npcid: t
});
};
t.prototype.reqSteal = function(t, e) {
u.NetMgr.http.sendReqWithMask(r.HttpConst.DO_STEAL, {
npcid: t,
win: e
});
};
t.prototype.reqRelease = function(t) {
u.NetMgr.http.sendRequest(r.HttpConst.END_PRISON, {
type: t
});
};
t.prototype.reqFree = function() {
u.NetMgr.http.sendRequest(r.HttpConst.WIN_PRISON);
};
t.prototype.destroy = function() {
this.canSteal = !1;
this.inPrison = !1;
};
return t;
}();
o.StealModel = new f();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName"
} ],