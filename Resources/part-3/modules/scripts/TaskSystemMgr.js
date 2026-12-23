TaskSystemMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "973a91hcXhJY6N9qjjFPngK", "TaskSystemMgr");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/LangMgr"), a = t("../battlesystem/ItemUtils"), s = t("./UserModel"), l = t("./vos/RoleBaseInfo"), c = t("./MarryModel"), p = t("./SkillTable"), h = t("./IntimacyModel"), u = t("./RoleOtherInfo"), f = t("./InventoryModel"), d = t("./RumorModel"), g = t("./TowerModel"), m = t("../utils/EqUtils"), y = t("../core/events/MessageCenter"), v = t("../utils/EvName"), _ = t("../mgrs/LocalStorageMgr"), S = t("../utils/MadUtilsTS"), M = t("./MasterModel"), I = t("./NpcDeadModel"), E = t("../mgrs/GSceneMgr"), T = t("../mgrs/BundleMgr"), b = t("../core/ui/mgrs/PopUpMgr"), C = t("../mgrs/LayerMgr"), A = t("../gamescenes/sceneModel/CalendarMgr"), k = t("../mgrs/TimeMgr"), N = t("../mgrs/SoundMgr"), R = t("./TaskModel"), D = t("./PartnerModel"), P = t("./BrushNpcModel"), O = function() {
function t() {}
t.judgeTaskCondition = function(t) {
if ("0" == t) return !0;
for (var e = t.split("|"), o = e.length - 1, i = e[o], n = 0, r = 0; r < o; r++) this.checkAttribute(e[r]) && n++;
if (0 == i) {
if (n == o) return !0;
} else if (i <= n) return !0;
return !1;
};
t.judgeBranchId = function() {
return !0;
};
t.taskArributeAy = function() {
var t = [];
t.push(0);
t.push(s.UserModel.entity.strength.finalValue);
t.push(s.UserModel.entity.shenfa.finalValue);
t.push(s.UserModel.entity.gengu.finalValue);
t.push(s.UserModel.entity.perception.finalValue);
t.push(s.UserModel.entity.hp.remaining);
t.push(s.UserModel.entity.mp.remaining);
t.push(0);
t.push(0);
t.push(0);
t.push(0);
t.push(s.UserModel.entity.luckValue);
t.push(s.UserModel.entity.exp);
t.push(0);
t.push(s.UserModel.entity.age.finalValue);
t.push(l.RoleBaseInfo.sexState);
t.push(s.UserModel.entity.getTotalLook());
t.push(s.UserModel.entity.evilness);
t.push(s.UserModel.entity.school);
t.push(l.RoleBaseInfo.hungerRemaining);
t.push(l.RoleBaseInfo.thirstRemaining);
t.push(c.MarryModel.npcMarryState);
return t;
};
t.checkAttribute = function(t) {
var e = t.split(",");
return this.checkAttribute1(e);
};
t.checkAttribute1 = function(t) {
var e = !1;
switch (parseInt(t[0])) {
case 1:
var o = l.RoleBaseInfo.finishTaskObj, i = l.RoleBaseInfo.requireTaskObj;
(4 != t[2] || o.hasOwnProperty(t[1]) || i.hasOwnProperty(t[1])) && (4 == t[2] || !o.hasOwnProperty(t[1]) || 0 != t[2] && o[t[1]] != t[2]) || (e = !0);
break;

case 2:
case 3:
return this.AttributesValue(t);

case 4:
p.SkillTable.getSkillLevel(t[1]) >= t[2] && (e = !0);
break;

case 5:
l.RoleBaseInfo.getItemNum(t[1]) >= t[2] && (e = !0);
break;

case 6:
l.RoleBaseInfo.getItemNum(t[1]) < t[2] && (e = !0);
break;

case 7:
e = this.checkTimePeriod(t);
break;

case 8:
p.SkillTable.getSkillLevel(t[1]) < t[2] && (e = !0);
break;

case 9:
var r = s.UserModel.entity.getEquipment(parseInt(t[1]));
r && f.InventoryModel.equipmentDic.hasOwnProperty(r.id) && f.InventoryModel.equipmentDic[r.id].itemID == parseInt(t[2]) && (e = !0);
break;

case 10:
h.default.getIntimacy(t[1]) >= parseInt(t[2]) && (e = !0);
break;

case 11:
h.default.getIntimacy(t[1]) < parseInt(t[2]) && (e = !0);
break;

case 12:
var a = u.RoleOtherInfo.outSchoolAy;
(0 == t[1] && a.length || 0 != t[1] && a.indexOf(s.UserModel.entity.school) >= 0) && (e = !0);
break;

case 13:
u.RoleOtherInfo.reBirthTime >= parseInt(t[1]) && (e = !0);
break;

case 14:
u.RoleOtherInfo.reBirthTime < parseInt(t[1]) && (e = !0);
break;

case 15:
u.RoleOtherInfo.matherId > 0 && u.RoleOtherInfo.matherId == t[1] ? e = !0 : 0 == u.RoleOtherInfo.reBirthTime && (e = !0);
break;

case 16:
u.RoleOtherInfo.matherId > 0 && u.RoleOtherInfo.matherId != t[1] ? e = !0 : 0 == u.RoleOtherInfo.reBirthTime && (e = !0);
break;

case 17:
u.RoleOtherInfo.adventureEvent.hasOwnProperty(Math.floor(t[1])) && (e = !0);
break;

case 18:
g.TowerModel.randomEventId == t[1] && (e = !0);
break;

case 19:
var m = E.GSceneMgr.curSceneID, y = n.getItem(m, "map");
y && parseInt(y.area) == parseInt(t[1]) && A.CalendarMgr.weather == parseInt(t[2]) && (e = !0);
break;

case 20:
var v = A.CalendarMgr.curHour;
v >= parseInt(t[1]) && v <= parseInt(t[2]) && (e = !0);
break;

case 21:
var _ = t[1];
d.RumorModel.activeTypeID == parseInt(_) && d.RumorModel.randEventArray.indexOf(parseInt(t[2]) >= 0) && (e = !0);
break;

case 22:
break;

case 23:
var S = c.MarryModel.getWifeNpcId();
0 == t[2] && S == t[1] ? e = !0 : 1 == t[2] && S != t[1] && (e = !0);
break;

case 24:
0 == t[1] ? e = !0 : t[1] == u.RoleOtherInfo.birthID && (e = !0);
break;

case 25:
var I = D.PartnerModel.getPartnerState(t[1]);
I < 0 ? e = !1 : I == t[2] && (e = !0);
break;

case 29:
p.SkillTable.getSkillItem(t[1]) || (e = !0);
break;

case 30:
l.RoleBaseInfo.npcDeadMap && Object.keys(l.RoleBaseInfo.npcDeadMap).length >= t[1] && (e = !0);
break;

case 31:
l.RoleBaseInfo.defeatVillainNum && l.RoleBaseInfo.defeatVillainNum >= t[1] && (e = !0);
break;

case 32:
l.RoleBaseInfo.goodEvilCamp > 0 && l.RoleBaseInfo.goodEvilCamp == t[1] && (e = !0);
break;

case 33:
M.MasterModel.goodEvilUtil.getMyPrestigeLv() >= parseInt(t[2]) && (e = !0);
break;

case 34:
l.RoleBaseInfo.goodEvilCamp != t[1] && (e = !0);
break;

case 36:
for (var T = 1; T < t.length; T++) if (l.RoleBaseInfo.storyId == t[T]) {
e = !0;
break;
}
break;

case 37:
e = !0;
for (T = 1; T < t.length; T++) if (l.RoleBaseInfo.storyId == t[T]) {
e = !1;
break;
}
break;

case 38:
p.SkillTable.getMySkEvalLv() >= parseInt(t[1]) && (e = !0);
break;

case 39:
p.SkillTable.getMySkEvalLv() < parseInt(t[1]) && (e = !0);
}
return e;
};
t.AttributesValue = function(t) {
var e = this.taskArributeAy(), o = !1, i = u.RoleOtherInfo.outSchoolAy;
15 == t[1] || 18 == t[1] ? 2 == t[0] && e[t[1]] == t[2] ? o = !0 : 3 == t[0] && e[t[1]] != t[2] ? o = !0 : 2 == t[0] && 18 == t[1] && i.indexOf(parseInt(t[2])) >= 0 && (o = !0) : 21 == t[1] ? 2 == t[0] && e[t[1]] == t[2] ? o = !0 : 3 == t[0] && e[t[1]] != t[2] && (o = !0) : 2 == t[0] && e[t[1]] >= t[2] ? o = !0 : 3 == t[0] && e[t[1]] < t[2] && (o = !0);
return o;
};
t.checkTimePeriod = function(t) {
var e = t[1].split(":")[0], o = t[1].split(":")[1], i = t[2].split(":")[0], n = t[2].split(":")[1], r = new Date(), a = r.getHours(), s = r.getMinutes();
return a >= e && s >= o && a <= i && s <= n;
};
t.judgeTaskState = function(t) {
var e = {}, o = this.judgeReqTaskState(t);
if (o.npcState) return o;
var i = this.judgeGetTaskState(t);
if (i.npcState) return i;
var r = this.judgeNotFinishTask(t);
if (r.npcState) return r;
var a = n.getItem(t, "npc");
e.npcState = 0;
e.npcInfo = a;
return e;
};
t.judgeNotFinishTask = function(t) {
for (var e = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, o = l.RoleBaseInfo.requireTaskObj, i = n.getNpcTask(t), r = 0; r < i.length; r++) {
var a = n.getTask(i[r]);
if (o.hasOwnProperty(i[r])) {
e.npcState = 3;
e.reqTaskObj = i[r];
e.taskObj = a;
break;
}
}
return e;
};
t.judgeGetTaskState = function(t) {
var e = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
};
if (t > 0) for (var o = l.RoleBaseInfo.finishTaskObj, i = l.RoleBaseInfo.requireTaskObj, r = n.getNpcTask(t), a = 0; a < r.length; a++) {
var s = n.getTask(r[a]);
if (!i.hasOwnProperty(r[a]) && !o.hasOwnProperty(r[a]) && this.judgeTaskCondition(s["Pre-Require"]) && this.judgeBranchId(s.branchid) && this.checkTaskTime(r[a])) {
e.npcState = 2;
e.taskObj = s;
break;
}
}
return e;
};
t.checkTaskTime = function(t) {
var e = !0, o = n.getItem(t, "tasktime");
if (o) {
var i = k.TimeMgr.getSTimestamp(), r = parseInt(o.begintime), a = parseInt(o.endtime);
(i < r || i >= a) && (e = !1);
}
return e;
};
t.judgeNoNpcTask = function(t) {
var e = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, o = l.RoleBaseInfo.finishTaskObj, i = l.RoleBaseInfo.requireTaskObj, r = n.getTask(t);
if (!i.hasOwnProperty(t) && !o.hasOwnProperty(t) && this.judgeTaskCondition(r["Pre-Require"]) && this.judgeBranchId(r.branchid)) {
e.npcState = 2;
e.taskObj = r;
} else o.hasOwnProperty(t) && (e.npcState = 0);
return e;
};
t.judgeReqTaskState = function(t) {
var e = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, o = l.RoleBaseInfo.requireTaskObj;
for (var i in o) {
var r = n.getTask(o[i].taskId);
if (5 == r.Type && o[i].circleTaskObj.visitNpc == t) {
e.npcState = 1;
e.reqTaskObj = o[i];
e.taskObj = r;
break;
}
if (r.FinishNpc == t && this.judgeTaskFinishRequire(r, o[i]) && 5 != r.Type) {
e.npcState = 1;
e.reqTaskObj = o[i];
e.taskObj = r;
break;
}
}
return e;
};
t.judgeCurTaskIsFinish = function(t, e) {
var o = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, i = l.RoleBaseInfo.requireTaskObj, r = n.getTask(i[t].taskId);
if (5 == r.Type && i[t].circleTaskObj.visitNpc == e) {
o.npcState = 1;
o.reqTaskObj = i[t];
o.taskObj = r;
}
if (r.FinishNpc == e && this.judgeTaskFinishRequire(r, i[t]) && 5 != r.Type) {
o.npcState = 1;
o.reqTaskObj = i[t];
o.taskObj = r;
}
return o;
};
t.judgeTaskFinishRequire = function(t, e) {
var o = !1, i = t.Require;
switch (parseInt(t.Type)) {
case 1:
case 9:
case 10:
case 11:
case 5:
("0" == i || this.judgeTaskCondition(i)) && (o = !0);
break;

case 2:
case 12:
case 13:
("0" == i || this.judgeTaskCondition(i)) && (o = this.judgeItemRequire(t.SpRequire));
break;

case 8:
("0" == i || this.judgeTaskCondition(i)) && m.EqUtils.judgeCollectItem(e.circleTaskObj.collectItem) && (o = !0);
break;

case 3:
("0" == i || this.judgeTaskCondition(i)) && (o = this.judgeFightRequire(t.SpRequire));
break;

case 6:
("0" == i || this.judgeTaskCondition(i)) && (o = this.judgeFightRequire(e.circleTaskObj.evilObj.npcId));
break;

case 7:
("0" == i || this.judgeTaskCondition(i)) && (o = this.judgeFightRequire(e.circleTaskObj.visitNpc));
}
return o;
};
t.judgeItemRequire = function(t) {
var e = !0, o = t.split("|");
if (1 == o.length) {
var i = t.split(",");
1 == n.getItem(i[0], "item").Type ? 0 == m.EqUtils.getEquipOrUid(i[0]) && (e = !1) : l.RoleBaseInfo.getItemNum(i[0]) < i[1] && (e = !1);
} else for (var r = 0; r < o.length; r++) {
var a = o[r].split(",");
if (l.RoleBaseInfo.getItemNum(a[0]) < a[1]) {
e = !1;
break;
}
}
return e;
};
t.judgeFightRequire = function(t) {
var e = !1;
l.RoleBaseInfo.fightTaskObj.hasOwnProperty(t) && (e = !0);
return e;
};
t.operationalTasks = function(t, e, o) {
void 0 === o && (o = 0);
switch (t) {
case 0:
var i = {
taskId: e.taskObj.TaskID,
taskState: 0,
taskObj: e.taskObj,
circleTaskObj: e.hasOwnProperty("circleTaskObj") ? e.circleTaskObj : {}
};
l.RoleBaseInfo.requireTaskObj[i.taskId] = i;
(r = l.RoleBaseInfo.taskOrder.indexOf(e.taskObj.TaskID)) >= 0 && l.RoleBaseInfo.taskOrder.splice(r, 1);
l.RoleBaseInfo.taskOrder.unshift(e.taskObj.TaskID);
R.TaskModel.clearOrder();
parseInt(e.taskObj.ReceiveNpc) > 0 && y.MessageCenter.dispatch(v.EvName.FINISH_TASK_NPC_STATE, e.taskObj.ReceiveNpc);
this.blankTaskArray && this.checkMapTask(this.blankTaskArray, i.taskId);
P.BrushNpcModel.addReceiveEvent(e.taskObj.TaskID);
R.TaskModel.checkTrack(e.taskObj.TaskID);
break;

case 1:
break;

case 2:
this.updateTaskData(e, o);
var r;
(r = l.RoleBaseInfo.taskOrder.indexOf(e.taskObj.TaskID)) >= 0 && l.RoleBaseInfo.taskOrder.splice(r, 1);
l.RoleBaseInfo.taskOrder.unshift(e.taskObj.TaskID);
R.TaskModel.completeTask(e.taskObj.TaskID);
P.BrushNpcModel.addCompletionEvent(e.taskObj.TaskID);
if (100340 == e.taskObj.TaskID) {
this.specialEnterStory();
return;
}
if (101110 == e.taskObj.TaskID) {
E.GSceneMgr.go2Scene(1001);
return;
}
if (210200 == e.taskObj.TaskID) {
this.SpecialPicActionOne();
return;
}
if (this.checkTaskIsClear(e.taskObj.TaskID)) {
this.blankTaskArray = "";
return;
}
if (e.hasOwnProperty("taskObj") && e.taskObj.hasOwnProperty("textdescribe") && e.taskObj.textdescribe > 0) cc.log("-----------跳出-------"); else if (this.blankTaskArray.length) this.checkMapTask(this.blankTaskArray, 0); else {
if (n.eliteBossTaskArray.indexOf(Math.floor(e.taskObj.TaskID)) >= 0) return;
this.nextTaskShow(e.taskObj);
}
y.MessageCenter.dispatch(v.EvName.CHANGE_MASK_LIGHT);
}
};
t.nextCheckMapTask = function(t) {
this.checkTaskIsClear(t.taskObj.TaskID) || (this.blankTaskArray.length ? this.checkMapTask(this.blankTaskArray, 0) : this.nextTaskShow(t.taskObj));
};
t.clearBlankArray = function() {
this.blankTaskArray = "";
};
t.clearTaskListFunc = function(t) {
var e = n.getItem(t, "tasknew");
if (e && e.hasOwnProperty("clear_task") && e.clear_task.length > 0) for (var o = e.clear_task, i = 0; i < o.length; i++) if (l.RoleBaseInfo.finishTaskObj.hasOwnProperty(parseInt(o[i]))) {
P.BrushNpcModel.clearCompletionEvent(o[i]);
delete l.RoleBaseInfo.finishTaskObj[parseInt(o[i])];
} else if (l.RoleBaseInfo.requireTaskObj.hasOwnProperty(parseInt(o[i]))) {
P.BrushNpcModel.clearReceiveTask(o[i]);
delete l.RoleBaseInfo.requireTaskObj[parseInt(o[i])];
var r = l.RoleBaseInfo.taskOrder.indexOf(parseInt(o[i]));
r >= 0 && l.RoleBaseInfo.taskOrder.splice(r, 1);
}
};
t.checkTaskIsClear = function(t) {
var e = n.getItem(t, "tasknew");
return !!(e && e.hasOwnProperty("clear_task") && e.clear_task.length > 0 && e.clear_task.length > 0);
};
t.updateTaskData = function(t, e) {
var o = t.taskObj.TaskID, i = t.taskObj.Type;
if (0 == t.taskObj.Repeat) {
l.RoleBaseInfo.finishTaskObj[o] = e;
this.clearTaskListFunc(o);
var n = JSON.stringify(l.RoleBaseInfo.finishTaskObj);
_.LocalStorageMgr.setItem(l.RoleBaseInfo.roleID + "$#&A", n);
}
switch (i) {
case 2:
break;

case 3:
delete l.RoleBaseInfo.fightTaskObj[t.taskObj.SpRequire];
break;

case 5:
break;

case 6:
var r = l.RoleBaseInfo.requireTaskObj[o].circleTaskObj.evilObj;
y.MessageCenter.dispatch(v.EvName.TASK_REMOVE_NPC_EVENT, r.sceneId);
delete l.RoleBaseInfo.fightTaskObj[r.npcId];
break;

case 7:
delete l.RoleBaseInfo.fightTaskObj[t.reqTaskObj.circleTaskObj.visitNpc];
}
delete l.RoleBaseInfo.requireTaskObj[o];
y.MessageCenter.dispatch(v.EvName.CHANGE_NPC_MODEL_EVENT, o);
y.MessageCenter.dispatch(v.EvName.TASK_MOVE_NPC_EVENT, o);
this.setTaskLogFunc(o, 1);
};
t.nextTaskShow = function(t) {
var e = this.judgeTaskState(t.FinishNpc);
e.hasOwnProperty("taskObj") && e.taskObj.hasOwnProperty("Repeat") && 1 == e.taskObj.Repeat || e.hasOwnProperty("taskObj") && e.taskObj.hasOwnProperty("Chain") && e.taskObj.Chain == t.Chain && this.enterToNextTalk(e);
};
t.enterToNextTalk = function(t) {
1 == t.npcState ? this.finishTaskCheckUI(t) : 2 == t.npcState && this.reqTaskCheckUI(t);
};
t.setTaskLogFunc = function(t, e) {
if (1 == e) {
var o = n.getItem(t, "tasknew");
if (o.Record && 3 != o.TaskType) {
l.RoleBaseInfo.taskLog.push(e + "," + t);
var i = JSON.stringify(l.RoleBaseInfo.taskLog);
_.LocalStorageMgr.setItem(l.RoleBaseInfo.roleID + "$#&T", i);
}
} else {
l.RoleBaseInfo.taskLog.push(e + "," + t);
i = JSON.stringify(l.RoleBaseInfo.taskLog);
_.LocalStorageMgr.setItem(l.RoleBaseInfo.roleID + "$#&T", i);
}
};
t.newCircleKillEvil = function(t, e) {
void 0 === e && (e = 0);
var o = {
sceneId: 1001,
npcId: t,
npcName: "",
npcInfo: {}
}, i = Math.floor(99 * Math.random() + 129), n = Math.floor(9 * Math.random() + 229), a = S.MadUtilsTS.createRandomNpcData(t, !0), s = r.getText(i) + r.getText(n);
a.NpcName = s;
o.npcName = s;
for (var l = Math.floor(45 * Math.random() + 1001); e == l; ) l = Math.floor(45 * Math.random() + 1001);
o.sceneId = l;
o.npcInfo = a;
return o;
};
t.bubbleTaskUI = function(t, e) {
var o = t.convertToNodeSpaceAR(cc.v3(0, 0, 0)), i = o.x, n = o.y, r = t.convertToWorldSpaceAR(cc.v3(0, 0, 0)), a = C.LayerMgr.popUpLayer.convertToNodeSpaceAR(r);
a.x -= C.LayerMgr.camera.node.position.x;
a.y -= C.LayerMgr.camera.node.position.y;
i = a.x;
n = a.y;
T.default.prefabs.load("FightDialogueUI", cc.Prefab, function(t, o) {
var r = cc.instantiate(o);
b.PopUpMgr.addPopUp(r, C.LayerMgr.popUpLayer, 2, !0);
r.setSiblingIndex(10);
var a = r.addComponent("TaskBubbleUI");
a.setData(e);
var s, l, c = a.getHeight(), p = r.width, h = c + 110, u = cc.v3(i, n, 0), f = cc.view.getVisibleSize();
s = Math.abs(u.x) + p / 2 > f.width / 2 ? u.x > 0 ? u.x - (Math.abs(u.x) + p / 2 - f.width / 2) : u.x + (Math.abs(u.x) + p / 2 - f.width / 2) : u.x;
l = Math.abs(u.y) + h / 2 > f.height / 2 ? u.y > 0 ? u.y - (Math.abs(u.y) + h / 2 - f.height / 2) : u.y + (Math.abs(u.y) + h / 2 - f.height / 2) : u.y;
r.setPosition(cc.v3(s, l, 0));
});
};
t.judgeMasterTaskCondition = function(t) {
return !!(this.judgeMasterTaskState(t.Condition1) && this.judgeMasterTaskState(t.Condition2) && this.judgeMasterTaskState(t.Condition3) && this.judgeMasterTaskState(t.Condition4) && this.judgeMasterTaskState(t.Condition5));
};
t.judgeUseEquipCondition = function(t) {
var e = t.itemID, o = 0;
if (t.attrs && t.attrs.hasOwnProperty(7)) {
var i = t.attrs[7];
o = a.getFluctdBonusVByType(7, i, e, t.numAttr);
}
var r = n.getItem(e, "item");
return !!(this.judgePutEquipState(r.Condition1, o) && this.judgePutEquipState(r.Condition2, o) && this.judgePutEquipState(r.Condition3, o) && this.judgePutEquipState(r.Condition4, o) && this.judgePutEquipState(r.Condition5, o));
};
t.judgePutEquipState = function(t, e) {
var o = !1;
if (0 == t.length) return !0;
switch (t[0]) {
case 1:
l.RoleBaseInfo.finishTaskObj.hasOwnProperty(t[1]) && (o = !0);
break;

case 2:
case 3:
return this.AttributesValue(t);

case 4:
parseInt(p.SkillTable.getSkillLevel(t[1])) + e >= t[2] && (o = !0);
break;

case 5:
l.RoleBaseInfo.getItemNum(t[1]) >= t[2] && (o = !0);
break;

case 6:
l.RoleBaseInfo.getItemNum(t[1]) < t[2] && (o = !0);
break;

case 7:
o = this.checkTimePeriod(t);
break;

case 8:
p.SkillTable.getSkillLevel(t[1]) < t[2] && (o = !0);
break;

case 9:
var i = s.UserModel.entity.getEquipment(parseInt(t[1]));
i && i.id == parseInt(t[2]) && (o = !0);
break;

case 10:
h.default.getIntimacy(t[1]) >= parseInt(t[2]) && (o = !0);
break;

case 11:
h.default.getIntimacy(t[1]) < parseInt(t[2]) && (o = !0);
}
return o;
};
t.judgeMasterTaskState = function(t) {
var e = !1;
if (0 == t.length) return !0;
switch (t[0]) {
case 1:
l.RoleBaseInfo.finishTaskObj.hasOwnProperty(t[1]) && (e = !0);
break;

case 2:
case 3:
return this.AttributesValue(t);

case 4:
p.SkillTable.getSkillLevel(t[1]) >= t[2] && (e = !0);
break;

case 5:
l.RoleBaseInfo.getItemNum(t[1]) >= t[2] && (e = !0);
break;

case 6:
l.RoleBaseInfo.getItemNum(t[1]) < t[2] && (e = !0);
break;

case 7:
e = this.checkTimePeriod(t);
break;

case 8:
p.SkillTable.getSkillLevel(t[1]) < t[2] && (e = !0);
break;

case 9:
var o = s.UserModel.entity.getEquipment(parseInt(t[1]));
o && o.id == parseInt(t[2]) && (e = !0);
break;

case 10:
h.default.getIntimacy(t[1]) >= parseInt(t[2]) && (e = !0);
break;

case 11:
h.default.getIntimacy(t[1]) < parseInt(t[2]) && (e = !0);
break;

case 12:
var i = u.RoleOtherInfo.outSchoolAy;
(0 == t[1] && i.length || 0 != t[1] && i.indexOf(s.UserModel.entity.school) >= 0) && (e = !0);
break;

case 13:
u.RoleOtherInfo.reBirthTime >= parseInt(t[1]) && (e = !0);
break;

case 14:
u.RoleOtherInfo.reBirthTime < parseInt(t[1]) && (e = !0);
break;

case 15:
u.RoleOtherInfo.matherId > 0 && u.RoleOtherInfo.matherId == t[1] ? e = !0 : 0 == u.RoleOtherInfo.reBirthTime && (e = !0);
break;

case 16:
u.RoleOtherInfo.matherId > 0 && u.RoleOtherInfo.matherId != t[1] ? e = !0 : 0 == u.RoleOtherInfo.reBirthTime && (e = !0);
break;

case 17:
u.RoleOtherInfo.adventureEvent.hasOwnProperty(Math.floor(t[1])) && (e = !0);
break;

case 18:
g.TowerModel.randomEventId == t[1] && (e = !0);
break;

case 19:
var r = E.GSceneMgr.curSceneID, a = n.getItem(r, "map");
a && parseInt(a.area) == parseInt(t[1]) && A.CalendarMgr.weather == parseInt(t[2]) && (e = !0);
break;

case 20:
var f = A.CalendarMgr.curHour;
f >= parseInt(t[1]) && f <= parseInt(t[2]) && (e = !0);
break;

case 21:
var m = t[1];
d.RumorModel.activeTypeID == parseInt(m) && d.RumorModel.randEventArray.indexOf(parseInt(t[2]) >= 0) && (e = !0);
break;

case 22:
break;

case 23:
var y = c.MarryModel.getWifeNpcId();
0 == t[2] && y == t[1] ? e = !0 : 1 == t[2] && y != t[1] && (e = !0);
break;

case 24:
0 == t[1] ? e = !0 : t[1] == u.RoleOtherInfo.birthID && (e = !0);
break;

case 25:
var v = D.PartnerModel.getPartnerState(t[1]);
v < 0 ? e = !1 : v == t[2] && (e = !0);
break;

case 29:
p.SkillTable.getSkillItem(t[1]) || (e = !0);
break;

case 32:
l.RoleBaseInfo.goodEvilCamp > 0 && l.RoleBaseInfo.goodEvilCamp == t[1] && (e = !0);
break;

case 33:
M.MasterModel.goodEvilUtil.getMyPrestigeLv() >= parseInt(t[2]) && (e = !0);
break;

case 34:
l.RoleBaseInfo.goodEvilCamp != t[1] && (e = !0);
break;

case 35:
u.RoleOtherInfo.onDuty && (e = !0);
break;

case 38:
p.SkillTable.getMySkEvalLv() >= parseInt(t[1]) && (e = !0);
break;

case 39:
p.SkillTable.getMySkEvalLv() < parseInt(t[1]) && (e = !0);
}
return e;
};
t.ApprenticeMasterCheck = function(t, e) {
var o = "";
if (t.Condition1.length) {
var i = this.judgetAttruteValue(t.Condition1, t.Condition1[0]);
if ((2 != t.Condition1[0] && 3 != t.Condition1[0] || 1 != t.Condition1[1] && 2 != t.Condition1[1] && 3 != t.Condition1[1] && 4 != t.Condition1[1] && 5 != t.Condition1[1] && 6 != t.Condition1[1] && 11 != t.Condition1[1] && 12 != t.Condition1[1]) && 4 != t.Condition1[0] || !i.length) {
if (i.length) return i;
} else o = o + i + ",";
}
if (t.Condition2.length) {
i = this.judgetAttruteValue(t.Condition2, t.Condition2[0]);
if ((2 != t.Condition2[0] && 3 != t.Condition2[0] || 1 != t.Condition2[1] && 2 != t.Condition2[1] && 3 != t.Condition2[1] && 4 != t.Condition2[1] && 5 != t.Condition2[1] && 6 != t.Condition2[1] && 11 != t.Condition2[1] && 12 != t.Condition2[1]) && 4 != t.Condition2[0] || !i.length) {
if (i.length) return i;
} else o = o + i + ",";
}
if (t.Condition3.length) {
i = this.judgetAttruteValue(t.Condition3, t.Condition3[0]);
if ((2 != t.Condition3[0] && 3 != t.Condition3[0] || 1 != t.Condition3[1] && 2 != t.Condition3[1] && 3 != t.Condition3[1] && 4 != t.Condition3[1] && 5 != t.Condition3[1] && 6 != t.Condition3[1] && 11 != t.Condition3[1] && 12 != t.Condition3[1]) && 4 != t.Condition3[0] || !i.length) {
if (i.length) return i;
} else o = o + i + ",";
}
if (t.Condition4.length) {
i = this.judgetAttruteValue(t.Condition4, t.Condition4[0]);
if ((2 != t.Condition4[0] && 3 != t.Condition4[0] || 1 != t.Condition4[1] && 2 != t.Condition4[1] && 3 != t.Condition4[1] && 4 != t.Condition4[1] && 5 != t.Condition4[1] && 6 != t.Condition4[1] && 11 != t.Condition4[1] && 12 != t.Condition4[1]) && 4 != t.Condition4[0] || !i.length) {
if (i.length) return i;
} else o = o + i + ",";
}
if (t.Condition5.length) {
i = this.judgetAttruteValue(t.Condition5, t.Condition5[0]);
if ((2 != t.Condition5[0] && 3 != t.Condition5[0] || 1 != t.Condition5[1] && 2 != t.Condition5[1] && 3 != t.Condition5[1] && 4 != t.Condition5[1] && 5 != t.Condition5[1] && 6 != t.Condition5[1] && 11 != t.Condition5[1] && 12 != t.Condition5[1]) && 4 != t.Condition5[0] || !i.length) {
if (i.length) return i;
} else o = o + i + ",";
}
return o.length ? 1 == e ? r.getText("928").replace(/\[1\]/, o) : 0 == e ? r.getText("602").replace(/\[1\]/, o) : 2 == e ? r.getText("1010").replace(/\[1\]/, o) : void 0 : r.getText("477");
};
t.judgetAttruteValue = function(t, e) {
var o = "";
if (2 == t[0] || 3 == t[0]) {
var i = 0;
if (1 == t[1]) (2 == e && s.UserModel.entity.strength.finalValue < t[2] || 3 == e && s.UserModel.entity.strength.finalValue >= t[2]) && (i = 41); else if (2 == t[1]) (2 == e && s.UserModel.entity.shenfa.finalValue < t[2] || 3 == e && s.UserModel.entity.shenfa.finalValue >= t[2]) && (i = 42); else if (3 == t[1]) (2 == e && s.UserModel.entity.gengu.finalValue < t[2] || 3 == e && s.UserModel.entity.gengu.finalValue >= t[2]) && (i = 44); else if (4 == t[1]) (2 == e && s.UserModel.entity.perception.finalValue < t[2] || 3 == e && s.UserModel.entity.perception.finalValue >= t[2]) && (i = 43); else if (5 == t[1]) (2 == e && s.UserModel.entity.hp.remaining < t[2] || 3 == e && s.UserModel.entity.hp.remaining >= t[2]) && (i = 2); else if (6 == t[1]) (2 == e && s.UserModel.entity.mp.remaining < t[2] || 3 == e && s.UserModel.entity.mp.remaining >= t[2]) && (i = 3); else if (11 == t[1]) (2 == e && s.UserModel.entity.luckValue < t[2] || 3 == e && s.UserModel.entity.luckValue >= t[2]) && (i = 45); else if (12 == t[1]) (2 == e && s.UserModel.entity.exp < t[2] || 3 == e && s.UserModel.entity.exp >= t[2]) && (i = 33002); else if (14 == t[1]) {
if (2 == e && s.UserModel.entity.age.finalValue < t[2]) return r.getText("515").replace(/\[1\]/, t[2]);
if (3 == e && s.UserModel.entity.age.finalValue >= t[2]) return r.getText("521");
} else if (15 == t[1]) {
if (2 == e && l.RoleBaseInfo.sexState != t[2]) return r.getText("516").replace(/\[1\]/, r.getText(t[2] > 0 ? 441 : 440));
if (3 == e && l.RoleBaseInfo.sexState == t[2]) return r.getText("522").replace(/\[1\]/, r.getText(t[2] > 0 ? 441 : 440));
} else if (16 == t[1]) {
if (2 == e && s.UserModel.entity.getTotalLook() < t[2]) return r.getText("517");
if (3 == e && s.UserModel.entity.getTotalLook() > t[2]) return r.getText("523");
} else if (17 == t[1]) {
if (2 == e && s.UserModel.entity.evilness < t[2]) return r.getText("518");
if (3 == e && s.UserModel.entity.evilness >= t[2]) return r.getText("524");
} else if (18 == t[1]) {
if (2 == e && s.UserModel.entity.school != t[2]) return r.getText("519");
if (3 == e && s.UserModel.entity.school == t[2]) return 0 == t[2] ? r.getText("525") : r.getText(526).replace(/\[37\]/, r.getSchool(s.UserModel.entity.school));
}
if (i > 0 && 2 == e) return (o = r.getText("514").replace(/\[1\]/, r.getText(i))).replace(/\[2\]/, t[2]);
if (i > 0 && 3 == e) return r.getText("520").replace(/\[1\]/, r.getText(i));
} else if (4 == t[0]) {
if (p.SkillTable.getSkillLevel(t[1]) < t[2]) {
var a = n.getItem(t[1], "skill");
return (o = r.getText("411").replace(/\[1\]/, r.getText(a.Name))).replace(/\[2\]/, t[2]);
}
} else if (1 == t[0]) l.RoleBaseInfo.finishTaskObj.hasOwnProperty(t[1]) || (o = r.getText(t[2])); else if (12 == t[0]) {
var c = u.RoleOtherInfo.outSchoolAy;
0 == t[1] && c.length <= 0 ? o = r.getText(t[2]) : 0 != t[1] && -1 == c.indexOf(s.UserModel.entity.school) && (o = r.getText(t[2]));
}
return o;
};
t.UseCheatsJudge = function(t) {
for (var e = t.split("|"), o = e.length - 1, i = !1, n = 0; n < o; n++) {
var r = e[n].split(",");
if (3 == r.length && 2 == r[0] && 15 == r[1] && 2 == r[2]) {
i = !0;
break;
}
}
return i;
};
t.judgeChuseTaskCondition = function(t) {
if ("0" == t) return !0;
for (var e = t.split("|"), o = e.length - 1, i = 0, n = 0; n < o; n++) this.checkAttribute(e[n]) && i++;
return o - i == 2;
};
t.UseCheatsDes = function(t) {
for (var e = "", o = t.split("|"), i = o.length - 1, n = 0; n < i; n++) {
var a = o[n].split(","), s = this.judgetCheatsValue(a, a[0]);
s.length && (e = e.length > 0 ? e + "," + s : s);
}
var l = o[i], c = "";
parseInt(l) > 0 && (c = r.getText(4497).replace(/\[1\]/, l));
return r.getText(1156) + e.toString() + c.toString() + r.getText(1157);
};
t.judgetCheatsValue = function(t, e) {
var o = "";
if (2 == t[0] || 3 == t[0]) {
var i = 0;
if (1 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(41))).replace(/\[2\]/, t[2]); else if (2 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(42))).replace(/\[2\]/, t[2]); else if (3 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(44))).replace(/\[2\]/, t[2]); else if (4 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(43))).replace(/\[2\]/, t[2]); else if (5 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(2))).replace(/\[2\]/, t[2]); else if (6 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(3))).replace(/\[2\]/, t[2]); else if (11 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(45))).replace(/\[2\]/, t[2]); else if (12 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(36))).replace(/\[2\]/, t[2]); else if (14 == t[1]) o = (o = r.getText(2 == e ? 1150 : 1154).replace(/\[1\]/, r.getText(1146))).replace(/\[2\]/, t[2]); else if (15 == t[1]) {
2 == e ? i = 1147 : 3 == e && (i = 1151);
var a = t[2] > 0 ? 275 : 274;
2 == t[2] && (a = 276);
o = r.getText(i).replace(/\[1\]/, r.getText(a));
} else if (16 == t[1]) {
o = r.getText(2 == e ? "1148" : "1152").replace(/\[1\]/, r.getText(40));
var s = n.baseface, c = l.RoleBaseInfo.sexState > 0 ? s[t[2]].Women : s[t[2]].Man;
2 == l.RoleBaseInfo.sexState && (c = s[t[2]].eunuch);
o = o.replace(/\[2\]/, r.getText(c));
} else 17 == t[1] ? o = (o = r.getText(2 == e ? "1150" : "1154").replace(/\[1\]/, r.getText(40))).replace(/\[2\]/, t[2]) : 18 == t[1] && (2 == e ? o = r.getText("1149").replace(/\[1\]/, r.getSchool(parseInt(t[2]))) : 3 == e && (o = r.getText("1153").replace(/\[1\]/, r.getSchool(parseInt(t[2])))));
} else if (4 == t[0]) {
var p = n.getItem(t[1], "skill");
o = (o = r.getText("1155").replace(/\[1\]/, r.getText(p.Name))).replace(/\[2\]/, t[2]);
}
return o;
};
t.saveMasterTask = function(t) {
M.MasterModel.reqMasterMsg(t);
};
t.suicideNpcDialog = function(t) {
var e = [];
e.push(r.getText(t.Dialog[0]));
m.EqUtils.equipNum(1301) > 0 && e.push(r.getText("510"));
return e;
};
t.boxTaskNpcFunc = function(t) {
var e = {
taskFinishId: 0,
dialogueStr: ""
}, o = n.getItem(t.Drop, "drop");
if (l.RoleBaseInfo.getItemObj().hasOwnProperty(o.Item1.id)) {
e.dialogueStr = r.getText("448");
e.taskFinishId = -1;
} else {
var i = Math.floor(Math.random() * t.Dialog.length);
e.dialogueStr = r.getText(t.Dialog[i]);
e.taskFinishId = 6;
}
return e;
};
t.checkMapTask = function(t, e) {
var o = t.split(":"), i = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
};
this.blankTaskArray = t;
var r = l.RoleBaseInfo.requireTaskObj, a = !1;
if (e > 0) {
var s = n.getTask(e);
if ((s.FinishNpc == s.ReceiveNpc || 0 == s.FinishNpc) && r.hasOwnProperty(e) && this.judgeTaskFinishRequire(s, r[e])) {
i.npcState = 1;
i.reqTaskObj = r[e];
i.taskObj = s;
a = !0;
}
} else for (var c = 0; c < o.length; c++) {
var p = n.getTask(o[c]);
if (r.hasOwnProperty(o[c])) {
if (0 == p.FinishNpc && this.judgeTaskFinishRequire(p, r[o[c]])) {
i.npcState = 1;
i.reqTaskObj = r[o[c]];
i.taskObj = p;
a = !0;
break;
}
break;
}
}
if (!a) for (var h = l.RoleBaseInfo.finishTaskObj, u = 0; u < o.length; u++) {
var f = n.getTask(o[u]);
if (!r.hasOwnProperty(o[u]) && f && !h.hasOwnProperty(o[u]) && this.checkTaskTime(parseInt(o[u])) && this.judgeTaskCondition(f["Pre-Require"]) && this.judgeBranchId(f.branchid) && !I.NpcDeadModel.showNpcDeadUI(f.ReceiveNpc)) {
i.npcState = 2;
i.taskObj = f;
break;
}
}
var d = i;
if (1 == i.npcState) {
y.MessageCenter.dispatch(v.EvName.STOP_PLAYER, 0);
this.finishTaskCheckUI(d);
} else if (2 == i.npcState) {
y.MessageCenter.dispatch(v.EvName.STOP_PLAYER, 0);
this.reqTaskCheckUI(d);
} else this.blankTaskArray = "";
};
t.taskAutoFightResult = function(t, e, o) {
var i = l.RoleBaseInfo.autoFightTaskId, r = l.RoleBaseInfo.requireTaskObj;
if (i > 0 && r.hasOwnProperty(i)) {
var a = {}, s = n.getItem(i, "tasknew");
if (this.judgeTaskFinishRequire(s, r[i])) {
a.npcState = 1;
a.reqTaskObj = r[i];
a.taskObj = s;
this.enterToNextTalk(a);
}
l.RoleBaseInfo.autoFightTaskId = 0;
} else {
if (!t) return;
t.hasOwnProperty("showbubble") && (e = t.showbubble);
if (e) {
var c = n.getItem(t.npcID, "npc");
e = !!(c && c.hasOwnProperty("BehindBattle") && c.BehindBattle.length);
}
var p = {
win: o,
showbubble: e,
fightData: t
};
y.MessageCenter.dispatch(v.EvName.FIGHT_OVER_EVENT, p);
l.RoleBaseInfo.fightKillState = 0;
}
};
t.produceCircleObj = function(t, e) {
var o = n.getTask(t).Type, i = {};
if (5 == o || 7 == o) {
var a = n.getItem(e, "npc"), s = n.getItem(a.Map, "map");
i.visitNpc = e;
i.visitName = r.getText(a.NpcName);
i.visitMap = r.getText(s.Type);
} else if (6 == o) {
var l = this.newCircleKillEvil(e), c = n.getItem(l.sceneId, "map");
i.evilObj = l;
i.visitName = l.npcName;
i.visitMap = r.getText(c.Name);
} else if (8 == o) {
var p = n.getItem(e, "item");
i.collectName = r.getText(p.Name);
i.collectItem = p.ID;
}
return i;
};
t.judgeNpcTaskData = function(t) {
var e = [], o = this.getCanFinishTask(t), i = this.getCanFinishMap(o), n = this.getCanRequireTask(t), r = this.getNotFinishTask(t, i);
return e.concat(o).concat(n).concat(r);
};
t.getCanFinishTask = function(t) {
var e = [], o = l.RoleBaseInfo.requireTaskObj;
for (var i in o) {
var r = n.getTask(o[i].taskId), a = {};
if (5 == r.Type && o[i].circleTaskObj.visitNpc == t) {
a.npcState = 1;
a.reqTaskObj = o[i];
a.taskObj = r;
e.push(a);
}
if (r.FinishNpc == t && this.judgeTaskFinishRequire(r, o[i]) && 5 != r.Type) {
a.npcState = 1;
a.reqTaskObj = o[i];
a.taskObj = r;
e.push(a);
}
}
return e;
};
t.getCanRequireTask = function(t) {
var e = [];
if (t > 0) for (var o = l.RoleBaseInfo.finishTaskObj, i = l.RoleBaseInfo.requireTaskObj, r = n.getNpcTask(t), a = 0; a < r.length; a++) {
var s = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, c = n.getTask(r[a]);
if (!i.hasOwnProperty(r[a]) && !o.hasOwnProperty(r[a]) && this.judgeTaskCondition(c["Pre-Require"]) && this.judgeBranchId(c.branchid) && this.checkTaskTime(r[a])) {
s.npcState = 2;
s.taskObj = c;
e.push(s);
}
}
return e;
};
t.getCanFinishMap = function(t) {
for (var e = {}, o = 0; o < t.length; o++) e[t[o].taskObj.TaskID] = !0;
return e;
};
t.getNotFinishTask = function(t, e) {
for (var o = [], i = l.RoleBaseInfo.requireTaskObj, r = n.getNpcTask(t), a = 0; a < r.length; a++) {
var s = {}, c = n.getTask(r[a]);
if (i.hasOwnProperty(r[a]) && !e.hasOwnProperty(r[a])) {
s.npcState = 3;
s.reqTaskObj = r[a];
s.taskObj = c;
o.push(s);
}
}
return o;
};
t.reqTaskCheckUI = function(t) {
if (t.taskObj.receive_action.length > 0) {
var e = t.taskObj.receive_action;
if (1 == e[0]) {
this.reqTaskOrFinishTaskAction(e[1], t, 1);
return;
}
}
this.newTaskPlayShow(t, 0);
};
t.finishTaskCheckUI = function(t) {
if (t.taskObj.finish_action.length > 0) {
var e = t.taskObj.finish_action;
if (1 == e[0]) {
this.reqTaskOrFinishTaskAction(e[1], t, 0);
return;
}
}
this.newTaskPlayShow(t, 1);
};
t.showTaskDialogUI = function(t) {
y.MessageCenter.dispatch(v.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
T.default.loadFrom(T.default.prefabs, "taskUI/TaskFrameWork", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
b.PopUpMgr.addPopUp(o, C.LayerMgr.popUpLayer);
o.addComponent("TaskFrameWork").setDatas(t);
});
};
t.showCartoonUI = function(t, e) {
T.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
b.PopUpMgr.addPopUp(n, C.LayerMgr.popUpLayer);
n.addComponent("TaskCartoonUI").setShowDatas(t, e);
});
};
t.specialEnterStory = function() {
var t = l.RoleBaseInfo.sexId, e = new Promise(function(e) {
T.default.prefabs.load("taskUI/CellarActionUI_" + t.toString(), cc.Prefab, function(t, o) {
e(o);
});
}), o = new Promise(function(t) {
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME) {
var e = cc.assetManager.getBundle("common_s");
e || t(null);
e.load("CellarActionUI/male_1", cc.SpriteFrame, function(e, o) {
if (e) {
cc.log(e);
t(null);
} else {
o.addRef();
t(o);
}
});
} else t(null);
});
Promise.all([ e, o ]).then(function(t) {
var e = i(t, 2), o = e[0], n = e[1], r = cc.instantiate(o);
b.PopUpMgr.addPopUp(r, C.LayerMgr.popUpLayer);
var a = r.getComponent("CellarActionUI");
a.setCallBack(function() {
b.PopUpMgr.cleanup();
E.GSceneMgr.go2Scene(1092);
});
a.setChangeAsset(n);
});
};
t.SpecialPicActionOne = function() {
var t = l.RoleBaseInfo.sexId;
T.default.prefabs.load("taskUI/SpecialPicActionOne_" + t.toString(), cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
b.PopUpMgr.addPopUp(o, C.LayerMgr.popUpLayer);
o.getComponent("CellarActionUI").setCallBack(function() {
E.GSceneMgr.go2Scene(2038);
});
});
};
t.newTaskPlayShow = function(t, e) {
0 == e ? 0 == t.taskObj["Pre-Picture"].length || 2 == t.taskObj["Pre-Picture"][0] ? this.showTaskDialogUI(t) : 1 == t.taskObj["Pre-Picture"][0] && this.showCartoonUI(t, 0) : 1 == e && (0 == t.taskObj.Picture.length || 2 == t.taskObj.Picture[0] ? this.showTaskDialogUI(t) : 1 == t.taskObj.Picture[0] && this.showCartoonUI(t, 1));
};
t.reqTaskOrFinishTaskAction = function(t, e, o) {
this.taskInfo = e;
this.taskState = o;
this.taskAcitonData = n.getNewTaskActionData(t);
this.startTaskAcition();
};
t.startTaskAcition = function() {
if (0 == this.taskAcitonData.length) this.newTaskPlayShow(this.taskInfo, this.taskState); else {
this.taskChangeToScene(this.taskAcitonData[0], this.startTaskAcition.bind(this));
this.taskAcitonData.splice(0, 1);
}
};
t.taskChangeToScene = function(t, e) {
var o = [];
if ("0" != t.camera) {
t.camera.split("|").forEach(function(t) {
var e = t.split(",");
o.push(cc.v2(Number(e[0]), Number(e[1])));
});
E.GSceneMgr.scene.setCameraSequence(o, t.black, e, t.camera_spd);
} else if (t.end_type > 0) var i = setTimeout(function() {
clearTimeout(i);
e();
}, 1e3 * t.end_type);
if ("0" != t.music) {
var n = t.music.split(",");
N.SoundMgr.playBgMusic(n[0], n[1]);
}
if ("0" != t.sound) {
n = t.sound.split(",");
N.SoundMgr.playEffect(n[0]);
}
if ("0" != t.action) {
var r = E.GSceneMgr.scene.player, a = r.getComponent("Player");
a || (a = r.getComponent("MountPlayer"));
var s = t.action.split(",");
s[1] && "0" == s[1] ? a.playActionOnce(s[0]) : a.setActionState(s[0]);
}
if (t.hasOwnProperty("video") && "0" != t.video) {
var l = t.video.split(",");
if (l.length > 2 && parseInt(l[2]) > 0) var c = this, p = setTimeout(function() {
clearTimeout(p);
c.videoPlayerAction(l, e);
}, 1e3 * parseInt(l[2])); else this.videoPlayerAction(l, e);
}
};
t.videoPlayerAction = function(t, e) {
T.default.loadFrom(T.default.prefabs, "taskUI/TaskVideoPlayer", cc.Prefab).then(function(o) {
var i = cc.instantiate(o);
i.getComponent("TaskVideoPlayer").setData(t, e);
b.PopUpMgr.addPopUp(i, C.LayerMgr.popUpLayer);
});
};
t.afterFinishTaskAction = function(t, e, o, i) {
this.taskInfo = e;
this.taskState = i;
this.selectIdx = o;
this.taskAcitonData = n.getNewTaskActionData(t);
this.startAfterFinishDialTT();
};
t.startAfterFinishDialTT = function() {
if (0 == this.taskAcitonData.length) 0 == this.taskState ? R.TaskModel.reqGetTask(this.taskInfo, 0, this.selectIdx) : R.TaskModel.reqFinishTaskMsg(this.taskInfo, this.selectIdx); else {
this.taskChangeToScene(this.taskAcitonData[0], this.startAfterFinishDialTT.bind(this));
this.taskAcitonData.splice(0, 1);
}
};
t.blankTaskArray = "";
t.taskAcitonData = [];
t.taskInfo = {};
t.taskState = 0;
t.selectIdx = 0;
return t;
}();
o.default = O;
cc._RF.pop();
}, {
"../battlesystem/ItemUtils": "ItemUtils",
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/sceneModel/CalendarMgr": "CalendarMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/SoundMgr": "SoundMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../utils/EqUtils": "EqUtils",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./BrushNpcModel": "BrushNpcModel",
"./IntimacyModel": "IntimacyModel",
"./InventoryModel": "InventoryModel",
"./MarryModel": "MarryModel",
"./MasterModel": "MasterModel",
"./NpcDeadModel": "NpcDeadModel",
"./PartnerModel": "PartnerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./RumorModel": "RumorModel",
"./SkillTable": "SkillTable",
"./TaskModel": "TaskModel",
"./TowerModel": "TowerModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],