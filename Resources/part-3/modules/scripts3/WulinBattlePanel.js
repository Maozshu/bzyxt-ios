WulinBattlePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9d715n4w+BGL7cqzQTHMoTU", "WulinBattlePanel");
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
o.WulinBattlePanel = void 0;
var r = t("../../../scripts/gui/battle/BattlePanelMediator"), a = t("../../../scripts/gui/battle/panelscripts/BtScPanelBase"), c = t("../../../scripts/utils/BtActionType"), p = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gui/battle/PanelMediatorBase"), d = t("../../../scripts/core/events/MessageCenter"), g = t("../../../scripts/mgrs/GameSettings"), m = t("../../../scripts/gui/battle/panelscripts/WatchPanelMediator"), f = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/models/vos/RoleBaseInfo"), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cd = 15;
e.timeallowed = 0;
e.cdTxt = null;
e.mediator = null;
e.myTurn = !1;
e.barrageLayer = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = this.getComponent(u.PanelMediatorBase);
this.mediator = o;
if (this.mediator instanceof r.BattlePanelMediator) {
this.mediator.escBtnLabel.string = h.getText(4760);
this.mediator.hideBtn(6);
this.cdTxt = this.mediator.cdTxt;
this.mediator.addDisableBtn(3);
this.mediator.addDisableBtn(4);
}
this.setBarrageUI();
this.timeallowed = l.getConstByID("243");
this.node.on(p.EvName.END_PLAY_BATTLE, function() {
e.myTurn = e.bs.entityA.battleID == y.RoleBaseInfo.roleID && e.bs.entityA.inTurn;
e.countDown();
}, this);
this.addEventListeners();
};
e.prototype.start = function() {
var t = this;
this.scheduleOnce(function() {
t.flushPlayCache(!1);
});
};
e.prototype.flushPlayCache = function(e) {
void 0 === e && (e = !0);
t.prototype.flushPlayCache.call(this);
e && this.bs.entityB.auto && (this.cd = 0);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(p.EvName.WULIN_CHAT_MSG, this.onChatMsgEvent, this);
};
e.prototype.setBarrageUI = function() {
if (y.RoleBaseInfo.watching) {
var t = this;
f.default.prefabs.load("comUI/BulletUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("WatchBarrageUI");
t.node.addChild(i);
t.barrageLayer = i;
});
}
};
e.prototype.onChatMsgEvent = function(t, e) {
if (0 == e.type) this.mediator && this.mediator instanceof m.WatchPanelMediator && this.mediator.insertPushItem(e); else {
if (2 != g.default.actionMode) return;
cc.log("User " + e.SenderName + " used item . Target is " + e.TargetId + ".");
var o = l.getItem(e.UsedItemId, "MatchGift");
if (0 != o.effect) try {
var i = this.getPlayerActor(String(e.TargetId));
i && cc.log("Akasaka-- 获取到玩家对象，播放礼物" + o.effect);
null == i || i.addEffect(o.effect, i.topLayer, "zhongxin2", "");
} catch (t) {
cc.log("送礼播放失败。原因如下");
cc.log(t.stack);
}
}
this.showOnBarrage(e);
};
e.prototype.showOnBarrage = function(t) {
if (this.barrageLayer && cc.isValid(this.barrageLayer, !0)) {
var e = this.barrageLayer.getComponent("WatchBarrageUI"), o = "";
if (0 == t.type) o = t.SenderName + ":" + t.SendContext; else {
var i = l.getItem(t.UsedItemId, "MatchGift"), s = parseInt(t.TargetId) == this.bs.entityA.battleID ? this.bs.entityA.name : this.bs.entityB.name;
o = h.getText(i.Description).replace(/\[1\]/, t.SenderName).replace(/\[2\]/, s);
}
var n = {
priority: t.priority,
content: o
};
e.addMessageText(null, n);
}
};
e.prototype.getPlayerActor = function(t) {
var e = this.mediator.battleDisplay;
if (!e || !cc.isValid(e, !0)) return null;
var o = null, i = null == e ? void 0 : e.getFightScene();
i && (o = i.getPlayer(t));
return o;
};
e.prototype.update = function(t) {
if (this.cd > 0) {
this.cd -= t;
if (this.cd <= 0) {
this.cd = 0;
this.myTurn && this.onActionBtnClick("1");
}
this.mediator instanceof r.BattlePanelMediator && (this.cdTxt.string = Math.floor(this.cd).toString());
}
};
e.prototype.dispatchAction = function(e) {
t.prototype.dispatchAction.call(this, e);
this.mediator instanceof r.BattlePanelMediator && this.mediator.enableBtns(!1);
this.cd < 5 && this.timeallowed > 0 && (this.timeallowed -= 5 - this.cd);
this.cd = 0;
};
e.prototype.countDown = function() {
this.cd = !this.myTurn || this.timeallowed > 0 ? 15 : 5;
};
e.prototype.resetCount = function() {
this.cd = 21;
this.timeallowed = l.getConstByID("243");
this.myTurn = this.bs.entityA.battleID == y.RoleBaseInfo.roleID && this.bs.entityA.inTurn;
};
e.prototype.performEscOrConcede = function(t) {
this.dispatchAction({
t: c.BtActionType.CONCEDE,
id: t
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
y.RoleBaseInfo.watching = !1;
};
return n([ v ], e);
}(a.BtScPanelBase);
o.WulinBattlePanel = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/battle/BattlePanelMediator": void 0,
"../../../scripts/gui/battle/PanelMediatorBase": void 0,
"../../../scripts/gui/battle/panelscripts/BtScPanelBase": void 0,
"../../../scripts/gui/battle/panelscripts/WatchPanelMediator": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GameSettings": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/BtActionType": void 0,
"../../../scripts/utils/EvName": void 0
} ],