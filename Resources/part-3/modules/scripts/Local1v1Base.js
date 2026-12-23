Local1v1Base: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "71fe0LAaCJAILUP7PWsdlcy", "Local1v1Base");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), r = this && this.__awaiter || function(t, e, o, i) {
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
}, a = this && this.__generator || function(t, e) {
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
o.Local1v1Base = void 0;
var s = t("./B1v1Base"), l = t("../../utils/MadUtils"), c = t("../../gameconfigs/LangMgr"), p = t("../../battlesystem/NpcBattleEntity"), h = t("../../gameconfigs/CFMgr"), u = t("../../utils/BtActionType"), f = t("../../models/InventoryModel"), d = t("../../utils/EvName"), g = t("../../core/events/MessageCenter"), m = function(t) {
n(e, t);
function e(e) {
var o = t.call(this) || this;
o.npcID = 0;
o.actionArr = [];
o.itemSkills = null;
o.itemUseResolve = null;
o.pvpType = 0;
o.npcData = e;
g.MessageCenter.on(d.EvName.USE_NEW_ITEM_EVENT, function() {
if (o.itemUseResolve) {
o.itemUseResolve();
o.itemUseResolve = null;
}
}, o);
return o;
}
e.prototype.prepareForBattle = function(t) {
this.npcID = t.npcID;
var e = h.getItem(this.npcID, "npc");
e && 111 == e.Type && (t.getargetType = 1);
l.parsePlayerData(t);
this.itemSkills = t.itemSkill;
var o = l.createPlayerBattleEntity(t);
o.itemSkills = t.itemSkill;
o.name = c.getText("10562");
var i = null;
i = t.npcArr && t.npcArr.length > 0 ? this.generateNpcData(t.npcArr, t.npcID) : this.npcData;
var n = new p();
i.Camp = e.Camp;
l.initRivalEntity(n, i);
n.battleID = t.npcID != o.battleID ? t.npcID : t.npcID + 1;
this.initBattleSystem(o, n, Date.now());
};
e.prototype.getPanelScript = function() {
return "AIBtPanel";
};
e.prototype.getFightSceneID = function() {
var e = h.getItem(this.npcID, "npc");
return "" != e.FightScene ? e.FightScene : t.prototype.getFightSceneID.call(this);
};
e.prototype.listen4Action = function(t) {
return r(this, void 0, void 0, function() {
var e;
return a(this, function(o) {
switch (o.label) {
case 0:
if (!this.bs) return [ 2 ];
switch (t.t) {
case u.BtActionType.SKILL:
return [ 3, 1 ];

case u.BtActionType.ITEM:
return [ 3, 2 ];

case u.BtActionType.BREATHE:
return [ 3, 4 ];

case u.BtActionType.CONCEDE:
return [ 3, 5 ];

case u.BtActionType.AUTO:
return [ 3, 6 ];

case u.BtActionType.SWITCH:
return [ 3, 7 ];
}
return [ 3, 8 ];

case 1:
this.bs.castSkill(t.id, t.skillID, 0, t.useMp);
return [ 3, 9 ];

case 2:
e = h.getItem(t.itemID, "item");
return [ 4, this.reqUseItem(t.itemID, e.Effect) ];

case 3:
o.sent();
this.bs.usePotion(t.id, t.itemID);
return [ 3, 9 ];

case 4:
this.bs.breathe(t.id);
return [ 3, 9 ];

case 5:
this.bs.concede(t.id);
return [ 3, 9 ];

case 6:
this.bs.autoAction(t.id);
return [ 3, 9 ];

case 7:
this.bs.switchPlayer(t.id, t.newId);
return [ 3, 9 ];

case 8:
this.bs.escape(t.id);
return [ 3, 9 ];

case 9:
this.actionArr.push(t);
this.btPanel.emit(d.EvName.PLAY_BATTLE_ITEM);
return [ 2 ];
}
});
});
};
e.prototype.reqUseItem = function(t, e) {
var o = this;
return new Promise(function(i) {
o.itemUseResolve = i;
f.InventoryModel.useItemFunc(t, e, 1, !0);
});
};
return e;
}(s.B1v1Base);
o.Local1v1Base = m;
cc._RF.pop();
}, {
"../../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/InventoryModel": "InventoryModel",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"./B1v1Base": "B1v1Base"
} ],