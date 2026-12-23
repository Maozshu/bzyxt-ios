SceneEvent3: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "35ea6C30LtIcovMXPXBd6aj", "SceneEvent3");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/mgrs/GSceneMgr"), l = t("../../../scripts/models/RoleOtherInfo"), h = t("../../../scripts/models/SchoolModel"), u = t("../../../scripts/models/UserModel"), d = t("../../../scripts/net/HttpConst"), g = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gamescenes/maputils/MapUtils"), f = t("../../model3/RogueModel"), y = t("../../../scripts/gamescenes/helpers/NpcFactory"), v = t("../../mgrs3/WuLinAssemblyMgr"), _ = cc._decorator.ccclass, M = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.scene = null;
t.touchHelper = null;
t._grid = null;
t._sceneObjDic = new Map();
t._astar = null;
return t;
}
o.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.touchHelper = this.getComponent("TouchHelper");
this._grid = this.scene.grid;
this._astar = this.touchHelper._astar;
this._sceneObjDic = this.scene._sceneObjDic;
}
this.addEventListeners();
this.checkTrggerProp();
};
o.prototype.addEventListeners = function() {
a.MessageCenter.on(d.HttpConst.MASTER_PASS_MERIT, this.onMasterPassMerit, this);
a.MessageCenter.on(d.HttpConst.PUPIL_PASS_MASTER_MERIT_REWARD, this.onPupilPassMeritReward, this);
a.MessageCenter.on(g.EvName.SHOW_ROGUE_ADVNPC, this.onShowRogueAdvNpcEvt, this);
a.MessageCenter.on(g.EvName.FINISH_ROGUE_TASK, this.onRogueTaskFinished, this);
a.MessageCenter.on(g.EvName.ROGUE_PVP_END, this.onRoguePVPEnd, this);
a.MessageCenter.on(g.EvName.WULIN_GEN_FINAL_WINNER, this.onCelebrateWulin, this);
a.MessageCenter.on(g.EvName.PARTNER_CONTROL, this.onPartnerCtrlEvt, this);
};
o.prototype.removeEventListeners = function() {
a.MessageCenter.off(d.HttpConst.MASTER_PASS_MERIT, this.onMasterPassMerit, this);
a.MessageCenter.off(d.HttpConst.PUPIL_PASS_MASTER_MERIT_REWARD, this.onPupilPassMeritReward, this);
a.MessageCenter.off(g.EvName.SHOW_ROGUE_ADVNPC, this.onShowRogueAdvNpcEvt, this);
a.MessageCenter.off(g.EvName.FINISH_ROGUE_TASK, this.onRogueTaskFinished, this);
a.MessageCenter.off(g.EvName.ROGUE_PVP_END, this.onRoguePVPEnd, this);
a.MessageCenter.off(g.EvName.WULIN_GEN_FINAL_WINNER, this.onCelebrateWulin, this);
a.MessageCenter.off(g.EvName.PARTNER_CONTROL, this.onPartnerCtrlEvt, this);
};
o.prototype.onPartnerCtrlEvt = function(t, e) {
var o = this.getComponent("PartnerScene");
o && e.hasOwnProperty("act") && o.wifeActCtrl(e.act);
};
o.prototype.checkTrggerProp = function() {
"2038" == this.scene.id && Promise.resolve().then(function() {
return t("../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.reqTrggerGiftActive();
});
};
o.prototype.onCelebrateWulin = function(t, e) {
v.WuLinAssemblyMgr.callCelebrate(e);
};
o.prototype.onRoguePVPEnd = function() {
if (f.RogueModel.pvpNpc) {
var t = f.RogueModel.pvpNpc.getPosition();
this.scene.removeFromScene(f.RogueModel.pvpNpc);
f.RogueModel.pvpNpc = null;
var e = y.NpcFactory.createRogueNpc(1);
e.setPosition(t);
this.scene.add2Scene(e);
var o = m.MapUtils.gameCoor2Grid(t.x, t.y), i = this.scene._grid.getNode(o.x, o.y);
i && (i.walkable = !1);
}
};
o.prototype.onRogueTaskFinished = function() {
var t = this.scene._currentSceneNpc;
if (t) for (var e in t) {
var o = t[e].getComponent("RogueNpc");
o && o.checkTaskTip();
}
};
o.prototype.onShowRogueAdvNpcEvt = function(t, e) {
var o = this, i = f.RogueModel.nowTrunkData.adv;
if (!f.RogueModel.nextState || !i || i.length <= 0) e && e(); else {
var s = f.RogueModel.advPs;
c.default.show(r.getText(6002732), [ {
name: r.getText(6002733),
flag: 0
} ], function() {
for (var t = 0; t < i.length; t++) {
var n = t + 2, r = s[n];
if (r) {
var a = y.NpcFactory.createRogueNpc(n), c = a.getComponent("Npc");
c && (o.scene._currentSceneNpc[c.getNpcID()] = a);
var p = m.MapUtils.mapGameCoorConvert(r.x, r.y);
a.setPosition(p);
o.scene.add2Scene(a);
var l = m.MapUtils.gameCoor2Grid(p.x, p.y), h = o._grid.getNode(l.x, l.y);
h && (h.walkable = !1);
}
}
e && e();
}, void 0, !1);
}
};
o.prototype.onMasterPassMerit = function(t, e) {
if (1 == e.eRet) this.showDublePlayerAction(e); else {
var o = {
4: 7080,
5: 7080,
6: 7080,
7: 7080,
8: 7080,
9: 7080,
10: 8946,
11: 8946
};
o[e.eRet] && c.default.show(r.getText(o[e.eRet]));
}
};
o.prototype.onPupilPassMeritReward = function(t, e) {
if (1 == e.eRet) this.showDublePlayerAction(e); else {
var o = {
4: 7080,
5: 7080,
6: 7080,
7: 7080,
8: 7080,
9: 7075,
10: 8942
};
o[e.eRet] && c.default.show(r.getText(o[e.eRet]));
}
};
o.prototype.showDublePlayerAction = function(t) {
h.SchoolModel.chuanGong = !0;
var e = 0, o = null;
if (t.hasOwnProperty("rewardArray")) {
for (var i in t.rewardArray) e += parseInt(t.rewardArray[i]);
o = t.rewardArray;
}
this.scene.player.active = !1;
var s = this.scene.player.getPosition(), n = u.UserModel.getDoublePlayerRole(), r = n.getComponent("DoublePlayer"), c = l.RoleOtherInfo.getOtherInfoData(h.SchoolModel.otherRoleData);
r.refreshLook(c, e, this.scene, o);
r.isFloating = !0;
this.scene.add2Scene(n);
var d = m.MapUtils.tileWidth * m.MapUtils.mapWidth;
s.x < 100 ? s.x = 160 : d - s.x < 100 && (s.x = d - 160);
n.setPosition(cc.v2(s.x, s.y));
p.GSceneMgr.disableSceneTouch();
a.MessageCenter.dispatch(g.EvName.MAIN_MENU_EVENT, 0);
a.MessageCenter.dispatch(g.EvName.NETWORK_CLOSE);
};
o.prototype.onDestroy = function() {
this.removeEventListeners();
f.RogueModel.cleanMap();
v.WuLinAssemblyMgr.cleanMap();
};
return n([ _ ], o);
}(cc.Component);
o.default = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/helpers/NpcFactory": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/PopGiftModel": "PopGiftModel",
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/RogueModel": "RogueModel"
} ],