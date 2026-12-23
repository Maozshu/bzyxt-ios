DungeonScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "21261CLFrFBpYuuRkAg1KK6", "DungeonScene");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DungeonScene = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/events/MessageCenter"), l = t("../../models/BattleModel"), c = t("../../models/InstDungeonModel"), p = t("../../utils/EvName"), h = t("../helpers/ObjParseHelper"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.player = null;
e._grid = null;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.player = this.scene.player;
this._grid = this.scene._grid;
}
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(p.EvName.FIGHT_OVER_CHILD_EVENT, this.onFightOverCallBack, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(p.EvName.FIGHT_OVER_CHILD_EVENT, this.onFightOverCallBack, this);
};
e.prototype.onFightOverCallBack = function(t, e) {
if (e.win.win) {
var o = l.BattleModel.fightObj.npcSceneID, i = this.scene._sceneObjDic.get(o), n = null;
i && (n = i.getComponent("Npc"));
if (n && !n.dead) {
n.setDead();
c.InstDungeonModel.killedNpc.hasOwnProperty(n.getNpcID()) || (c.InstDungeonModel.killedNpc[n.getNpcID()] = 0);
c.InstDungeonModel.killedNpcTmp.hasOwnProperty(n.getNpcID()) || (c.InstDungeonModel.killedNpcTmp[n.getNpcID()] = 0);
++c.InstDungeonModel.killedNpc[n.getNpcID()];
++c.InstDungeonModel.killedNpcTmp[n.getNpcID()];
if (n.isBoss) {
this.scene.portal && (this.scene.portal.enabled = !0);
var r = a.getItem(c.InstDungeonModel.dungeonID, "fuben").Unlock[c.InstDungeonModel.level + 1];
n.getNpcID() == r && (c.InstDungeonModel.perfect = !0);
c.InstDungeonModel.completeMap[this.scene.id] = !0;
} else {
this.scene.numNormalNpc--;
this.scene.numNormalNpc <= 0 && h.ObjParseHelper.createBoss(this.scene);
}
}
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return r([ u ], e);
}(cc.Component);
o.DungeonScene = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/BattleModel": "BattleModel",
"../../models/InstDungeonModel": "InstDungeonModel",
"../../utils/EvName": "EvName",
"../helpers/ObjParseHelper": "ObjParseHelper"
} ],