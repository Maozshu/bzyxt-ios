LevelBonusModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bdb71RFnDNE9Ktbba4ENVbo", "LevelBonusModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.LevelBonusModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/mgrs/BundleMgr"), c = t("../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../scripts/mgrs/LayerMgr"), l = t("../../scripts/mgrs/StoryDialogMgr"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/models/SkillTable"), d = t("../../scripts/gameconfigs/LangMgr"), g = t("../../scripts/models/CrossServiceModel"), m = function() {
function t() {
this.bonusMap = null;
this.bonusObj = {};
this.endTime = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_LEVEL_BONUS_DATA, this.onGetLevelBonusData, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_BONUS_AWARD, this.onReceiveBonusAward, this);
};
t.prototype.isShowMenuLvBonus = function() {
return !(!this.bonusMap || g.CrossServiceModel.isEnterCrossServer(!1));
};
t.prototype.isShowLvBonusTanhao = function() {
if (!this.isShowMenuLvBonus()) return !1;
var t = !1, e = u.SkillTable.getMyRoleArtLv();
for (var o in this.bonusMap) if (2 != this.bonusMap[o][0] && e >= this.bonusMap[o][1]) {
t = !0;
break;
}
return t;
};
t.prototype.reqGetLevelBonusData = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_LEVEL_BONUS_DATA, {});
};
t.prototype.onGetLevelBonusData = function(t, e) {
if (1 == e.eRet) {
this.bonusObj = e.bonusObj;
this.endTime = e.endTime;
a.default.prefabs.load("activeUI/LevelBonusUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, c.Modal.Transparent, !0);
});
} else if (3 == e.eRet) {
s.default.show(d.getText(1014));
this.bonusMap = null;
} else if (4 == e.eRet) {
s.default.show(d.getText(1014));
this.bonusMap = null;
}
i.MessageCenter.dispatch(h.EvName.REFRESH_LV_BONUS_ICON);
};
t.prototype.reqReceiveBonusAward = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_BONUS_AWARD, {
bonusId: t
});
};
t.prototype.onReceiveBonusAward = function(t, e) {
if (1 == e.eRet) {
this.bonusMap[e.bonusId][0] = 2;
this.bonusObj[e.bonusId][0] = 2;
l.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(h.EvName.REFRESH_LEVEL_BONUS);
i.MessageCenter.dispatch(h.EvName.REFRESH_LV_BONUS_TANHAO);
} else 3 == e.eRet ? s.default.show(d.getText(1014)) : 4 == e.eRet && s.default.show(d.getText(1014));
};
return t;
}();
o.LevelBonusModel = new m();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/CrossServiceModel": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],