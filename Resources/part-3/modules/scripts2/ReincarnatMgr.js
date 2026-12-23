ReincarnatMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "06f44R352ZGN5PMR/v4CQA8", "ReincarnatMgr");
var i = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ReincarnatMgr = void 0;
var s = t("../../../scripts/core/events/MessageCenter"), n = t("../../../scripts/mgrs/StoryDialogMgr"), r = t("../../../scripts/models/vos/RoleBaseInfo"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/mgrs/BattleMgr"), p = t("../../../scripts/mgrs/GSceneMgr"), h = t("../../../scripts/models/UserModel"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/gui/uiComSCript/PlayCartoonUI"), g = t("../../../scripts/models/RebirthModel"), f = t("../../../scripts/gamescenes/helpers/NpcFactory"), m = t("../../../scripts/core/ui/mgrs/PopUpMgr"), v = t("../../../scripts/mgrs/LayerMgr"), y = t("../../../scripts/models/TaskSystemMgr"), I = t("../../../scripts/models/IntimacyModel"), b = t("../../../scripts/models/MarryModel"), C = cc._decorator, _ = C.ccclass, M = (C.property, 
function() {
function t() {
this.reBirthData = null;
this.curIndex = 1;
this.curRoleSex = 0;
this.winState = !1;
this.storyEndingID = 0;
}
t.prototype.enterRebirthDialog = function() {
this.reBirthData = this.judgeCondition(this.storyEndingID);
this.curIndex = 1;
this.curRoleSex = r.RoleBaseInfo.sexId;
this.enterStartDialog();
};
t.prototype.enterStartDialog = function() {
n.default.addDialogEvent(this.reBirthData["dialog" + this.curIndex][this.curRoleSex], 0, this.enterFirstFightDialog.bind(this));
};
t.prototype.enterFirstFightDialog = function() {
var t = {
npcAy: this.reBirthData["npc" + this.curIndex],
npcPox: this.reBirthData["coordinate" + this.curIndex]
};
s.MessageCenter.dispatch(a.EvName.ADD_NEW_NPC_EVENT, t);
n.default.addDialogEvent(this.reBirthData["battle" + this.curIndex][this.curRoleSex], 0, this.enterFirstFight.bind(this));
};
t.prototype.enterFirstFight = function() {
var t = this, e = c.getItem(this.reBirthData["npc" + this.curIndex][0], "npc"), o = {
npcSceneID: 1,
npcID: this.reBirthData["npc" + this.curIndex][0],
npcData: e,
showbubble: !1
};
l.BattleMgr.startNpcFight(o).then(function(e) {
t.onFightOver(e.win);
});
};
t.prototype.onFightOver = function(t) {
t ? n.default.addDialogEvent(this.reBirthData["win" + this.curIndex][this.curRoleSex], 0, this.enterWinCallBack.bind(this)) : n.default.addDialogEvent(this.reBirthData["lose" + this.curIndex][this.curRoleSex], 0, this.enterFailCallBack.bind(this));
};
t.prototype.enterWinCallBack = function() {
var t = this.reBirthData["transfercoordinate" + this.curIndex], e = this;
if (t.length) if (t[0] == p.GSceneMgr.getCurSceneID()) {
h.UserModel.player.setPosition(t[1], t[2]);
this.curIndex++;
this.enterStartDialog();
} else {
var o = p.GSceneMgr.go2Scene(t[0], cc.v3(t[1], t[2]));
o && o.then(function() {
e.curIndex++;
e.enterStartDialog();
});
} else this.finishNpcDialog();
};
t.prototype.finishNpcDialog = function() {
var t = {
npcAy: this.reBirthData.endnpc,
npcPox: this.reBirthData.endcoordinate
};
s.MessageCenter.dispatch(a.EvName.ADD_NEW_NPC_EVENT, t);
n.default.addDialogEvent(this.reBirthData.enddialog[this.curRoleSex], 0, this.enterEndWinDialog.bind(this));
};
t.prototype.enterEndWinDialog = function() {
for (var t = {}, e = this.reBirthData.winnpc, o = this.reBirthData.wincoordinate.split("|"), i = this, r = 0; r < o.length; r++) {
var c = o[r].split(",");
t[e[r]] = cc.v3(c[0], c[1]);
}
var l = this.reBirthData.picture, h = this.getEndingStoryDialog(), y = this.reBirthData.losedialog[this.curRoleSex];
this.winState = !1;
if (h.length > 0) {
l = h;
d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
o.addComponent(u.PlayCartoonUI).setData(l, function() {
i.judgeEnterRoleRebirth();
});
});
} else d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(e, o) {
var r = cc.instantiate(o);
m.PopUpMgr.addPopUp(r, v.LayerMgr.popUpLayer);
r.addComponent(u.PlayCartoonUI).setData(l, function() {
var e = p.GSceneMgr.go2Scene(i.reBirthData.winmap);
e && e.then(function() {
s.MessageCenter.dispatch(a.EvName.HIDE_ROLE_EVENT, !1);
for (var e in t) {
var o = p.GSceneMgr.scene, i = f.NpcFactory.createSceneObj({
id: e
});
if (i) {
i.setPosition(t[e]);
o.add2Scene(i);
o._currentSceneNpc[parseInt(e)] = i;
}
}
n.default.addDialogEvent(y, 0, function() {
g.RebirthModel.reqEndCycle();
});
});
});
});
};
t.prototype.openStoryChoose = function(t) {
d.default.prefabs.load("suicideUI/ChooseStoryUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("ChooseStoryUI");
m.PopUpMgr.addPopUp(i);
s.setData(t);
});
};
t.prototype.enterFailCallBack = function() {
for (var t = {}, e = this.reBirthData.losenpc, o = this.reBirthData.losecoordinate.split("|"), i = 0; i < o.length; i++) {
var r = o[i].split(",");
t[e[i]] = cc.v3(r[0], r[1]);
}
var c = this.reBirthData.picture, l = this.getEndingStoryDialog(), h = this.reBirthData.losedialog[this.curRoleSex], y = this;
this.winState = !1;
for (var I = this.getRebirthIDData(), b = !1, C = 0; C < I.length; C++) 1 == I[C].state && (b = !0);
if (l.length > 0) {
c = l;
d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
o.addComponent(u.PlayCartoonUI).setData(c, function() {
y.judgeEnterRoleRebirth();
});
});
} else b && g.RebirthModel.newBirthStoryState ? d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
o.addComponent(u.PlayCartoonUI).setData(y.reBirthData.picture, function() {
y.enterSelectBirthPlace(0);
});
}) : d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
i.addComponent(u.PlayCartoonUI).setData(y.reBirthData.picture, function() {
var e = p.GSceneMgr.go2Scene(y.reBirthData.losemap);
e && e.then(function() {
s.MessageCenter.dispatch(a.EvName.HIDE_ROLE_EVENT, !1);
for (var e in t) {
var o = p.GSceneMgr.scene, i = f.NpcFactory.createSceneObj({
id: e
});
if (i) {
i.setPosition(t[e]);
o.add2Scene(i);
o._currentSceneNpc[parseInt(e)] = i;
}
}
n.default.addDialogEvent(h, 0, function() {
g.RebirthModel.reqEndCycle();
});
});
});
});
};
t.prototype.judgeCondition = function(t) {
var e = {}, o = c.getTable("circle_story"), i = c.getTable("StoryEnding");
if (t > 0) return i[t];
for (var s in o) if (y.default.judgeTaskCondition(o[s].condition)) {
e = o[s];
break;
}
return e;
};
t.prototype.checkStoryEnding = function() {
var t = c.getTable("StoryEnding"), e = r.RoleBaseInfo.finishTaskObj, o = 1;
for (var i in t) {
for (var s = t[i], n = s.taskid, a = !1, l = 0; l < n.length; l++) if (e.hasOwnProperty(s.taskid)) {
o = s.id;
a = !0;
break;
}
if (a) break;
}
this.storyEndingID = o;
if (o > 0) this.openInheritSkillUI(); else {
var p = this;
d.default.prefabs.load("suicideUI/MissionIncomplete", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("NewStoryEndingUI").setData(p.getRebirthIDData());
m.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
});
}
};
t.prototype.getRebirthIDData = function() {
var t = c.getTable("Origin"), e = [];
for (var o in t) {
var i = t[o], s = {
state: 0,
dataInfo: i
};
if (i.id > 1) {
this.judgeIsOrID(i.requirements, i.sex) && this.judgeSub(i.vice_requirements, i.sex) && this.judgeNeedTasks(i.task_require) && (s.state = 1);
e.push(s);
}
}
e.sort(function(t, e) {
return Math.floor(e.state - t.state);
});
return e;
};
t.prototype.judgeIsOrID = function(t, e) {
for (var o = t.split("|"), i = o.length, s = 0, n = b.MarryModel.childData.sex, r = 0; r < o.length; r++) this.checkContidionState(o[r]) && s++;
return s == i && (e > 2 || n == e);
};
t.prototype.judgeSub = function(t, e) {
for (var o = t.split("|"), i = Number(o[0]), s = b.MarryModel.childData.sex, n = 1; n < o.length; n++) this.checkContidionState(o[n]) && i--;
return i <= 0 && (e > 2 || s == e);
};
t.prototype.judgeNeedTasks = function(t) {
for (var e = r.RoleBaseInfo.finishTaskObj, o = 0; o < t.length; o++) if (e.hasOwnProperty(t[o])) return !0;
return !1;
};
t.prototype.checkContidionState = function(t) {
var e = !1, o = t.split(","), i = h.UserModel.entity;
switch (parseInt(o[0])) {
case 1:
i.evilness >= parseInt(o[1]) && (e = !0);
break;

case 2:
i.evilness < parseInt(o[1]) && (e = !0);
break;

case 3:
r.RoleBaseInfo.coins >= parseInt(o[1]) && (e = !0);
break;

case 4:
r.RoleBaseInfo.coins < parseInt(o[1]) && (e = !0);
break;

case 5:
I.default.getIntimacy(Number(o[1])) >= parseInt(o[2]) && (e = !0);
break;

case 6:
I.default.getIntimacy(Number(o[1])) < parseInt(o[2]) && (e = !0);
break;

case 7:
r.RoleBaseInfo.getItemNum(Number(o[1])) > 0 && (e = !0);
break;

case 8:
r.RoleBaseInfo.finishTaskObj.hasOwnProperty(o[1]) && (e = !0);
break;

case 9:
break;

case 10:
b.MarryModel.getMarryNpcId() == parseInt(o[1]) && (e = !0);
}
return e;
};
t.prototype.secondCheckTaskID = function() {
var t = c.getTable("StoryEnding"), e = r.RoleBaseInfo.finishTaskObj, o = 0;
for (var i in t) {
for (var s = t[i], n = s.vice_taskid, a = !1, l = 0; l < n.length; l++) if (e.hasOwnProperty(n[l])) {
o = s.id;
a = !0;
break;
}
if (a) break;
}
return o;
};
t.prototype.getEndingStoryDialog = function() {
var t = [];
if (!g.RebirthModel.newBirthStoryState) return t;
if (this.storyEndingID > 0) t = c.getCfItem(this.storyEndingID, "StoryEnding").ending_ani; else {
var e = this.secondCheckTaskID();
e > 0 && (t = c.getCfItem(e, "StoryEnding").ending_ani);
}
return t;
};
t.prototype.openInheritSkillUI = function() {
d.default.prefabs.load("marrySystem/rollUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
});
};
t.prototype.judgeEnterRoleRebirth = function() {
this.storyEndingID > 0 ? this.showPlayerStoryUI(this.storyEndingID) : this.showPlayerStoryUI(this.getStoryEndData());
};
t.prototype.showPlayerStoryUI = function(t) {
0 == t && (t = this.getStoryEndData());
d.default.prefabs.load("suicideUI/CycleStoryUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("CycleStoryUI").setData(t);
m.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
});
};
t.prototype.getStoryEndData = function() {
return this.secondCheckTaskID();
};
t.prototype.enterSelectBirthPlace = function(t) {
d.default.prefabs.load("suicideUI/ChooseBirthPlace", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("StoryEndingSelectIDUI").setData(t);
m.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
});
};
t.prototype.enterDialogEndShow = function(t) {
var e = c.getCfItem(t, "Origin"), o = this;
d.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
m.PopUpMgr.addPopUp(n, v.LayerMgr.popUpLayer);
var r = e.start_ani, a = c.getItem(o.storyEndingID, "StoryEnding");
n.addComponent(u.PlayCartoonUI).setData(r, function() {
o.newWinEndingStoryDialog(a, t);
});
});
};
t.prototype.newWinEndingStoryDialog = function(t, e) {
var o = 0, i = {}, r = [], c = 0, l = [];
if (this.winState) {
o = t.winmap;
l = t.winnpc;
r = t.wincoordinate.split("|");
c = t.windialog[this.curRoleSex];
} else {
o = t.losemap;
l = t.losenpc;
r = t.losecoordinate.split("|");
c = t.losedialog[this.curRoleSex];
}
for (var h = 0; h < r.length; h++) {
var d = r[h].split(",");
i[l[h]] = cc.v3(d[0], d[1]);
}
var u = p.GSceneMgr.go2Scene(o);
u && u.then(function() {
s.MessageCenter.dispatch(a.EvName.HIDE_ROLE_EVENT, !1);
for (var t in i) {
var o = p.GSceneMgr.scene, r = f.NpcFactory.createSceneObj({
id: t
});
if (r) {
r.setPosition(i[t]);
o.add2Scene(r);
o._currentSceneNpc[parseInt(t)] = r;
}
}
n.default.addDialogEvent(c, 0, function() {
g.RebirthModel.reqEndCycle(e);
});
});
};
return i([ _ ], t);
}());
o.ReincarnatMgr = new M();
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/helpers/NpcFactory": void 0,
"../../../scripts/gui/uiComSCript/PlayCartoonUI": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/IntimacyModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RebirthModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],