WatchPanelMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7614fR3ZT1LLYkbuwuphfrM", "WatchPanelMediator");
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
o.WatchPanelMediator = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../gameconfigs/AppData"), c = t("../../../core/ui/mgrs/PopUpMgr"), p = t("../../../mgrs/BundleMgr"), h = t("../../../mgrs/TimeMgr"), u = t("../../../models/RoleOtherInfo"), f = t("../../../models/UserModel"), d = t("../../../models/WorldChatModel"), g = t("../../uicomponents/Alert"), m = t("../BattlePlayerPanel"), y = t("../../../models/vos/RoleBaseInfo"), v = t("../PanelMediatorBase"), _ = t("../../../models/RTBattleModel"), S = t("../../../utils/EvName"), M = cc._decorator, I = M.ccclass, E = M.property, T = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.chatText = null;
t.expScroll = null;
t.expTemplate = null;
t.battleDisplayPrefab = null;
t.container = null;
t.chatOneselfNode = null;
t.chatOtherNode = null;
t.chatScroll = null;
t.giftPage = null;
t.chatContent = null;
t.battleDisplay = null;
t.expContent = null;
t.battleResLoader = null;
t.expIcons = null;
t.bs = null;
t.fightSceneID = "";
t.timeValue = 0;
t.chatLogMap = {};
t.barrageLayer = null;
t.curRound = 0;
t.maxLength = 20;
return t;
}
o.prototype.setFightSceneID = function(t) {
this.fightSceneID = t;
};
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
var i = cc.instantiate(this.battleDisplayPrefab);
this.container.addChild(i);
this.battleDisplay = i.getComponent(m.BattlePlayerPanel);
if (l.lang == l.L_EN) {
this.maxLength = 20;
this.chatText.maxLength = this.maxLength;
}
this.battleDisplay.sceneID = this.fightSceneID;
this.node.on(S.EvName.GAME_COMPLETE, function() {
o.bs.end();
c.PopUpMgr.removePopUp(o.node);
_.rtBattleModel.cleanup();
Promise.resolve().then(function() {
return t("../../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.reqEndWatch();
});
});
this.chatContent = this.chatScroll.content;
this.expContent = this.expScroll.content;
var n = this, r = [ "831", "830", "829", "828", "827", "826", "825", "824", "823", "834" ];
p.default.common.load("ui/chat/meme", cc.SpriteAtlas, function(t, e) {
var i = e.getSpriteFrames();
n.expContent.removeAllChildren(!1);
n.expIcons = e;
e.addRef();
for (var s = 0; s < i.length; s++) {
var l = cc.instantiate(n.expTemplate), c = l.getChildByName("icon").getComponent(cc.Sprite);
c && (c.spriteFrame = i[s]);
var p = l.getComponent(cc.Button);
if (p) {
p.clickEvents[0].target = o.node;
p.clickEvents[0].component = "WatchPanelMediator";
p.clickEvents[0].handler = "onClickExpression";
p.clickEvents[0].customEventData = "/" + a.getText(r[s]);
}
n.expContent.addChild(l);
}
});
this.chatOneselfNode.active = !1;
this.chatOtherNode.active = !1;
};
o.prototype.getPlayerActor = function(t) {
var e, o = null, i = null === (e = this.battleDisplay) || void 0 === e ? void 0 : e.getFightScene();
i && (o = i.getPlayer(t));
return o;
};
o.prototype.insertPushItem = function(t, e) {
void 0 === e && (e = !0);
var o = !1, i = this.chatScroll.getScrollOffset().y == this.chatScroll.getMaxScrollOffset().y;
if (t.SenderName == y.RoleBaseInfo.userName) {
(n = cc.instantiate(this.chatOneselfNode)).active = !0;
this.chatContent.addChild(n);
n.addComponent("ChatOneSelfRender").setDatas(t);
o = !0;
} else if (!y.RoleBaseInfo.forbbidentMap.hasOwnProperty(t.SenderName)) {
var n;
(n = cc.instantiate(this.chatOtherNode)).active = !0;
this.chatContent.addChild(n);
n.addComponent("ChatRenderUI").setDatas(t);
}
if (e && (o || i)) {
this.chatScroll.scrollToTop();
this.chatScroll.getMaxScrollOffset().y > 0 && this.chatScroll.scrollToBottom();
}
};
o.prototype.onClickExpression = function(t, e) {
this.chatText.string += e;
this.expScroll.node.active = !1;
};
o.prototype.onClose = function() {
c.PopUpMgr.removePopUp(this.node);
_.rtBattleModel.cleanup();
Promise.resolve().then(function() {
return t("../../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.reqEndWatch();
});
};
o.prototype.sendClickEvent = function() {
var e = this.chatText.string, o = Math.floor(h.TimeMgr.getSTimestamp()) - u.RoleOtherInfo.curGameT;
if (f.UserModel.entity.exp < 2e4) g.default.show(a.getText(3137)); else if (o < 5e3) g.default.show(a.getText("924")); else if (0 != e.length) if (e.length > 20) g.default.show(a.getText("4235")); else {
u.RoleOtherInfo.curGameT = h.TimeMgr.getSTimestamp();
e = d.WorldChatModel.removeBlockStringFunc(e);
var i = s.filterWords(e);
Promise.resolve().then(function() {
return t("../../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.sendWatchMsg(i);
});
this.chatText.string = "";
} else g.default.show(a.getText(879));
};
o.prototype.onExpressBtn = function() {
this.expScroll.node.active = !this.expScroll.node.active;
};
o.prototype.onGiftBtn = function() {
this.giftPage.active = !this.giftPage.active;
this.giftPage.getComponent("WatchGiftUI").setPlayers(this.bs.entityA.battleID, this.bs.entityB.battleID, this.bs.entityA.name, this.bs.entityB.name);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
y.RoleBaseInfo.watching = !1;
this.expIcons && this.expIcons.decRef();
this.expTemplate.destroy();
this.node.targetOff(this);
};
r([ E(cc.EditBox) ], o.prototype, "chatText", void 0);
r([ E(cc.ScrollView) ], o.prototype, "expScroll", void 0);
r([ E(cc.Node) ], o.prototype, "expTemplate", void 0);
r([ E(cc.Prefab) ], o.prototype, "battleDisplayPrefab", void 0);
r([ E(cc.Node) ], o.prototype, "container", void 0);
r([ E(cc.Node) ], o.prototype, "chatOneselfNode", void 0);
r([ E(cc.Node) ], o.prototype, "chatOtherNode", void 0);
r([ E(cc.ScrollView) ], o.prototype, "chatScroll", void 0);
r([ E(cc.Node) ], o.prototype, "giftPage", void 0);
return r([ I ], o);
}(v.PanelMediatorBase);
o.WatchPanelMediator = T;
cc._RF.pop();
}, {
"../../../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/RTBattleModel": "RTBattleModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/UserModel": "UserModel",
"../../../models/WorldChatModel": "WorldChatModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../BattlePlayerPanel": "BattlePlayerPanel",
"../PanelMediatorBase": "PanelMediatorBase"
} ],