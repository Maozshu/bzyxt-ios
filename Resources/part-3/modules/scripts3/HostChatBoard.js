HostChatBoard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4e30dZFTOZM1Igslp1H1iDi", "HostChatBoard");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/WuLinAssemblyModel"), d = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/gameconfigs/LangMgr"), m = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../mgrs3/WuLinAssemblyMgr"), y = t("../../model3/ArenaTeamModel"), v = cc._decorator, _ = v.ccclass, M = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnTemplate = null;
e.matchBtn = null;
e.singleBtn = null;
e.doubleBtn = [];
e.tripleBtn = [];
e.oneNode = null;
e.twoNode = null;
e.threeNode = null;
e.desLabel = null;
e.timesLabel = null;
e.npcData = null;
e.btns = [];
e.type = 0;
e.sent = !1;
e.matchCounts = [ 0, 0 ];
e.inTime = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnTemplate = this.getPathByNode("btn");
this.matchBtn = this.getPathByNode("matchBtn");
this.timesLabel = this.matchBtn.getChildByName("timesLabel");
this.desLabel = this.getPathByNode("sprite/desLabel");
this.oneNode = this.getPathByNode("sprite/Node1");
this.twoNode = this.getPathByNode("sprite/Node12");
this.threeNode = this.getPathByNode("sprite/Node123");
this.singleBtn = this.getPathByNode("sprite/Node1/layout1");
for (var e = 1; e < 3; e++) this.doubleBtn.push(this.getPathByNode("sprite/Node12/layout" + e));
for (e = 1; e < 4; e++) this.tripleBtn.push(this.getPathByNode("sprite/Node123/layout" + e));
this.addButtonListen(this.getPathByNode("sprite/back"), this, this.onClickBtn, 99);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
r.MessageCenter.on(h.EvName.ARENA_MATCH_ENDED, this.onMatchEnded, this);
r.MessageCenter.on(h.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.GET_ASSEMBLY_INFO_EVENT, this.onGetAssemblyInfo, this);
r.MessageCenter.off(h.EvName.ARENA_MATCH_ENDED, this.onMatchEnded, this);
r.MessageCenter.off(h.EvName.JOIN_WULIN_PK_EVENT, this.onGetJoinData, this);
};
e.prototype.onGetAssemblyInfo = function(t, e) {
var o = f.WuLinAssemblyMgr.getCurStateData();
this.addBtns();
this.inTime = f.WuLinAssemblyMgr.checkCurState(2);
if (1 == f.WuLinAssemblyMgr.matchType ? u.WuLinAssemblyModel.applied : y.ArenaTeamModel.applied) {
this.matchCounts = [ e.self_left_count, e.max_count ];
2 == o.MatchType && this.btns.push(8982);
}
this.showBtns();
};
e.prototype.onMatchEnded = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onGetJoinData = function() {
if (!this.sent) {
this.type;
this.sent = u.WuLinAssemblyModel.reqAssemblyInfo();
}
};
e.prototype.start = function() {
var t = d.getItem(this.npcData.NpcID, "npc");
this.desLabel.getComponent(cc.Label).string = g.getText(t.Description);
this.getPathByNode("sprite/name").getComponent(cc.Label).string = g.getText(t.NpcName);
this.addBtns();
this.showBtns();
if (1 == this.type) {
1 == f.WuLinAssemblyMgr.matchType ? this.sent = u.WuLinAssemblyModel.reqAssemblyInfo() : this.sent = y.ArenaTeamModel.reqGetAssemblyInfo();
f.WuLinAssemblyMgr.reqJoinPKServer();
}
};
e.prototype.setData = function(t) {
this.npcData = t;
103 == t.Type && (this.type = 1);
};
e.prototype.testSet = function() {
this.npcData = d.getItem(14097, "npc");
this.type = 2;
};
e.prototype.addBtns = function() {
switch (this.type) {
case 1:
this.btns = [ 8981 ];
break;

default:
this.btns = [ 8981, 8964 ];
}
};
e.prototype.showBtns = function() {
var t = this.btns.length;
this.oneNode.active = 1 == t;
this.twoNode.active = 2 == t;
this.threeNode.active = 3 == t;
var e = [ this.singleBtn ];
2 == t ? e = this.doubleBtn : 3 == t && (e = this.tripleBtn);
this.createBtns(e);
};
e.prototype.createBtns = function(t) {
for (var e = 0; e < t.length; e++) {
var o = void 0;
if (8982 == this.btns[e]) {
this.matchBtn.removeFromParent(!1);
o = this.matchBtn;
var i = !this.inTime || this.matchCounts[0] <= 0;
this.changeSpriteMaterial(o, i);
var s = this.matchCounts[0];
this.timesLabel.getComponent(cc.Label).string = g.getText(8980) + (s + "/") + this.matchCounts[1];
} else o = cc.instantiate(this.btnTemplate);
o.active = !0;
o.getComponentInChildren(cc.Label).string = g.getText(this.btns[e]);
t[e].destroyAllChildren();
t[e].addChild(o);
this.addButtonListen(o, this, this.onClickBtn, e);
}
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1, o = e < this.btns.length ? this.btns[e] : e;
this.onClickEvent(o);
};
e.prototype.onClickEvent = function(t) {
switch (t) {
case 884:
p.default.prefabs.load("shopUI/BeforeXisuiUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, 1, !0);
});
a.PopUpMgr.removePopUp(this.node);
break;

case 8981:
if (0 == this.type) {
a.PopUpMgr.removePopUp(this.node);
f.WuLinAssemblyMgr.onOpenWulinUI();
} else f.WuLinAssemblyMgr.openWulinUI();
break;

case 8982:
this.startMatch();
break;

case 8964:
f.WuLinAssemblyMgr.openAssemblyEnter();
a.PopUpMgr.removePopUp(this.node);
break;

case 51067:
break;

default:
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.startMatch = function() {
f.WuLinAssemblyMgr.checkCurState(2) ? this.matchCounts[0] <= 0 ? m.default.show(g.getText(6000606)) : 2 == f.WuLinAssemblyMgr.matchType ? y.ArenaTeamModel.reqStartMatch() : p.default.wulinBundle.load("arenaMatchUI/RankViewUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RankViewUI");
a.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
}) : m.default.show(g.getText(6000605));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.default.wulinBundle.release("arenaMatchUI/HostChatBoard", cc.Prefab);
};
return n([ _ ], e);
}(c.UIComponent));
o.default = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],