ArenaTScoreUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9a40fszoDpEJ7VhxikYNaL9", "ArenaTScoreUI");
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
var r = t("../arenaMatchUI/ArenaPage_2"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), p = t("../../model3/ArenaTeamModel"), l = t("../../mgrs3/WuLinAssemblyMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.loadItem = function(t) {
var e = cc.instantiate(this.itemTemplate);
this.content.addChild(e);
e.getChildByName("rank").getComponent(cc.Label).string = t.TeamRank;
e.getChildByName("name").getComponent(cc.Label).string = t.TeamName;
e.getChildByName("score").getComponent(cc.Label).string = t.TeamScore;
};
e.prototype.refreshMatchShow = function() {
if (1 == l.WuLinAssemblyMgr.getConnectType()) {
var t = l.WuLinAssemblyMgr.getSTimestamp(), e = l.WuLinAssemblyMgr.getCurStateData(), o = !1;
if (2 == e.MatchType && p.ArenaTeamModel.applied) {
o = !0;
var i = t > 1e3 * e.OpMatchttime;
this.showGray = !i || this.matchCounts[0] <= 0;
this.changeSpriteMaterial(this.matchBtn, this.showGray);
this.timesLabel.getComponent(cc.Label).string = h.getText(8980) + (i ? this.matchCounts[0] : 0) + "/" + this.matchCounts[1];
}
this.matchBtn.active = o;
this.timesLabel.active = o;
}
};
e.prototype.refreshSelfShow = function(t) {
var e = p.ArenaTeamModel.getTeamInfo(), o = e ? e.TeamName : h.getText(6000604);
this.itemTemplate.getChildByName("name").getComponent(cc.Label).string = o;
if (t) {
this.itemTemplate.getChildByName("rank").getComponent(cc.Label).string = t.self_rank <= 0 ? h.getText(8979) : t.self_rank;
this.itemTemplate.getChildByName("score").getComponent(cc.Label).string = t.self_score;
}
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
};
e.prototype.onStartMatch = function() {
a.MessageCenter.dispatch(c.EvName.ARENA_T_SHOW_PAGE, "close");
p.ArenaTeamModel.reqStartMatch();
};
e.prototype.reqRankList = function(t) {
p.ArenaTeamModel.reqScoreList(t);
};
return n([ d ], e);
}(r.default));
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"../arenaMatchUI/ArenaPage_2": "ArenaPage_2"
} ],