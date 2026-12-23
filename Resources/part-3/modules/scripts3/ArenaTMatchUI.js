ArenaTMatchUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "594f5v1D39IXahNtFThe+cW", "ArenaTMatchUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gamescenes/objects/roles/PlayerAvatar"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts2/ui/teamSystem/CheckOtherDressUI"), d = t("../../model3/ArenaTeamModel"), g = t("../../../scripts/gameconfigs/LangMgr"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.matchNode = null;
e.resultNode = null;
e.cancleBtn = null;
e.matchTitle = null;
e.timeLog = 0;
e.teamNames = [];
e.names = [ [], [] ];
e.lfScs = [ [], [] ];
e.players = [];
e.readyData = null;
e.sprs = [];
e.secondSpr = null;
e.bgs = [ [], [] ];
e.countDown = 0;
e.endT = 0;
e.prefabMap = {
bd: "wulinAssemblyBundle",
prefab: "arenaTeam/ArenaTMatchUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.resultNode = this.getPathByNode("resultNode");
this.matchNode = this.getPathByNode("matchNode");
this.secondSpr = this.getPathByNode("resultNode/title/s_0").getComponent(cc.Sprite);
this.cancleBtn = this.getPathByNode("matchNode/cancleBtn");
this.addButtonListen(this.cancleBtn, this, this.onCancleBtn);
this.matchTitle = this.getPathByNode("matchNode/time").getComponent(cc.Label);
this.matchNode.opacity = 0;
this.resultNode.opacity = 0;
for (var e = 1; e < 3; e++) {
this.teamNames.push(this.getPathByNode("resultNode/n" + e).getComponent(cc.Label));
for (var o = 1; o < 4; o++) {
var i = this.getPathByNode("resultNode/c" + o).getChildByName("bg_" + e);
this.bgs[e - 1].push(i);
var s = i.getChildByName("p");
this.names[e - 1].push(s.getChildByName("name").getComponent(cc.Label));
this.lfScs[e - 1].push(s.addComponent(u.CheckOtherDressUI));
}
}
for (e = 0; e < 3; e++) {
var n = this.getPathByNode("matchNode/Ship_" + e);
n.active = !1;
this.players.push(n.getComponent(c.PlayerAvatar));
}
var r = d.ArenaTeamModel.getTeamInfo();
this.setTeamData(r, !0);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.ARENA_MATCH_BEGIN, this.onMatchStart, this);
r.MessageCenter.on(h.EvName.ARENA_MATCH_ENDED, this.onMatchEnded, this);
r.MessageCenter.on(h.EvName.ARENA_MATCH_CANCLED, this.onMatchCancled, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.ARENA_MATCH_BEGIN, this.onMatchStart, this);
r.MessageCenter.off(h.EvName.ARENA_MATCH_ENDED, this.onMatchEnded, this);
r.MessageCenter.off(h.EvName.ARENA_MATCH_CANCLED, this.onMatchCancled, this);
};
e.prototype.start = function() {
var t = this;
this.timeLog = Date.now();
l.default.wulinBundle.load([ "wulin/s_0", "wulin/s_1", "wulin/s_2", "wulin/s_3", "wulin/s_4", "wulin/s_5" ], cc.SpriteFrame, function(e, o) {
if (e) cc.log(e); else {
t.sprs = o;
t.initPage();
}
});
};
e.prototype.onCancleBtn = function() {
d.ArenaTeamModel.reqCancleMatch();
this.onMatchCancled();
};
e.prototype.update = function() {
if (this.matchNode.active) {
var t = Math.floor((Date.now() - this.timeLog) / 1e3), e = Math.floor(t / 60), o = t - 60 * e;
this.matchTitle.string = g.getText(8983).replace(/\[1\]/, (e >= 10 ? e : "0" + e) + ":" + (o >= 10 ? o : "0" + o));
} else if (this.sprs.length > 0 && this.countDown > 0) {
var i = this.endT - Date.now();
i = i < 0 ? 0 : Math.ceil(i / 1e3);
if (this.countDown != i) {
this.countDown = i;
this.secondSpr.spriteFrame = this.sprs[i];
}
}
};
e.prototype.initPage = function() {
var t = this;
if (this.readyData) {
this.endT = Date.now() + 1e3 * this.readyData.AfterSecondsBattleBegin;
this.countDown = this.readyData.AfterSecondsBattleBegin;
var e = this.readyData.target;
this.showMatchResult(e);
} else {
for (var o = [], i = function(e) {
var i = d.ArenaTeamModel.getMemberCoatBaseData(e), n = new Promise(function(o) {
t.players[e].refreshLook(i, !0, "dazuo", function() {
return o();
});
});
o.push(n);
s.players[e].node.active = !0;
}, s = this, n = 0; n < this.players.length; n++) i(n);
Promise.all(o).then(function() {
t.matchNode.opacity = 255;
});
}
};
e.prototype.setData = function(t) {
this.readyData = t;
};
e.prototype.setTeamData = function(t, e) {
var o = e ? 0 : 1, i = t.TeamMembers;
i || (i = t.WuLinTeamMemberList);
this.teamNames[o].string = t.TeamName ? t.TeamName : "";
for (var s = 0; s < 3; s++) {
this.names[o][s].string = i[s].FullName;
this.lfScs[o][s].setDressData(JSON.parse(i[s].LookFace));
}
};
e.prototype.onMatchStart = function() {};
e.prototype.onMatchCancled = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onMatchEnded = function(t, e) {
if (e) {
this.endT = Date.now() + 1e3 * e.AfterSecondsBattleBegin;
var o = e.target;
if (o.WuLinTeamMemberList) {
this.countDown = e.AfterSecondsBattleBegin;
this.showMatchResult(o);
} else a.PopUpMgr.removePopUp(this.node);
} else {
a.PopUpMgr.removePopUp(this.node);
cc.log("Errors happened to arena matching. Please wait a moment.");
}
};
e.prototype.showMatchResult = function(t) {
var e = this;
this.cancleBtn.active = !1;
this.setTeamData(t, !1);
var o = cc.view.getVisibleSize().width;
this.scheduleOnce(function() {
for (var t = 0; t < 3; t++) for (var i = 0; i < 2; i++) {
var s = e.bgs[i][t], n = o / 2 + s.width * (1 - s.anchorX), r = cc.v3();
s.getPosition(r);
r.x = 0 == i ? -n : n;
s.setPosition(r);
r.x = 0 == i ? 35 : -35;
cc.tween(s).delay(.3 * t).to(.8, {
position: r
}).start();
}
e.resultNode.opacity = 255;
e.matchNode.active = !1;
}, 1);
};
return n([ f ], e);
}(p.UIComponent));
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts2/ui/teamSystem/CheckOtherDressUI": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],