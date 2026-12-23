EventTriggerFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "900f6GT2c1M8JtbxdNJf3Yn", "EventTriggerFactory");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EventTriggerFactory = void 0;
var r = t("./AdvTrigger"), a = t("./DartTrigger"), s = t("./InstDgEnPortal"), l = t("./PortalTrigger"), c = t("./TaskTrigger"), p = t("./TreasuryTrigger"), h = t("./PortalTriggerA"), u = t("./CopyTrigger"), f = t("./LimitTaskTrigger"), d = t("./BattleTriggerAOnce"), g = t("./BattleTriggerA"), m = t("./TransferPortalOnceTgr"), y = t("./TransferPortalTrgr"), v = t("./SquareTrigger"), _ = t("./MapChangeTrigger"), S = t("./ApproachNpcTrigger"), M = t("./DutyAlertTrigger"), I = t("./RogueBackTrigger");
o.EventTriggerFactory = {
createTrigger: function(t, e, o) {
var i = o.id, n = o.width, S = o.height, E = o.name, T = o.properties, b = null, C = T.subtype;
switch (C) {
case "portal":
b = new l.PortalTrigger(i, t, e, n, S, E, C);
var A = T.hasOwnProperty("item") ? T.item.split(",") : null;
b.itemNeeded = A ? A[0] : null;
b.alertID = A ? A[1] : null;
break;

case "portala":
(b = new h.PortalTriggerA(i, t, e, n, S, E, C)).mapID = parseInt(T.map);
b.task = parseInt(T.task);
T.hasOwnProperty("activetime") ? b.activeID = parseInt(T.activetime) : b.activeID = 0;
break;

case "portalb":
b = new s.InstDgEnPortal(i, t, e, n, S, E, C);
break;

case "square":
(b = new v.SquareTrigger(i, t, e, n, S, E, C)).school = T.menpai;
break;

case "event":
switch (parseInt(T.type)) {
case 1:
(b = new d.BattleTriggerAOnce(i, t, e, n, S, E, C)).plotID = parseInt(T.a);
b.npcID = parseInt(T.b);
b.chance = parseInt(T.c);
break;

case 2:
(b = new g.BattleTriggerA(i, t, e, n, S, E, C)).plotID = parseInt(T.a);
b.npcID = parseInt(T.b);
b.chance = parseInt(T.c);
break;

case 3:
(b = new m.TransferPortalOnceTgr(i, t, e, n, S, E, C)).mapID = parseInt(T.a);
b.desPos = {
x: parseInt(T.b),
y: parseInt(T.c)
};
b.storeID = void 0 === T.d ? 0 : parseInt(T.d);
break;

default:
(b = new y.TransferPortalTrgr(i, t, e, n, S, E, C)).mapID = parseInt(T.a);
b.desPos = {
x: parseInt(T.b),
y: parseInt(T.c)
};
b.storeID = void 0 === T.d ? 0 : parseInt(T.d);
}
break;

case "portalcopy":
(b = new u.CopyTrigger(i, t, e, n, S, E, C)).x = parseInt(T.x);
b.y = parseInt(T.y);
break;

case "task":
b = new c.TaskTrigger(i, t, e, n, S, E, C);
break;

case "portalAdventure":
b = new a.DartTrigger(i, t, e, n, S, E, C);
break;

case "treasury":
(b = new p.TreasuryTrigger(i, t, e, n, S, E, C)).taskId = T.hasOwnProperty("task") ? Number(T.task) : 0;
break;

case "adventure":
(b = new r.AdvTrigger(i, t, e, n, S, E, C)).probability = Number(T.probability);
break;

case "taskbuild":
b = new f.LimitTaskTrigger(i, t, e, n, S, E, C);
break;

case "portalbuild":
break;

case "mapChange":
A = T.hasOwnProperty("des") ? T.des.split(",") : null;
(b = new _.MapChangeTrigger(i, t, e, n, S, E, C)).x = Number(A[0]);
b.y = Number(A[1]);
break;

case "alertdialog":
b = new M.DutyAlertTrigger(i, t, e, n, S, E, C);
break;

case "rogueb":
b = new I.RogueBackTrigger(i, t, e, n, S, E, C);
}
return b;
},
createCustomTrigger: function(e, o, r) {
return i(this, void 0, void 0, function() {
var i, a, s, l, c, p;
return n(this, function(n) {
switch (n.label) {
case 0:
i = r.id;
a = r.width;
s = r.height;
l = r.name ? r.name : "";
c = null;
p = r.properties.subtype;
switch (r.properties.subtype) {
case "approachNpc":
return [ 3, 1 ];

case "insbox":
return [ 3, 2 ];
}
return [ 3, 4 ];

case 1:
r.properties.range;
c = new S.ApproachNpcTrigger(i, e, o, a, s, l, p);
return [ 3, 5 ];

case 2:
return [ 4, Promise.resolve().then(function() {
return t("../../../scripts3/gamescenes3/eventtriggers3/ExploreBoxTrigger");
}).then(function(t) {
c = new t.ExploreBoxTrigger(i, e, o, a, s, l, p);
}) ];

case 3:
n.sent();
return [ 3, 5 ];

case 4:
return [ 3, 5 ];

case 5:
return [ 2, c ];
}
});
});
},
getCustomETObj: function(t) {
void 0 === t && (t = "");
return {
id: 0,
width: 0,
height: 0,
name: "",
properties: {
subtype: t
}
};
}
};
cc._RF.pop();
}, {
"../../../scripts3/gamescenes3/eventtriggers3/ExploreBoxTrigger": void 0,
"./AdvTrigger": "AdvTrigger",
"./ApproachNpcTrigger": "ApproachNpcTrigger",
"./BattleTriggerA": "BattleTriggerA",
"./BattleTriggerAOnce": "BattleTriggerAOnce",
"./CopyTrigger": "CopyTrigger",
"./DartTrigger": "DartTrigger",
"./DutyAlertTrigger": "DutyAlertTrigger",
"./InstDgEnPortal": "InstDgEnPortal",
"./LimitTaskTrigger": "LimitTaskTrigger",
"./MapChangeTrigger": "MapChangeTrigger",
"./PortalTrigger": "PortalTrigger",
"./PortalTriggerA": "PortalTriggerA",
"./RogueBackTrigger": "RogueBackTrigger",
"./SquareTrigger": "SquareTrigger",
"./TaskTrigger": "TaskTrigger",
"./TransferPortalOnceTgr": "TransferPortalOnceTgr",
"./TransferPortalTrgr": "TransferPortalTrgr",
"./TreasuryTrigger": "TreasuryTrigger"
} ],