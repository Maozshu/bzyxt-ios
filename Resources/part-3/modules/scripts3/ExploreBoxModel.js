ExploreBoxModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b5e25yjMKpNI6vJJWs5VJeO", "ExploreBoxModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ExploreBoxModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/mgrs/GSceneMgr"), n = t("../../scripts/models/CopyFightModel"), r = t("../../scripts/models/vos/RoleBaseInfo"), a = t("../../scripts/net/Net"), c = t("../net3/HttpConst3"), p = t("./RogueModel"), l = t("../../scripts/gameconfigs/LangMgr"), h = t("../../scripts/mgrs/StoryDialogMgr"), u = t("../../scripts/utils/EvName"), d = function() {
function t() {
this.showMap = {};
this.boxMap = {};
}
t.prototype.init = function() {
i.MessageCenter.on(c.HttpConst3.STC_ExploreBoxOpenNotify, this.onOpen, this);
i.MessageCenter.on(c.HttpConst3.STC_ExploreBoxRefreshNotify, this.onReset, this);
i.MessageCenter.on(u.EvName.SCENE_CHANGED, this.onSceneCh, this);
};
t.prototype.setData = function(t) {
for (var e in t) t[e] = t[e].dropInfo;
this.showMap = t;
};
t.prototype.open = function(t) {
a.Net.sendMsg(c.HttpConst3.CTS_ExploreBoxOpenReq, {
map: s.GSceneMgr.curSceneID,
locate: t
});
};
t.prototype.onOpen = function(t, e) {
delete this.showMap[e.map][e.locate];
if (e.roleId == r.RoleBaseInfo.roleID) {
var o = [ {
ItemID: e.itemId,
ItemCount: e.itemCount
} ];
n.CopyFightModel.saveItemData(o);
var i = {};
i[e.itemId.toString()] = e.itemCount;
h.default.addShowRewardUI1(i, 0);
}
this.boxMap[e.locate] && this.boxMap[e.locate].hide();
};
t.prototype.onReset = function(t, e) {
this.showMap[e.map] = e.dropInfo.dropInfo;
this.showBoxs();
s.GSceneMgr.curSceneID == e.map && p.RogueModel.popText(l.getText(6013726));
};
t.prototype.showBox = function(t, e) {
var o = t.getComponent("ExploreBox"), i = this.showMap[s.GSceneMgr.curSceneID];
this.boxMap[e] = o;
i && i.hasOwnProperty(e) ? o.show() : o.hide();
};
t.prototype.showBoxs = function() {
for (var t = s.GSceneMgr.scene.exploreBoxs, e = 0; e < t.length; e++) {
var o = t[e];
this.showBox(o, o.getComponent("ExploreBox").id);
}
};
t.prototype.onSceneCh = function() {
this.boxMap = {};
};
return t;
}();
o.ExploreBoxModel = new d();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/CopyFightModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"./RogueModel": "RogueModel"
} ],