BrushNpcModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "49f27SANxJLtbqDeOnJ7MBo", "BrushNpcModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BrushNpcModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/events/MessageCenter"), r = t("../utils/EvName"), a = t("../mgrs/GSceneMgr"), s = t("./PartnerModel"), l = t("./vos/RoleBaseInfo"), c = function() {
function t() {
this.mapBrushEvts = {};
this.mapBrushNpcData = {};
this.nowMapId = 0;
this.serverBrushData = {};
this.mapBrushNpcData = {};
this.mapBrushEvts = {};
this.serverBrushData = {};
}
t.prototype.init = function() {};
t.prototype.initTaskInfo = function(t) {
this.mapBrushNpcData = {};
this.mapBrushEvts = {};
this.serverBrushData = t;
var e = [];
for (var o in t) {
t[o][0] > 0 && e.push({
taskId: parseInt(o),
type: 0,
time: t[o][0]
});
t[o][1] > 0 && e.push({
taskId: parseInt(o),
type: 1,
time: t[o][1]
});
}
e.sort(function(t, e) {
return t.time - e.time;
});
for (var i = 0; i < e.length; ++i) 1 == e[i].type ? this.addCompletionEvent(e[i].taskId) : this.addReceiveEvent(e[i].taskId);
};
t.prototype.addReceiveEvent = function(t) {
var e = i.getTask(t), o = [];
if (e && e.hasOwnProperty("ReceiveEvent") && "0" != e.ReceiveEvent) {
for (var n = e.ReceiveEvent.split("|"), r = 0; r < n.length; ++r) {
var a = n[r].split(",");
this.mapBrushEvts[a[0]] || (this.mapBrushEvts[a[0]] = []);
this.mapBrushEvts[a[0]].push({
taskId: t,
evt: a
});
if (this.nowMapId == a[0] && parseInt(a[2]) > 0) if (1 == a[2]) o.push({
taskId: t,
evt: a,
count: 1
}); else if (2 == a[2]) o.push({
taskId: t,
evt: a,
count: 1
}); else if (3 == a[2]) {
a[3] = "" + s.PartnerModel.retrievePartnerId;
o.push({
taskId: t,
evt: a,
count: 1
});
} else 4 != a[2] && 5 != a[2] || o.push({
taskId: t,
evt: a,
count: 1
});
}
this.doEvent(o);
}
};
t.prototype.changeMap = function() {
if (this.nowMapId != a.GSceneMgr.getCurSceneID()) {
this.mapBrushNpcData = {};
this.nowMapId = a.GSceneMgr.getCurSceneID();
}
var t = {}, e = this.mapBrushEvts[this.nowMapId];
if (e) {
for (var o = 0; o < e.length; ++o) {
var i = e[o].evt, n = e[o].taskId;
if (this.nowMapId == i[0] && parseInt(i[2]) > 0) if (1 == i[2]) t[i[3]] ? t[i[3]].count++ : t[i[3]] = {
taskId: n,
evt: i,
count: 1
}; else if (2 == i[2]) {
if (t[i[3]]) {
t[i[3]].count--;
t[i[3]].count <= 0 && delete t[i[3]];
}
} else if (3 == i[2]) {
i[3] = "" + s.PartnerModel.retrievePartnerId;
t[i[3]] = {
taskId: n,
evt: i,
count: 1
};
} else 4 != i[2] && 5 != i[2] || (t["scene_" + i[3]] = {
taskId: n,
evt: i,
count: 1
});
}
this.doEvent(t);
}
};
t.prototype.getEvts = function(t) {
var e = {}, o = this.mapBrushEvts[t];
if (o) for (var i = 0; i < o.length; ++i) {
var n = o[i].evt, r = o[i].taskId;
if (t == n[0] && parseInt(n[2]) > 0) if (1 == n[2]) e[n[3]] ? e[n[3]].count++ : e[n[3]] = {
taskId: r,
evt: n,
count: 1
}; else if (2 == n[2]) {
if (e[n[3]]) {
e[n[3]].count--;
e[n[3]].count <= 0 && delete e[n[3]];
}
} else if (3 == n[2]) {
n[3] = "" + s.PartnerModel.retrievePartnerId;
e[n[3]] = {
taskId: r,
evt: n,
count: 1
};
} else 4 != n[2] && 5 != n[2] || (e["scene_" + n[3]] = {
taskId: r,
evt: n,
count: 1
});
}
return e;
};
t.prototype.doEvent = function(t) {
t != {} && n.MessageCenter.dispatch(r.EvName.MAP_BRUSH_NPC, t);
};
t.prototype.checkNpcId = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return !0;
}
return !1;
};
t.prototype.clearCompletionEvent = function(t) {
if (l.RoleBaseInfo.finishTaskObj.hasOwnProperty(parseInt(t))) {
delete l.RoleBaseInfo.finishTaskObj[parseInt(t)];
var e = i.getTask(t);
if (e) {
if (e.hasOwnProperty("CompletionEvent") && "0" != e.CompletionEvent) for (var o = e.CompletionEvent.split("|"), n = 0; n < o.length; n++) {
var r = o[n].split(",");
if (this.mapBrushEvts[r[0]]) for (var a = this.mapBrushEvts[r[0]], s = a.length - 1; s >= 0; s--) a[s].taskId == t && a.splice(s, 1);
}
this.clearReceiveTask(t);
}
}
};
t.prototype.clearReceiveTask = function(t) {
var e = i.getTask(t);
if (e.hasOwnProperty("ReceiveEvent") && "0" != e.ReceiveEvent) for (var o = e.ReceiveEvent.split("|"), n = 0; n < o.length; n++) {
var r = o[n].split(",");
if (this.mapBrushEvts[r[0]]) for (var a = this.mapBrushEvts[r[0]], s = a.length - 1; s >= 0; s--) a[s].taskId == t && a.splice(s, 1);
}
};
t.prototype.addCompletionEvent = function(t) {
var e = i.getTask(t), o = [];
if (e && e.hasOwnProperty("CompletionEvent") && "0" != e.CompletionEvent) {
for (var n = e.CompletionEvent.split("|"), r = 0; r < n.length; ++r) {
var a = n[r].split(",");
this.mapBrushEvts[a[0]] || (this.mapBrushEvts[a[0]] = []);
this.mapBrushEvts[a[0]].push({
taskId: t,
evt: a
});
if (parseInt(a[2]) > 0 && this.nowMapId == a[0] && parseInt(a[2]) > 0) if (1 == a[2]) o.push({
taskId: t,
evt: a,
count: 1
}); else if (2 == a[2]) o.push({
taskId: t,
evt: a,
count: 1
}); else if (3 == a[2]) {
a[3] = "" + s.PartnerModel.retrievePartnerId;
o.push({
taskId: t,
evt: a,
count: 1
});
} else 4 != a[2] && 5 != a[2] || o.push({
taskId: t,
evt: a,
count: 1
});
}
this.doEvent(o);
}
var l = i.getItem(t, "tasknew");
l && l.hasOwnProperty("clear_task") && l.clear_task.length > 0 && this.deleteTaskDatas(l.clear_task);
};
t.prototype.deleteTaskDatas = function(t) {
if (t.length > 0) {
for (var e = !1, o = 0; o < t.length; o++) if (this.serverBrushData.hasOwnProperty(parseInt(t[o]))) {
delete this.serverBrushData[parseInt(t[o])];
e = !0;
}
if (e) {
var i = this.getEvts(this.nowMapId);
if (!cc.js.isEmptyObject(i)) {
this.mapBrushNpcData = {};
n.MessageCenter.dispatch(r.EvName.DELETE_NODE_TASK_NPC);
this.doEvent(i);
}
}
}
};
t.prototype.addBrushNpc = function(t, e, o) {
this.mapBrushNpcData[t] && this.mapBrushNpcData[t].npcData.push({
sceneID: e,
npcId: o
});
};
t.prototype.getBrushNpcNum = function(t, e) {
var o = null;
for (var i in this.mapBrushNpcData) {
var n = this.mapBrushNpcData[i].npcData;
if (n) for (var r = 0; r < n.length; ++r) if (n[r].npcId == e) {
o = i;
break;
}
}
return this.mapBrushNpcData[o ? t : o] ? this.mapBrushNpcData[o ? t : o].npcData.length : 0;
};
t.prototype.getBrushNpcBrushID = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return o;
}
return null;
};
t.prototype.getBrushNpcSceneID = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return i[n].sceneID;
}
return -1;
};
t.prototype.removeBrushNpc = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) {
i.splice(n, 1);
return;
}
}
};
t.prototype.getMapBrushNpcPos = function(t) {
return this.mapBrushNpcData.hasOwnProperty(t) ? this.mapBrushNpcData[t].pos : null;
};
t.prototype.addMapBrushNpcPos = function(t, e, o) {
if (this.nowMapId != t) {
this.mapBrushNpcData = {};
this.nowMapId = t;
}
this.mapBrushNpcData[e] = {
pos: o,
npcData: []
};
};
return t;
}();
o.BrushNpcModel = new c();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../utils/EvName": "EvName",
"./PartnerModel": "PartnerModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],