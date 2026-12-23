SpecialAdventureModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a2665v7kgJCppi3qqnjgDz7", "SpecialAdventureModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpecialAdventureModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("../utils/EvName"), a = t("./InventoryDB"), s = t("../gameconfigs/CFMgr"), l = t("../gameconfigs/LangMgr"), c = t("../gui/uicomponents/Alert"), p = t("../mgrs/StoryDialogMgr"), h = t("../net/NetMgr"), u = t("../mgrs/TimeMgr"), f = t("./RumorModel"), d = t("./DartModel"), g = t("./InventoryModel"), m = t("../mgrs/BattleMgr"), y = t("../mgrs/BundleMgr"), v = t("../core/ui/mgrs/PopUpMgr"), _ = t("../mgrs/LayerMgr"), S = t("../mgrs/GSceneMgr"), M = t("../utils/MadUtilsTS"), I = t("../gamescenes/sceneModel/CalendarMgr"), E = function() {
function e() {
this.adventureData = {};
this.adventureId = 0;
this.callBackFunc = null;
this.rewardsStr = "";
this.itemType = 0;
this.adventureData = {};
this.adventureId = 0;
this.callBackFunc = null;
this.rewardsStr = "";
this.itemType = 0;
}
e.prototype.init = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.CHECKSPECIAL, function(e, o) {
if (1 == o.eRet) {
i.MessageCenter.dispatch(r.EvName.CLOSE_MAIN_MENU);
i.MessageCenter.dispatch(r.EvName.CHECK_NPC_CLOSE_EVENT);
t.startAdventure();
} else {
t.callBackFunc && t.callBackFunc();
t.notAdventureUseItems(o);
}
t.rewardsStr.length > 0 && c.default.show(t.rewardsStr, null, null, l.getText(123));
}, this);
i.MessageCenter.on(n.HttpConst.ROLLDICE_EVENT, function(t, e) {
1 != e.eRet && 2 != e.eRet && 3 != e.eRet || i.MessageCenter.dispatch(r.EvName.ROLL_DICE_EVENT, e);
}, this);
i.MessageCenter.on(n.HttpConst.BRING_SPECIAL_AWARD, function(t, e) {
1 == e.eRet && (M.MadUtilsTS.isNullObj(e.rewardArray) && M.MadUtilsTS.isNullObj(e.equipObj) || p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj));
}, this);
};
e.prototype.reqSpecialAdventure = function(t, e, o) {
void 0 === e && (e = null);
void 0 === o && (o = "");
var i = s.getAdventureTypeData(t), r = this.judAdventureState(i, t);
this.itemType = 0;
if (r.hasOwnProperty("type")) {
this.adventureId = r.ID;
this.callBackFunc = e;
this.rewardsStr = o;
h.NetMgr.http.sendRequest(n.HttpConst.CHECKSPECIAL, {
type: r.ID
});
}
};
e.prototype.judAdventureState = function(t, e) {
var o = {}, i = new Date(u.TimeMgr.getSTimestamp()).getHours(), n = S.GSceneMgr.getCurSceneID();
for (var r in t) {
var a = t[r], s = a.time;
if (0 == a.parameter || parseInt(a.parameter) > 0 && 4 != e && f.RumorModel.randEventArray.indexOf(parseInt(a.parameter)) >= 0 || parseInt(a.parameter) > 0 && 4 == e && f.RumorModel.getRandomEventID(d.DartModel.currentIdx) == parseInt(a.parameter) || parseInt(a.parameter) > 0 && 7 == e && n == Number(a.parameter)) {
if (!(s.length > 0)) {
o = a;
break;
}
var l = I.CalendarMgr.curHour;
if (1 == s[0] && i >= parseInt(s[1]) && i < parseInt(s[2])) {
o = a;
break;
}
if (2 == s[0] && (i >= parseInt(s[1]) || i < parseInt(s[2]))) {
o = a;
break;
}
if (3 == s[0] && l >= parseInt(s[1]) && l <= parseInt(s[2])) {
o = a;
break;
}
}
}
return o;
};
e.prototype.reqRollDice = function(t) {
h.NetMgr.http.sendRequest(n.HttpConst.ROLLDICE_EVENT, t);
};
e.prototype.reqGetBringAward = function(t, e) {
h.NetMgr.http.sendRequest(n.HttpConst.BRING_SPECIAL_AWARD, {
flag: t,
type: e
});
};
e.prototype.startAdventure = function() {
this.adventureData = s.getAdventureAllData(this.adventureId);
if (this.adventureData.npc.length) {
var t = {
npcAy: this.adventureData.npc,
npcPox: this.adventureData.coordinate
};
i.MessageCenter.dispatch(r.EvName.ADD_RANDOM_NPC, t);
}
if ("0" == this.adventureData.pic) this.firstDialogStory(); else {
var e = this.adventureData.pic.split("|");
p.default.CartoonPlayerPic(e, this.firstDialogStory.bind(this));
}
};
e.prototype.firstDialogStory = function() {
p.default.addDialogEvent(this.adventureData.dialog, 0, this.selectOneEventFunc.bind(this), this.selectOneDialog.bind(this), this.selectTwoDialog.bind(this));
};
e.prototype.selectOneEventFunc = function() {
var e = this;
if (1 == this.adventureId || 9 == this.adventureId) Promise.resolve().then(function() {
return t("../models/ColorVerModel");
}).then(function(t) {
t.ColorVerModel.autoChangeColor(function() {
y.default.prefabs.load("duchang/duchang1", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
v.PopUpMgr.addPopUp(o, _.LayerMgr.popUpLayer);
o.addComponent("GambingUI").setDatas(1);
});
});
}); else if (1 == this.adventureData.action) this.onFightOver(!0); else if (2 == this.adventureData.action) {
var o = s.getItem(this.adventureData.npc[0], "npc"), i = {
npcSceneID: 1,
npcID: this.adventureData.npc[0],
npcData: o,
showbubble: !1
};
m.BattleMgr.startNpcFight(i).then(function(t) {
e.onFightOver(t.win);
});
}
};
e.prototype.selectOneDialog = function() {
var t = this;
if ("0" == this.adventureData.pic1) p.default.addDialogEvent(this.adventureData.selectdialog1, 0, this.selectOneEventFunc.bind(this)); else {
var e = this.adventureData.pic1.split("|");
p.default.CartoonPlayerPic(e, function() {
p.default.addDialogEvent(t.adventureData.selectdialog1, 0, t.selectOneEventFunc.bind(t));
});
}
};
e.prototype.selectTwoDialog = function() {
p.default.addDialogEvent(this.adventureData.selectdialog2, 0, null);
};
e.prototype.onFightOver = function(t) {
var e = this;
if (t) {
if ("0" == this.adventureData.picwin) p.default.addDialogEvent(this.adventureData.windialog, 0, this.showWinEvent.bind(this)); else {
var o = this.adventureData.picwin.split("|");
p.default.CartoonPlayerPic(o, function() {
p.default.addDialogEvent(e.adventureData.windialog, 0, e.showWinEvent.bind(e));
});
}
this.adventureData.npc2.length && i.MessageCenter.dispatch(r.EvName.HIDE_NPC_EVENT, this.adventureData.npc2);
} else p.default.addDialogEvent(this.adventureData.losedialog, 0, this.showFailEvent.bind(this));
};
e.prototype.showWinEvent = function() {
var t = this;
if (this.adventureData.winnpc.length) {
var e = {
npcAy: this.adventureData.winnpc,
npcPox: this.adventureData.wincoordinate
};
i.MessageCenter.dispatch(r.EvName.ADD_RANDOM_NPC, e);
}
this.adventureData.hasOwnProperty("windialog1") && this.adventureData.windialog1 > 0 ? p.default.addDialogEvent(this.adventureData.windialog1, 0, function() {
i.MessageCenter.dispatch(r.EvName.DELETE_RANDOM_NPC);
t.reqGetBringAward(1, t.adventureId);
}) : this.reqGetBringAward(1, this.adventureId);
};
e.prototype.showFailEvent = function() {
var t = this;
if (this.adventureData.dialognpc.length) {
var e = {
npcAy: this.adventureData.dialognpc,
npcPox: this.adventureData.dialogcoordinate
};
i.MessageCenter.dispatch(r.EvName.ADD_RANDOM_NPC, e);
}
this.adventureData.losedialog1 > 0 ? p.default.addDialogEvent(this.adventureData.losedialog1, 0, function() {
i.MessageCenter.dispatch(r.EvName.DELETE_RANDOM_NPC);
t.reqGetBringAward(0, t.adventureId);
}) : this.reqGetBringAward(0, this.adventureId);
};
e.prototype.reqItemAdventure = function(t, e, o, i, r) {
var a = s.getAdventureTypeData(e), l = this.judgeAdventureContion(a, t);
this.itemType = r;
if (l.hasOwnProperty("type")) {
this.adventureId = l.ID;
this.callBackFunc = o;
void 0 === i && (i = "");
this.rewardsStr = i;
h.NetMgr.http.sendRequest(n.HttpConst.CHECKSPECIAL, {
type: l.ID
});
}
};
e.prototype.judgeAdventureContion = function(t, e) {
var o = {};
for (var i in t) {
var n = t[i];
if (parseInt(n.parameter) == e) {
o = n;
break;
}
}
return o;
};
e.prototype.notAdventureUseItems = function(t) {
if (this.itemType > 0 && t.hasOwnProperty("itemID") && parseInt(t.itemID) > 0) if (1 == this.itemType) {
var e = s.getItem(t.itemID, "item");
e.itemId = t.itemID;
g.InventoryModel.itemUsePopLayer(e);
} else 2 == this.itemType && a.InventoryDB.useUseMulItem(t.itemID);
};
return e;
}();
o.SpecialAdventureModel = new E();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/sceneModel/CalendarMgr": "CalendarMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../models/ColorVerModel": "ColorVerModel",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./DartModel": "DartModel",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./RumorModel": "RumorModel"
} ],