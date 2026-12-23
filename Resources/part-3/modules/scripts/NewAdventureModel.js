NewAdventureModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "98441IDQvhBo7nuZlNNJ3a6", "NewAdventureModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NewAdventureModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("./SpecialAdventureModel"), l = t("./DartModel"), c = t("./UserModel"), p = t("../mgrs/GSceneMgr"), h = t("../utils/EvName"), u = t("../mgrs/StoryDialogMgr"), f = t("../mgrs/BundleMgr"), d = t("../core/ui/mgrs/PopUpMgr"), g = t("../mgrs/LayerMgr"), m = t("./WMapAdvModel"), y = t("./RumorModel"), v = t("../net/NetMgr"), _ = t("./NpcDeadModel"), S = t("../utils/MadUtilsTS"), M = t("../mgrs/BattleMgr"), I = function() {
function e() {
this.adventureType = 0;
this.mapId = 0;
this.poxX = 0;
this.poxY = 0;
this.eventID = 0;
this.npcID = 0;
this.npcData = {};
this.adventureMap = {};
this.isDeadMonster = !1;
this.fightNpc = 0;
this.fightNpcData = {};
this.adventureType = 0;
this.mapId = 0;
this.poxX = 0;
this.poxY = 0;
this.eventID = 0;
this.npcID = 0;
this.npcData = {};
this.adventureMap = {};
this.isDeadMonster = !1;
this.fightNpc = 0;
this.fightNpcData = {};
}
e.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.SCORTRESULT, function(e, o) {
1 == o.eRet && (1 == t.adventureType ? s.SpecialAdventureModel.reqSpecialAdventure(4, null) : 2 == t.adventureType && s.SpecialAdventureModel.reqSpecialAdventure(5, null));
}, this);
};
e.prototype.onEnterAdventure = function(t, e) {
var o = this;
this.isDeadMonster = !1;
this.eventID = e;
this.adventureType = t;
var n = i.getItem(e, "gsp_event");
this.adventureMap = n;
l.DartModel.masterMap = {};
n && n.picture.length > 0 ? u.default.CartoonPlayerPic(n.picture, function() {
o.changeToScene(n, t);
}) : this.changeToScene(n, t);
};
e.prototype.changeToScene = function(t, e) {
var o = this;
if (null != t) {
switch (e) {
case 1:
var r = l.DartModel.getDartCardPathPox();
this.poxX = r.x;
this.poxY = r.y;
break;

case 2:
this.poxX = c.UserModel.playerPos.x;
this.poxY = c.UserModel.playerPos.y;
}
for (var a = Math.floor(Math.random() * t.maps.length), s = t.maps[a], h = {
str: n.getText("2080"),
callBack: function() {
o.changeEnterMap(s);
}
}, f = p.GSceneMgr.getCurSceneID(), d = i.getItem(s, "map"), g = "", m = 0; m < d.inmap.length; m++) if (f == d.inmap[m]) {
g = n.getText(d.describe[m]);
break;
}
if (g.length > 0) {
h.str = g;
u.default.KillDialogUI(h);
} else this.changeEnterMap(s);
}
};
e.prototype.changeEnterMap = function(e) {
var o, i = this;
null === (o = p.GSceneMgr.go2Scene(e)) || void 0 === o || o.then(function() {
i.onShowPictureEvent();
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.isAdventure = !0;
});
};
e.prototype.onShowPictureEvent = function() {
this.adventureMap.picture1.length > 0 && u.default.CartoonPlayerPic(this.adventureMap.picture1, function() {});
};
e.prototype.onExitAdventure = function() {
var e, o = this;
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.isAdventure = !1;
});
1 == this.adventureType && 1 == l.DartModel.dartState && l.DartModel.setNextPoint();
null === (e = p.GSceneMgr.go2Scene(1e3, cc.v3(this.poxX, this.poxY))) || void 0 === e || e.then(function() {
o.endAdventureCallBack();
});
};
e.prototype.endAdventureCallBack = function() {
1 == this.adventureType && 1 == l.DartModel.dartState && l.DartModel.currentIdx < l.DartModel.getPathPosition().length && r.MessageCenter.dispatch(h.EvName.DART_MOVE_EVENT, !0);
this.clean();
};
e.prototype.startAdventure = function() {
for (var t = this, e = this.adventureMap, o = [], i = 0; i < e.replace.length; i++) o.push(e.replace[i]);
u.default.addDialogEvent(e.dialog, 0, null, function() {
t.selectOptionOne();
}, function() {
t.selectTwoFight();
}, null, o);
};
e.prototype.selectOptionOne = function() {
var t = this, e = {
npcSceneID: 1,
npcID: this.npcID,
npcData: this.npcData,
showbubble: !1
};
S.MadUtilsTS.resetRandomAttribute(e.npcData);
M.BattleMgr.startNpcFight(e).then(function(e) {
t.showBattleResultFunc(e.win);
});
};
e.prototype.selectTwoFight = function() {
var t = this;
if (this.adventureMap.fightnpc.length > 1) {
var e = {
npcSceneID: 1,
npcID: this.fightNpc,
npcData: this.fightNpcData,
showbubble: !1
};
S.MadUtilsTS.resetRandomAttribute(e.npcData);
M.BattleMgr.startNpcFight(e).then(function(e) {
t.showBattle2ResultFunc(e.win);
});
} else this.selectOptionTwo();
};
e.prototype.showBattle2ResultFunc = function(t) {
t ? this.fightOptionVitor() : this.fightOptionFail();
};
e.prototype.fightOptionVitor = function() {
for (var t = this, e = this.adventureMap, o = [], i = 0; i < e.replace3.length; i++) o.push(e.replace3[i]);
u.default.addDialogEvent(e.dialog2[0], 0, function() {
t.quickVitorFinish(e);
}, null, null, null, o);
};
e.prototype.fightOptionFail = function() {
for (var t = this, e = this.adventureMap, o = [], i = 0; i < e.replace4.length; i++) o.push(e.replace4[i]);
u.default.addDialogEvent(e.dialog2[1], 0, function() {
t.quickFailFinish(e);
}, null, null, null, o);
};
e.prototype.quickVitorFinish = function(t) {
var e = this;
if (t.expression2.length > 0 && parseInt(t.expression2[0]) > 0) {
var o = {
str: n.getText(t.expression2[0]),
callBack: function() {
e.getRewardData(4);
}
};
f.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
} else this.getRewardData(4);
};
e.prototype.quickFailFinish = function(t) {
var e = this;
if (t.expression2.length > 0 && parseInt(t.expression2[1]) > 0) {
var o = {
str: n.getText(t.expression2[1]),
callBack: function() {
e.getRewardData(5);
}
};
f.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
} else this.getRewardData(5);
};
e.prototype.getRewardData = function(t) {
this.isDeadMonster = !0;
r.MessageCenter.dispatch(h.EvName.NEW_ADVTURE_EVENT, !0);
m.WMapAdvModel.reqAdvReward(m.WMapAdvModel.advCurId, t);
};
e.prototype.selectOptionTwo = function() {
for (var t = this, e = this.adventureMap, o = [], i = 0; i < e.replace3.length; i++) o.push(e.replace3[i]);
u.default.addDialogEvent(e.dialog2[0], 0, function() {
t.quickFinish(e);
}, null, null, null, o);
};
e.prototype.quickFinish = function(t) {
var e = this;
if (t.expression2.length > 0 && parseInt(t.expression2[0]) > 0) {
var o = {
str: n.getText(t.expression2[0]),
callBack: function() {
e.isDeadMonster = !0;
r.MessageCenter.dispatch(h.EvName.OVER_DARTCARD_TASK, !0);
}
};
f.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
} else {
this.isDeadMonster = !0;
r.MessageCenter.dispatch(h.EvName.OVER_DARTCARD_TASK, !0);
}
};
e.prototype.reqAwards = function(t) {
1 == this.adventureType ? y.RumorModel.reqActiveGetReward(t) : 2 == this.adventureType && m.WMapAdvModel.reqAdvReward(m.WMapAdvModel.advCurId, 3);
};
e.prototype.reqSpecialEvent = function() {
v.NetMgr.http.sendRequest(a.HttpConst.SCORTRESULT, {
win: 1
});
};
e.prototype.showBattleResultFunc = function(t) {
var e = this, o = this.adventureMap, i = 0;
if (t) {
i = o.dialog1[0];
for (var n = [], r = 0; r < o.replace1.length; r++) n.push(o.replace1[r]);
u.default.addDialogEvent(i, 0, function() {
e.successDialogUI(e.adventureMap);
}, null, null, null, n);
} else if (2 == this.adventureType) {
i = o.dialog1[1];
for (var a = [], s = 0; s < o.replace2.length; s++) a.push(o.replace2[s]);
u.default.addDialogEvent(i, 0, function() {
e.failDialogUI(o);
}, null, null, null, a);
}
};
e.prototype.successDialogUI = function(t) {
var e = this;
if (t.expression1.length > 0) {
var o = {
str: n.getText(t.expression1[0]),
callBack: function() {
e.successFuncCallBack();
}
};
f.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
} else this.successFuncCallBack();
};
e.prototype.successFuncCallBack = function() {
var t = this;
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
t.isDeadMonster = !0;
2 == t.adventureType && m.WMapAdvModel.reqAdvReward(m.WMapAdvModel.advCurId, 1);
t.reqSpecialEvent();
l.DartModel.judgeOrKillMonster(!0);
});
};
e.prototype.failDialogUI = function(t) {
var e = this;
if (t.expression1.length > 1) {
var o = {
str: n.getText(t.expression1[1]),
callBack: function() {
e.failFuncCallBack();
}
};
f.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
} else this.failFuncCallBack();
};
e.prototype.failFuncCallBack = function() {
var t = this;
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
t.isDeadMonster = !0;
m.WMapAdvModel.reqAdvReward(m.WMapAdvModel.advCurId, 2);
l.DartModel.judgeOrKillMonster(!0);
});
};
e.prototype.getMonsterNpcId = function(t) {
return this.adventureMap.companynpc[t - 1];
};
e.prototype.getFightNpcId = function() {
return this.adventureMap.fightnpc[0];
};
e.prototype.setFightNpcData = function(t, e) {
this.npcID = t;
this.npcData = e;
if (this.adventureMap.fightnpc.length > 1) {
this.fightNpc = this.adventureMap.fightnpc[1];
var o = S.MadUtilsTS.createRandomNpcData(this.fightNpc);
this.fightNpcData = this.updateSkillData(o, this.fightNpc);
this.fightNpcData.isRmd = !0;
}
};
e.prototype.updateSkillData = function(t, e) {
t.skillID2Level = S.MadUtilsTS.getNpcSkLvDic(t);
var o = _.NpcDeadModel.getNpcDeadNum(e);
for (var n in t.skillID2Level) 3 != i.getItem(n, "skill").Type1 && (t.skillID2Level[n] = Math.min(t.skillID2Level[n] + 10 * o, 999));
var r = 10 * o;
t.jineng[1] += r;
t.jineng[1] > 999 && (t.jineng[1] = 999);
t.qinggong[1] += r;
t.qinggong[1] > 999 && (t.qinggong[1] = 999);
t.neigong[1] += r;
t.neigong[1] > 999 && (t.neigong[1] = 999);
t.fistSkill[1] += r;
t.fistSkill[1] > 999 && (t.fistSkill[1] = 999);
t.exp *= 1 + .1 * o;
t.exp = Math.floor(t.exp);
t.bili += o;
t.shenfa += o;
t.gengu += o;
t.wuxing += o;
return t;
};
e.prototype.clean = function() {
this.mapId = 0;
this.poxX = 0;
this.poxY = 0;
this.eventID = 0;
this.npcID = 0;
this.npcData = {};
this.adventureMap = {};
this.isDeadMonster = !1;
this.fightNpc = 0;
this.fightNpcData = {};
};
return e;
}();
o.NewAdventureModel = new I();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./DartModel": "DartModel",
"./NpcDeadModel": "NpcDeadModel",
"./RumorModel": "RumorModel",
"./SpecialAdventureModel": "SpecialAdventureModel",
"./UserModel": "UserModel",
"./WMapAdvModel": "WMapAdvModel"
} ],