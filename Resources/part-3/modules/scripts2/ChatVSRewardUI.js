ChatVSRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a84c2EsApdM84ehB25DqO5u", "ChatVSRewardUI");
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
o.ChatVSRewardUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/net/NetMgr"), p = t("../../../../scripts/net/HttpConst"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/mgrs/StoryDialogMgr"), g = t("../../../../scripts/mgrs/GSceneMgr"), f = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/BundleMgr"), v = t("./ChatTurntable"), y = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../../scripts/mgrs/LayerMgr"), b = cc._decorator, C = b.ccclass, _ = b.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.getBtn = null;
e.title = null;
e.speedArr = [];
e.limitArr = [];
e.loadingArr = [];
e.pointNum = null;
e.loadingBar = null;
e.pkTitle = null;
e.noReward = !0;
e.prefabName = "chats/BattlePoint";
return e;
}
e.prototype.start = function() {
l.NetMgr.http.sendRequest(p.HttpConst.GET_CHAT_PK_AWARD, {
roleID: h.RoleBaseInfo.roleID
});
this.loadingBar.totalLength = this.loadingBar.node.width;
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(p.HttpConst.GET_CHAT_PK_AWARD, this.onGetChatPKAwardCallback, this);
d.MessageCenter.on(p.HttpConst.RECEIVE_CHAT_PK_AWARD, this.onReciveChatPKAwardCallback, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(p.HttpConst.GET_CHAT_PK_AWARD, this.onGetChatPKAwardCallback, this);
d.MessageCenter.off(p.HttpConst.RECEIVE_CHAT_PK_AWARD, this.onReciveChatPKAwardCallback, this);
};
e.prototype.onGetChatPKAwardCallback = function(t, e) {
if (1 == e.eRet) {
var o = e.chatPkAward_show;
if (0 == o.coins[1] && 0 == o.potentials[1] && 0 == o.exp[1] && 0 == o.currency[1]) {
this.getBtn.node.color = cc.color(150, 150, 150, 255);
this.noReward = !0;
} else this.noReward = !1;
this.onGetAward(e);
}
};
e.prototype.onReciveChatPKAwardCallback = function(t, e) {
1 == e.eRet && this.onReceiveReward(e);
};
e.prototype.onGetAward = function(t) {
var e = r.getText(5061), o = r.getText(5062);
if (0 == t.rank && 0 == t.ranking) this.title.string = r.getText(5786); else {
var i = a.getItem(t.rank, "fight_part");
this.title.string = r.getText(5060).replace(/\[1\]/, r.getText(i.name)).replace(/\[2\]/, t.ranking);
}
for (var s = t.chatPkAward_show, n = r.getText(1574), c = [ s.coins, s.potentials, s.exp, s.currency ], l = [ t.maxPkAward[2], t.maxPkAward[0], t.maxPkAward[1], t.maxPkAward[3] ], p = 0; p < 4; p++) {
this.speedArr[p].string = e + parseInt(c[p][0]) + "/" + n;
this.limitArr[p].string = o + parseInt(c[p][1]) + "/" + parseInt(l[p]);
this.loadingArr[p].totalLength = this.loadingArr[p].node.width;
this.loadingArr[p].progress = 0 == l[p] ? 0 : c[p][1] / l[p];
}
var h = a.getConstByID(218);
this.pointNum.string = "(" + t.currentSportsPoint + "/" + h + ")";
this.loadingBar.progress = t.currentSportsPoint / h;
};
e.prototype.onReceiveReward = function(t) {
u.default.addShowRewardUI1(t.rewardArray, 0, {});
l.NetMgr.http.sendRequest(p.HttpConst.GET_CHAT_PK_AWARD, {
roleID: h.RoleBaseInfo.roleID
});
this.noReward = !0;
this.getBtn.node.color = cc.color(150, 150, 150, 255);
};
e.prototype.onGetBtn = function() {
7 != g.GSceneMgr.mode ? this.noReward || l.NetMgr.http.sendRequest(p.HttpConst.RECEIVE_CHAT_PK_AWARD, {
roleID: h.RoleBaseInfo.roleID
}) : f.default.show(r.getText(7649));
};
e.prototype.onTurnTableBtn = function() {
7 != g.GSceneMgr.mode ? m.default.prefabs.load("uispineAct/DDchoujiang", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent(v.ChatTurntable);
y.PopUpMgr.addPopUp(o, I.LayerMgr.popUpLayer);
}) : f.default.show(r.getText(7649));
};
e.prototype.onShopBtn = function() {
7 != g.GSceneMgr.mode ? m.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, I.LayerMgr.popUpLayer);
o.addComponent("ExchangeMainUI").setShopType(0, 12631);
}) : f.default.show(r.getText(7649));
};
e.prototype.onTipBtn = function() {
f.default.show(r.getText(5888));
};
e.prototype.onBackBtn = function() {
y.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Label) ], e.prototype, "getBtn", void 0);
n([ _(cc.Label) ], e.prototype, "title", void 0);
n([ _([ cc.Label ]) ], e.prototype, "speedArr", void 0);
n([ _([ cc.Label ]) ], e.prototype, "limitArr", void 0);
n([ _([ cc.ProgressBar ]) ], e.prototype, "loadingArr", void 0);
n([ _(cc.Label) ], e.prototype, "pointNum", void 0);
n([ _(cc.ProgressBar) ], e.prototype, "loadingBar", void 0);
n([ _(cc.Label) ], e.prototype, "pkTitle", void 0);
return n([ C ], e);
}(c.UIComponent);
o.ChatVSRewardUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/net/NetMgr": void 0,
"./ChatTurntable": "ChatTurntable"
} ],