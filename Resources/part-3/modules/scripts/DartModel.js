DartModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eddbaL1wUNJ/4VCHW8H7PtC", "DartModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DartModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../net/NetMgr"), s = t("./RoleOtherInfo"), l = t("../utils/EvName"), c = t("./vos/RoleBaseInfo"), p = t("../gamescenes/maputils/MapUtils"), h = t("../mgrs/StoryDialogMgr"), u = t("./RumorModel"), f = t("../mgrs/LocalStorageMgr"), d = t("./NewAdventureModel"), g = t("../gamescenes/helpers/NpcFactory"), m = t("../utils/MadUtilsTS"), y = function() {
function e() {
this.selectTag = 1;
this.dartState = 0;
this.cardID = 0;
this.eventID = 0;
this.pathId = 0;
this.birthPox = null;
this.currentIdx = 0;
this.dartCardPos = {};
this.dartCardNpc = [];
this.masterMap = {};
this.dartData = null;
}
e.prototype.init = function() {
var t = this;
this.selectTag = 1;
this.dartState = 0;
this.cardID = 0;
this.eventID = 0;
this.pathId = 0;
this.birthPox = null;
this.currentIdx = 0;
this.dartCardPos = {};
n.MessageCenter.on(r.HttpConst.CHOOSE_STATE, function(e, o) {
1 == o.eRet && (s.RoleOtherInfo.randomNpcLevel = t.selectTag);
}, this);
};
e.prototype.reqSetRandomNpcLevel = function(t) {
this.selectTag = t;
a.NetMgr.http.sendRequest(r.HttpConst.CHOOSE_STATE, {
state: t
});
};
e.prototype.setOpenDart = function(t) {
this.dartState = 1;
this.eventID = t;
this.save();
n.MessageCenter.dispatch(l.EvName.START_DART_EVENT);
};
e.prototype.getDartState = function() {
return this.dartState;
};
e.prototype.endDartState = function() {
this.dartState = 0;
this.cardID = 0;
this.pathId = 0;
this.currentIdx = 0;
c.RoleBaseInfo.killOrDart = 0;
this.selectTag = 1;
this.eventID = 0;
this.birthPox = null;
};
e.prototype.getPathPosition = function() {
for (var t = [], e = i.getItem(this.pathId, "dart"), o = e.x, n = e.y, r = 0; r < o.length; r++) {
var a = cc.v2(parseInt(o[r]), parseInt(n[r]));
t.push(a);
}
return t;
};
e.prototype.randDartCardEvent = function() {
var t = i.getTable("dart"), e = 0;
for (var o in t) e++;
this.pathId = Math.floor(Math.random() * (e - 1) + 1);
this.currentIdx = 0;
this.save();
};
e.prototype.setNextPoint = function() {
this.currentIdx++;
};
e.prototype.getDartCardPathId = function() {
return this.pathId;
};
e.prototype.getDartCardPathPox = function() {
return this.getPathPosition()[this.currentIdx];
};
e.prototype.getCurrentMonsterPox = function() {
return this.getPathPosition()[this.currentIdx];
};
e.prototype.getBirthPox = function() {
var t = i.getItem(this.pathId < 0 ? 1 : this.pathId, "dart");
cc.v2(0, 0);
return 0 == this.currentIdx ? cc.v2(parseInt(t.start[0]), parseInt(t.start[1])) : this.getCurOritionPox();
};
e.prototype.getCurOritionPox = function() {
return this.getPathPosition()[this.currentIdx - 1];
};
e.prototype.startDartCardStory = function(e) {
this.randDartCardEvent();
var o = this.getDartCardPathId(), n = i.getItem(o, "dart");
h.default.addDialogEvent(n.pickID, e);
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.hideButtonState = !0;
});
};
e.prototype.enterDartEvent = function() {
this.getDartCardPathId();
var t = u.RumorModel.getRandomEventID(this.currentIdx);
d.NewAdventureModel.onEnterAdventure(1, t);
};
e.prototype.read = function() {
var t = f.LocalStorageMgr.getItem(c.RoleBaseInfo.roleID + "_DartCard");
if (t && "" != t) {
var e = JSON.parse(t);
this.dartState = e.dartState;
this.eventID = e.eventID;
this.pathId = e.pathId;
} else {
this.dartState = 0;
this.cardID = 0;
this.pathId = 0;
}
this.currentIdx = 0;
};
e.prototype.save = function() {
var t = {};
t.dartState = this.dartState;
t.eventID = this.eventID;
t.pathId = this.pathId;
var e = JSON.stringify(t);
f.LocalStorageMgr.setItem(c.RoleBaseInfo.roleID + "_DartCard", e.toString());
};
e.prototype.addDartCartNpc = function(t) {
this.dartCardNpc.push(t);
};
e.prototype.addRobberNpc = function(t, e) {
if (!d.NewAdventureModel.isDeadMonster) {
var o = d.NewAdventureModel.getFightNpcId(), i = d.NewAdventureModel.getMonsterNpcId(parseInt(e.name));
if (parseInt(i) > 0) {
var n = g.NpcFactory.createDartRobberNpcObj(i), r = m.MadUtilsTS.createRandomNpcData(i), a = n.getComponent("DartRobberNpc");
a.updateNpcData(r);
var s = p.MapUtils.mapGameCoorConvert(e.x, e.y);
n.setPosition(s);
t.add2Scene(n);
this.masterMap[i] = n;
if (o == i) {
var l = a.getNpcData();
d.NewAdventureModel.setFightNpcData(o, l);
}
}
}
};
e.prototype.destroy = function() {
this.endDartState();
n.MessageCenter.dispatch(l.EvName.DELETE_DART_CARD_NPC, !0);
f.LocalStorageMgr.removeItem(c.RoleBaseInfo.roleID + "_DartCard");
d.NewAdventureModel.isDeadMonster = !0;
this.dartData && (this.dartData = null);
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.hideButtonState = !1;
});
};
e.prototype.judgeOrKillMonster = function() {
n.MessageCenter.dispatch(l.EvName.REMOVE_CLEAR_MONSTER);
};
e.prototype.setDartCardPox = function(t) {
this.dartCardPos[t.name] = p.MapUtils.mapGameCoorConvert(t.x, t.y);
};
return e;
}();
o.DartModel = new y();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gamescenes/helpers/NpcFactory": "NpcFactory",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./NewAdventureModel": "NewAdventureModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./RumorModel": "RumorModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],