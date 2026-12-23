WedHouseScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "302d2qPa7VC9ZR2bCtzBku5", "WedHouseScene");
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
o.WedHouseScene = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/events/MessageCenter"), l = t("../../utils/EvName"), c = t("../maputils/MapUtils"), p = t("../../models/HouseAdventModel"), h = t("../../utils/MadUtilsTS"), u = t("../helpers/NpcFactory"), f = t("../../models/WedHouseModel"), d = cc._decorator.ccclass, g = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.scene = null;
t._grid = null;
t.touchHelper = null;
t._astar = null;
t.npcActionMap = null;
t.mapNpcObj = {};
return t;
}
o.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this._grid = this.scene._grid;
this.touchHelper = this.getComponent("TouchHelper");
this._astar = this.touchHelper._astar;
} else cc.log("WedHouseScene没有获取到scene");
this.addEventListeners();
};
o.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.WED_NPC_ACTION_EVENT, this.onWedNpcActionEvent, this);
s.MessageCenter.on(l.EvName.CLEAR_NPC_ACTION_EVENT, this.onClearNpcActionEvent, this);
s.MessageCenter.on(l.EvName.ADD_CHILDREN_EVENT, this.birthChild, this);
s.MessageCenter.on(l.EvName.HIDE_CHILDREN_EVENT, this.ChildNpcState, this);
s.MessageCenter.on(l.EvName.ADD_NEW_NPC_EVENT, this.addNewNpc, this);
s.MessageCenter.on(l.EvName.HIDE_ROLE_EVENT, this.hideRole, this);
s.MessageCenter.on(l.EvName.UPDATE_WIFE_FASHION_EVENT, this.onUpdateWifeFashionEvent, this);
};
o.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.WED_NPC_ACTION_EVENT, this.onWedNpcActionEvent, this);
s.MessageCenter.off(l.EvName.CLEAR_NPC_ACTION_EVENT, this.onClearNpcActionEvent, this);
s.MessageCenter.off(l.EvName.ADD_CHILDREN_EVENT, this.birthChild, this);
s.MessageCenter.off(l.EvName.HIDE_CHILDREN_EVENT, this.ChildNpcState, this);
s.MessageCenter.off(l.EvName.ADD_NEW_NPC_EVENT, this.addNewNpc, this);
s.MessageCenter.off(l.EvName.HIDE_ROLE_EVENT, this.hideRole, this);
s.MessageCenter.off(l.EvName.UPDATE_WIFE_FASHION_EVENT, this.onUpdateWifeFashionEvent, this);
};
o.prototype.getNpcActionData = function(t) {
this.npcActionMap = {};
var e = a.getItem(t, "house_trigger").npcaction;
if ("0" != e) for (var o = e.split("|"), i = 0; i < o.length; i++) {
var n = o[i].split(",");
this.npcActionMap[n[0]] = n[1];
}
};
o.prototype.showOrHideNpc = function(t) {
for (var e in this.npcActionMap) if (1 == parseInt(this.npcActionMap[e])) {
if (1299 == parseInt(e) && f.WedHouseModel.wifeNpc) {
f.WedHouseModel.wifeNpc.active = t;
t && f.WedHouseModel.wifeNpc.getComponent("HouseWifeNpc").setShowEvetn();
var o = c.MapUtils.gameCoor2Grid(f.WedHouseModel.wifeNpc.position.x, f.WedHouseModel.wifeNpc.position.y);
this._grid.getNode(o.x, o.y).walkable = !t;
}
} else if (2 == parseInt(this.npcActionMap[e])) if (t) {
if (f.WedHouseModel.showNpc) {
var i = c.MapUtils.gameCoor2Grid(f.WedHouseModel.showNpc.position.x, f.WedHouseModel.showNpc.position.y);
this._grid.getNode(i.x, i.y).walkable = !0;
this.scene.removeFromScene(f.WedHouseModel.showNpc);
f.WedHouseModel.showNpc = null;
}
} else {
var n = "summon" + p.HouseAdventModel.getEventTypeId().toString(), r = h.MadUtilsTS.createRandomNpcData(10551), a = u.NpcFactory.createAdventNpc(r), s = c.MapUtils.mapGameCoorConvert(f.WedHouseModel.mapNpcObj[n].x, f.WedHouseModel.mapNpcObj[n].y);
a.setPosition(s.x, s.y);
this.scene.add2Scene(a);
i = c.MapUtils.gameCoor2Grid(s.x, s.y);
var l = this.scene._grid.getNode(i.x, i.y);
l && (l.walkable = !1);
f.WedHouseModel.showNpc = a;
}
};
o.prototype.onUpdateWifeFashionEvent = function() {
if (f.WedHouseModel.wifeNpc && f.WedHouseModel.wifeNpc.active) {
var t = f.WedHouseModel.wifeNpc.getComponent("HouseWifeNpc");
t && t.updateWifePic();
}
};
o.prototype.hideRole = function(e, o) {
this.scene.player.active = o;
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
s.MessageCenter.dispatch(t.EvName3.SET_PARTNER_STATE, o);
});
};
o.prototype.addNewNpc = function(t, e) {
for (var o = e.npcAy, i = e.npcPox.split("|"), n = [], r = 0; r < i.length; r++) {
var a = i[r].split(",");
n.push(cc.v3(a[0], a[1]));
}
for (var s = 0; s < o.length; s++) {
var l = u.NpcFactory.createSceneObj({
id: o[s]
});
l.setPosition(n[s]);
this.scene.add2Scene(l);
}
};
o.prototype.ChildNpcState = function(t, e) {
if (f.WedHouseModel.childNpc) {
var o = f.WedHouseModel.childNpc;
o.active = e;
var i = c.MapUtils.gameCoor2Grid(o.x, o.y), n = this._grid.getNode(i.x, i.y);
n && (n.walkable = !e);
}
};
o.prototype.birthChild = function() {
var t = u.NpcFactory.createChildrenNpc(f.WedHouseModel.childData.name), e = c.MapUtils.mapGameCoorConvert(f.WedHouseModel.childData.x, f.WedHouseModel.childData.y);
t.setPosition(cc.v3(e.x, e.y));
this.scene.add2Scene(t);
var o = c.MapUtils.gameCoor2Grid(e.x, e.y), i = this._grid.getNode(o.x, o.y);
i && (i.walkable = !1);
f.WedHouseModel.childNpc = t;
};
o.prototype.onClearNpcActionEvent = function(t, e) {
this.getNpcActionData(e);
this.showOrHideNpc(!0);
};
o.prototype.onWedNpcActionEvent = function(t, e) {
this.getNpcActionData(e);
this.showOrHideNpc(!1);
};
o.prototype.onDestroy = function() {
f.WedHouseModel.showNpc = null;
f.WedHouseModel.wifeNpc = null;
this.removeEventListeners();
};
return r([ d ], o);
}(cc.Component);
o.WedHouseScene = g;
cc._RF.pop();
}, {
"../../../scripts3/utils3/EvName3": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/HouseAdventModel": "HouseAdventModel",
"../../models/WedHouseModel": "WedHouseModel",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils"
} ],