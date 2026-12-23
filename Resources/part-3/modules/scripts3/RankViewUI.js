RankViewUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "395daNZs6ZKRKayhVPLd7cx", "RankViewUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), h = t("../../model3/WuLinAssemblyModel"), u = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/models/vos/RoleBaseInfo"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rankPage = null;
e.showPage = null;
e.timeLabel = null;
e.roleCoat_0 = null;
e.roleCoat_1 = null;
e.talk_0 = null;
e.talk_1 = null;
e.roleName = null;
e.cancleBtn = null;
e.secondSpr = null;
e.player = null;
e.sprs = [];
e.timeLog = 0;
e.delayItem = null;
e.countDown = 0;
e.readyData = null;
e.readyT = 6;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.rankPage = this.getPathByNode("RankingPage");
this.showPage = this.getPathByNode("FinishPage");
this.timeLabel = this.getPathByNode("RankingPage/time").getComponent(cc.Label);
this.roleCoat_0 = this.getPathByNode("FinishPage/PlayerFace");
this.roleCoat_1 = this.getPathByNode("FinishPage/otherFace");
this.talk_0 = this.getPathByNode("FinishPage/talk1");
this.talk_1 = this.getPathByNode("FinishPage/talk2");
this.roleCoat_0.getComponent("RoleDressUI").setDressData({}, 0, 0);
this.roleName = this.getPathByNode("FinishPage/otherFace").getComponent(cc.Label);
this.secondSpr = this.getPathByNode("FinishPage/title/s").getComponent(cc.Sprite);
this.cancleBtn = this.getPathByNode("RankingPage/cancleBtn");
this.addButtonListen(this.cancleBtn, this, this.onCancleBtn);
this.player = cc.instantiate(u.default.prefabs.get("Player", cc.Prefab));
var o = this.player.addComponent("PlayerAvatar");
this.getPathByNode("RankingPage/p").addChild(this.player);
o.refreshLook(d.RoleOtherInfo.getRoleCoatBaseData(), !0, "dazuo");
u.default.wulinBundle.load([ "wulin/s_0", "wulin/s_1", "wulin/s_2", "wulin/s_3", "wulin/s_4", "wulin/s_5" ], cc.SpriteFrame, function(t, o) {
if (t) cc.log(t); else {
e.sprs = o;
e.init();
}
});
};
e.prototype.start = function() {
this.timeLog = Date.now();
this.readyData && (this.showPage.opacity = 0);
};
e.prototype.init = function() {
if (this.readyData) {
this.countDown = this.readyData.AfterSecondsBattleBegin;
this.readyT = this.readyData.AfterSecondsBattleBegin;
this.showMatchResult(this.readyData.target);
} else this.delayItem = this.scheduleOnce(function() {
h.WuLinAssemblyModel.reqStartMatching();
}, 5);
this.roleCoat_0.getChildByName("name").getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(g.RoleBaseInfo.userName);
};
e.prototype.setData = function(t) {
this.readyData = t;
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.ARENA_MATCH_BEGIN, this.onMatchStart, this);
a.MessageCenter.on(l.EvName.ARENA_MATCH_ENDED, this.onMatchingEnded, this);
a.MessageCenter.on(l.EvName.ARENA_MATCH_CANCLED, this.onMatchCancled, this);
a.MessageCenter.on(l.EvName.NET_WORK_CLOSED, this.onNetClosed, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.ARENA_MATCH_BEGIN, this.onMatchStart, this);
a.MessageCenter.off(l.EvName.ARENA_MATCH_ENDED, this.onMatchingEnded, this);
a.MessageCenter.off(l.EvName.ARENA_MATCH_CANCLED, this.onMatchCancled, this);
a.MessageCenter.off(l.EvName.NET_WORK_CLOSED, this.onNetClosed, this);
};
e.prototype.onNetClosed = function() {
h.WuLinAssemblyModel.reqCancleMatching();
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCancleBtn = function() {
h.WuLinAssemblyModel.reqCancleMatching();
};
e.prototype.onMatchStart = function() {};
e.prototype.onMatchCancled = function() {
this.delayItem && this.unschedule(this.delayItem);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onMatchingEnded = function(t, e) {
if (e) {
var o = e.target;
this.countDown = e.AfterSecondsBattleBegin;
this.readyT = e.AfterSecondsBattleBegin;
this.showMatchResult(o);
} else {
c.PopUpMgr.removePopUp(this.node);
cc.log("Errors happened to arena matching. Please wait a moment.");
}
};
e.prototype.showMatchResult = function(t) {
var e = this;
this.showPage.opacity = 0;
this.roleCoat_0.x = -this.node.width / 2;
this.roleCoat_1.x = this.node.width / 2;
this.rankPage.active = !1;
this.timeLog = Date.now();
this.roleCoat_1.getChildByName("name").getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(t.roleName);
this.scheduleOnce(function() {
e.showPage.opacity = 255;
var o = t.roleName;
e.moveAction(e.roleCoat_0, -e.node.width / 2 + e.roleCoat_0.width);
e.moveAction(e.roleCoat_1, e.node.width / 2 - e.roleCoat_1.width, o);
}, .1);
this.scheduleOnce(function() {
e.talk_0.active = !0;
e.talk_1.active = !0;
var t = 9140;
e.talk_0.getChildByName("label").getComponent(cc.Label).string = r.getText(t);
t = 9141;
e.talk_1.getChildByName("label").getComponent(cc.Label).string = r.getText(t);
}, 1.1);
if (t.lookFace) {
t.lookFace = JSON.parse(t.lookFace);
this.cancleBtn.active = !1;
this.timeLabel.node.active = !1;
this.roleCoat_1.addComponent("CheckOtherDressUI").setDressData(t.lookFace);
}
};
e.prototype.getRandomStr = function(t) {
void 0 === t && (t = 0);
for (var e = [ 9140, 9141 ]; ;) {
var o = e[Math.floor(3 * Math.random())];
if (o != t) {
t = o;
break;
}
}
return t;
};
e.prototype.moveAction = function(t, e) {
cc.tween(t).to(1, {
x: e
}).call(function() {}).start();
};
e.prototype.update = function() {
if (this.timeLog > 0 && this.rankPage.active) {
var t = Math.floor((Date.now() - this.timeLog) / 1e3), e = Math.floor(t / 60), o = t - 60 * e, i = r.getText(8983).replace(/\[1\]/, (e >= 10 ? e : "0" + e) + ":" + (o >= 10 ? o : "0" + o));
this.timeLabel.string != i && (this.timeLabel.string = i);
}
if (this.countDown > 0 && this.sprs.length > 0) {
var s = this.readyT - Math.ceil((Date.now() - this.timeLog) / 1e3);
s = s < 0 ? 0 : s;
if (this.countDown != s) {
this.countDown = s;
cc.log("倒计时" + s + "秒");
this.secondSpr.spriteFrame = this.sprs[s];
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
u.default.wulinBundle.release("arenaMatchUI/RankViewUI", cc.Prefab);
};
return n([ f ], e);
}(p.UIComponent));
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/WuLinAssemblyModel": "WuLinAssemblyModel"
} ],