KuafuResultMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aa4a0GMdS9Pj4KgioOR8hjF", "KuafuResultMediator");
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
o.KuafuResultMediator = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../core/ui/mgrs/PopUpMgr"), l = t("../../../mgrs/BundleMgr"), c = t("../../../models/AdModel"), p = t("../../../utils/EvName"), h = t("../../../gameconfigs/LangMgr"), u = t("../../../gameconfigs/CFMgr"), f = t("../../../models/vos/PlayerInfo"), d = t("../../../models/ChatVSFightModel"), g = t("../../uicomponents/Screenshot"), m = t("../../../mgrs/GSceneMgr"), y = t("../../uicomponents/UIComponent"), v = t("../../../models/RoleOtherInfo"), _ = t("../../../models/CopyFightModel"), S = cc._decorator, M = S.ccclass, I = S.property, E = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.title = null;
t.description = null;
t.btRound = null;
t.dmgPercent = null;
t.opponentName = null;
t.dmgLabel = null;
t.sprite = null;
t.winNode = null;
t.showOff = null;
t.liansheng = null;
t.awardLabel = null;
t.lvLabel = null;
t.prg = null;
t.shareBtn = null;
t.timesTxt = null;
t.pointAy = [];
t.winTime = 0;
t.npcID = 0;
t.win = !1;
t.esc = !1;
t.result = null;
t.resolve = null;
t.spriteFrame = null;
t.rewardState = !1;
return t;
}
o.prototype.onLoad = function() {
var t = this;
e.prototype.onLoad.call(this);
this.title = this.getPathByNode("Bg/labelTitle").getComponent(cc.Label);
this.opponentName = this.getPathByNode("Bg/opp").getComponent(cc.Label);
this.node.once(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
a.MessageCenter.dispatch(p.EvName.FIGHT_OVER_BACK_EVENT, {
win: t.win,
npcID: t.npcID
});
s.PopUpMgr.removePopUp(t.node);
t.resolve && t.resolve({
win: t.win,
esc: t.esc,
target: t.result.target
});
}, this);
this.timesTxt = this.liansheng.getChildByName("wintimeLabel").getComponent(cc.Label);
this.prg.totalLength = this.prg.node.width;
7 == m.GSceneMgr.mode && (this.shareBtn.active = !1);
this.shareBtn.active = v.RoleOtherInfo.getShareBtnState();
};
o.prototype.start = function() {
99 == _.CopyFightModel.copyType ? this.setWulinPKRewards() : this.setChatPKRewards();
};
o.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
a.MessageCenter.on(p.EvName.SHARE_SUCCESS_EVENT, this.onShareSuccessCallBack, this);
a.MessageCenter.on(p.EvName.PK_SCROE_UPDATE_EVENT, this.onUpdateScroeCallBack, this);
a.MessageCenter.on(p.EvName.WULINPK_SCORE_UPDATE_EVENT, this.onUpdateScroeCallBack1, this);
};
o.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
a.MessageCenter.off(p.EvName.SHARE_SUCCESS_EVENT, this.onShareSuccessCallBack, this);
a.MessageCenter.off(p.EvName.PK_SCROE_UPDATE_EVENT, this.onUpdateScroeCallBack, this);
a.MessageCenter.off(p.EvName.WULINPK_SCORE_UPDATE_EVENT, this.onUpdateScroeCallBack1, this);
};
o.prototype.onUpdateScroeCallBack = function() {
this.rewardState = !0;
this.setChatPKRewards();
};
o.prototype.onUpdateScroeCallBack1 = function() {
this.rewardState = !0;
this.setWulinPKRewards();
};
o.prototype.onShareCallBack = function(t, e) {
if (!c.AdModel.yybShareAutoReward()) {
cc.sys.isNative && g.Screenshot.createrScreenShots(function(t) {
c.AdModel.share(t, e);
});
c.AdModel.iosShareRewardTW();
}
};
o.prototype.onShareSuccessCallBack = function() {
s.PopUpMgr.removePopUp(this.node);
};
o.prototype.setResult = function(t) {
this.result = t;
t.npcID && (this.npcID = t.npcID);
this.btRound.string = t.data[2] + 1;
var e = t.data[1];
this.dmgPercent.string = e + "%";
this.winTime = d.ChatVSFightModel.winTime;
this.pointAy = d.ChatVSFightModel.ponitArray;
this.opponentName.string = t.data[3];
this.win = Boolean(t.data[0]);
this.esc = Boolean(t.esc);
var o = null;
if (this.win) {
var i = u.getResultItem(e);
o = "ui/BattleResult/br_" + (1 != f.playerInfo.entity.sex ? i.Man.toString() : i.Women.toString());
this.title.string = h.getText(10751).replace(/\[e\]/g, h.getText(i.Description));
this.description.string = h.getText(i.Evaluate);
this.dmgLabel.string = h.getText(10835);
} else if (this.esc) {
this.title.node.active = !1;
o = "ui/BattleResult/flee_lose";
this.description.string = h.getText(7337);
this.liansheng.active = !1;
} else {
o = "ui/BattleResult/br_" + (1 != f.playerInfo.entity.sex ? "4" : "8");
this.title.string = h.getText(10772);
this.description.string = h.getText(10771);
this.dmgLabel.string = h.getText(10841);
this.liansheng.active = !1;
}
var n = this;
l.default.common.load(o + "", cc.SpriteFrame, function(t, e) {
e.addRef();
n.spriteFrame = e;
cc.isValid(n.node, !0) ? n.sprite.spriteFrame = e : e.decRef();
});
};
o.prototype.setResults = function(e) {
var o = this, i = 0;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/ArenaTeamModel");
}).then(function(t) {
var n = t.ArenaTeamModel, r = n.getTeamInfo(), a = 0;
if (!cc.js.isEmptyObject(e) && r) {
var s = r.TeamMembers;
e.winners.forEach(function(t) {
for (var e = 0; e < s.length; e++) if (s[e].UniqueId == t) {
i++;
break;
}
});
}
e.rArr.forEach(function(t) {
a += t + 1;
});
var c = "ui/BattleResult/PvP3v3/br_" + (4 - i), p = n.getOppName();
o.opponentName.string = p;
o.btRound.string = a + "";
o.dmgPercent.string = h.getText([ 6000580, 6000579, 6000578, 6000577 ][i]);
o.title.string = i > 1 ? h.getText(10751).replace(/\[e\]/, h.getText(3 == i ? 10752 : 10753)) : h.getText(10772);
o.description.node.active = !1;
o.description.string = h.getText([ 6000590, 6000589, 6000588, 6000587 ][i]);
var u = o;
l.default.common.load(c + "", cc.SpriteFrame, function(t, e) {
if (t) cc.log("lack of this file: " + c + " errstack is " + t); else {
e.addRef();
u.spriteFrame = e;
cc.isValid(u.node, !0) ? u.sprite.spriteFrame = e : e.decRef();
}
});
});
};
o.prototype.setChatPKRewards = function() {
var t = "";
-1 == d.ChatVSFightModel.BattleResultflag && (this.awardLabel.string = ".");
var e = d.ChatVSFightModel.scoreArray;
if (e.length) {
var o = parseInt(e[1]) - parseInt(e[0]);
t = parseInt(e[1]) >= parseInt(e[0]) ? t + h.getText(4506) + "+" + o.toString() : t + h.getText(4506) + o.toString();
}
var i = d.ChatVSFightModel.ponitArray;
if (i.length) {
var n = parseInt(i[1]) - parseInt(i[0]);
if (0 != n) {
t += "                ";
t = parseInt(i[1]) >= parseInt(i[0]) ? t + h.getText(5064) + "+" + n.toString() : t + h.getText(5064) + n.toString();
}
}
if (e.length > 0) {
var r = parseInt(e[1]), a = u.getTable("fight_part");
for (var s in a) {
var l = a[s];
if (r >= parseInt(l.integral_down) && r < parseInt(l.integral_up)) {
Number(s);
break;
}
}
cc.log("-----------当前积分-------------" + e[1]);
var c = u.getChatPkScoreData(e[1]), p = h.getText(c.name) + "(" + e[1] + "/" + c.integral_up + ")";
this.lvLabel.string = p;
this.prg.progress = parseInt(e[1]) / parseInt(c.integral_up);
}
if (d.ChatVSFightModel.winTime >= 2) {
cc.log("-----------连胜次数-------------");
this.liansheng.active = !0;
this.timesTxt.string = "X" + d.ChatVSFightModel.winTime;
} else this.liansheng.active = !1;
"" == t && -1 == d.ChatVSFightModel.BattleResultflag && (t = ".");
this.awardLabel.string = t;
};
o.prototype.setWulinPKRewards = function() {
var e = this;
this.prg.node.active = !1;
this.lvLabel.node.active = !1;
var o = "";
Promise.resolve().then(function() {
return t("../../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
var i = t.WuLinAssemblyMgr.scoreArray;
if (i.length) {
var n = i[1] - i[0];
i[1] > i[0] ? o = o + h.getText(4506) + "+" + n.toString() : i[1] < i[0] && (o = o + h.getText(4506) + n.toString());
}
e.awardLabel.string = o;
});
};
o.prototype.onShowOff = function() {
this.winNode.active = !1;
this.showOff.active = !0;
};
o.prototype.onShareUIEvent = function() {
cc.sys.platform == cc.sys.WECHAT_GAME ? c.AdModel.share(null, null, this.win ? 1 : 2) : c.AdModel.shareRewardFunc();
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
d.ChatVSFightModel.BattleResultflag = -1;
l.default.prefabs.release("BattleResultUI/kuafuBattle", cc.Prefab);
a.MessageCenter.dispatch(p.EvName.OPEN_READYUI_EVENT);
};
r([ I(cc.Label) ], o.prototype, "title", void 0);
r([ I(cc.Label) ], o.prototype, "description", void 0);
r([ I(cc.Label) ], o.prototype, "btRound", void 0);
r([ I(cc.Label) ], o.prototype, "dmgPercent", void 0);
r([ I(cc.Label) ], o.prototype, "opponentName", void 0);
r([ I(cc.Label) ], o.prototype, "dmgLabel", void 0);
r([ I(cc.Sprite) ], o.prototype, "sprite", void 0);
r([ I(cc.Node) ], o.prototype, "winNode", void 0);
r([ I(cc.Node) ], o.prototype, "showOff", void 0);
r([ I(cc.Node) ], o.prototype, "liansheng", void 0);
r([ I(cc.Label) ], o.prototype, "awardLabel", void 0);
r([ I(cc.Label) ], o.prototype, "lvLabel", void 0);
r([ I(cc.ProgressBar) ], o.prototype, "prg", void 0);
r([ I(cc.Node) ], o.prototype, "shareBtn", void 0);
return r([ M ], o);
}(y.UIComponent);
o.KuafuResultMediator = E;
cc._RF.pop();
}, {
"../../../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../../../scripts3/model3/ArenaTeamModel": void 0,
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/GSceneMgr": "GSceneMgr",
"../../../models/AdModel": "AdModel",
"../../../models/ChatVSFightModel": "ChatVSFightModel",
"../../../models/CopyFightModel": "CopyFightModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/vos/PlayerInfo": "PlayerInfo",
"../../../utils/EvName": "EvName",
"../../uicomponents/Screenshot": "Screenshot",
"../../uicomponents/UIComponent": "UIComponent"
} ],