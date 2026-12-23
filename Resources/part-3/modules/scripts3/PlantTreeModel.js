PlantTreeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "92236GUPFdIZIbCvq7My5Ve", "PlantTreeModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PlantTreeModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/LayerMgr"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/net/NetMgr"), p = t("../../scripts/gameconfigs/LangMgr"), l = t("../../scripts/utils/EvName"), h = t("../../scripts/mgrs/StoryDialogMgr"), u = function() {
function t() {
this.plantingData = {};
this.fieldMaxId = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(a.HttpConst.GET_TREE_PLANTING, this.onGetTreePlantingData, this);
i.MessageCenter.on(a.HttpConst.PLANT_TREE, this.onPlantTreeCall, this);
i.MessageCenter.on(a.HttpConst.TENDING_TREES, this.onTendingTreesCall, this);
i.MessageCenter.on(a.HttpConst.TREES_RECEIVE_REWARD, this.onReceiveRewardCall, this);
};
t.prototype.reqGetTreePlanting = function() {
c.NetMgr.http.sendRequest(a.HttpConst.GET_TREE_PLANTING, {});
};
t.prototype.onGetTreePlantingData = function(t, e) {
if (1 == e.eRet) {
this.plantingData = e.plantingData;
for (var o in this.plantingData) this.fieldMaxId < parseInt(o) && (this.fieldMaxId = parseInt(o));
cc.assetManager.getBundle("plantTree").load("prefabs/PlantTreeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, r.LayerMgr.popUpLayer);
});
} else 2 == e.eRet && n.default.show(p.getText(1093));
};
t.prototype.reqPlantTree = function(t, e) {
c.NetMgr.http.sendRequest(a.HttpConst.PLANT_TREE, {
field: t,
id: e
});
};
t.prototype.onPlantTreeCall = function(t, e) {
if (1 == e.eRet) {
this.plantingData = e.plantingData;
i.MessageCenter.dispatch(l.EvName.REFRESH_PLANTTREE);
} else 2 == e.eRet && n.default.show(p.getText(1093));
};
t.prototype.reqTendingTrees = function(t, e, o) {
void 0 === o && (o = 0);
c.NetMgr.http.sendRequest(a.HttpConst.TENDING_TREES, {
field: t,
type: e,
count: o
});
};
t.prototype.onTendingTreesCall = function(t, e) {
if (1 == e.eRet) {
this.plantingData = e.plantingData;
i.MessageCenter.dispatch(l.EvName.REFRESH_PLANTTREE);
} else 2 == e.eRet && n.default.show(p.getText(1093));
};
t.prototype.reqReceiveReward = function(t) {
c.NetMgr.http.sendRequest(a.HttpConst.TREES_RECEIVE_REWARD, {
field: t
});
};
t.prototype.onReceiveRewardCall = function(t, e) {
if (1 == e.eRet) {
this.plantingData = e.plantingData;
h.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(l.EvName.REFRESH_PLANTTREE);
} else 2 == e.eRet && n.default.show(p.getText(1093));
};
return t;
}();
o.PlantTreeModel = new u();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],