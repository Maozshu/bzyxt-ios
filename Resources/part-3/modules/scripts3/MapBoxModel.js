MapBoxModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c403dXYH0xHDYEEF72+W+n2", "MapBoxModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MapBoxModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/mgrs/GSceneMgr"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/utils/EvName"), c = function() {
function t() {
this.showBoxs = [];
this.taskId = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.OPEN_RANDOM_BOX, this.onOpen, this);
};
t.prototype.open = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.OPEN_RANDOM_BOX, {
boxId: t
});
};
t.prototype.onOpen = function(t, e) {
if (1 == e.eRet) {
1 == e.resultType && e.hasOwnProperty("rewardArray") ? this.reward = e.rewardArray : 2 == e.resultType && e.hasOwnProperty("triggerTaskId") && (this.taskId = e.triggerTaskId);
i.MessageCenter.dispatch(a.EvName.OPEN_MAP_BOX, e.boxId);
}
};
t.prototype.addBox = function(t) {
this.showBoxs = this.showBoxs.concat(t);
this.refreshMapBox();
};
t.prototype.removeBox = function(t) {
this.showBoxs = this.showBoxs.filter(function(e) {
return !t.clearBoxs.includes(e);
});
this.refreshMapBox();
};
t.prototype.refreshMapBox = function() {
for (var t = s.GSceneMgr.scene.mapBoxs, e = 0; e < t.length; e++) t[e].active = this.showBoxs.includes(t[e].getComponent("MapBox").boxData.id);
};
return t;
}();
o.MapBoxModel = new c();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],