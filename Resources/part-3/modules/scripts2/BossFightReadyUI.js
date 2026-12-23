BossFightReadyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "605e0sCqQdPWKWUVAn1BuFp", "BossFightReadyUI");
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
o.BossFightReadyUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/models/CopyFightModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/ready";
e.countNum = 0;
e.roleText = [];
e.stateText = [];
e.frame1_b1 = null;
e.timeText = null;
e.frame1_b2 = null;
e.loadBar = null;
e.frame1_label = null;
e.playerAy = [];
e.txtMap = {};
e.listAy = [];
e.desLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.countNum = 0;
this.roleText = [];
this.stateText = [];
this.timeText = this.getPathByNode("frame1/label").getComponent(cc.Label);
this.frame1_b1 = this.getPathByNode("frame1/b1");
this.frame1_b2 = this.getPathByNode("frame1/b2");
this.frame1_label = this.getPathByNode("frame1/label");
this.addButtonListen(this.frame1_b1, this, this.onSelectCallBack, 1);
this.addButtonListen(this.frame1_b2, this, this.onSelectCallBack, 2);
this.loadBar = this.getPathByNode("frame1/progressBar").getComponent(cc.ProgressBar);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("frame1/player" + e);
this.roleText.push(o);
}
this.desLabel = this.getPathByNode("frame1/dest");
this.loadBar.totalLength = this.loadBar.node.width;
};
e.prototype.start = function() {
this.setBasUI();
};
e.prototype.setBasUI = function() {
for (var t = a.CopyTeamModel.myTeamAy, e = this.listAy, o = 0; o < t.length; o++) {
var i = {
RoleID: t[o].RoleId,
Ready: 0
};
this.roleText[o].active = !0;
this.roleText[o].getComponent(cc.Label).string = this.getRoleStateStr(i);
this.txtMap[t[o].RoleId] = this.roleText[o];
}
for (var s = 0; s < e.length; s++) {
this.roleText[s].active = !0;
this.roleText[s].getComponent(cc.Label).string = this.getRoleStateStr(e[s]);
this.txtMap[e[s].RoleID] = this.roleText[s];
this.readyFinishControl(e[s].RoleID);
}
};
e.prototype.setPlayerData = function(t) {
this.listAy = t;
};
e.prototype.getRoleStateStr = function(t) {
var e = a.CopyTeamModel.getMemberName(t.RoleID), o = "(" + p.getText("3386") + ")";
1 == t.Ready ? o = "(" + p.getText("3382") + ")√" : 2 == t.Ready && (o = "(" + p.getText("3373") + ")×");
return e + o;
};
e.prototype.update = function(t) {
var e = a.CopyTeamModel.challengeTime;
this.countNum += t;
if (this.countNum <= e) {
this.loadBar.progress = this.countNum / e;
this.timeText.string = p.getText(4286) + Math.floor(e - this.countNum).toString();
} else {
this.frame1_label.active = !1;
this.loadBar.progress = 1;
}
};
e.prototype.onSelectCallBack = function(t) {
var e = t.node.tag1;
c.CopyFightModel.reqOpenBossFight(e);
2 == e ? l.PopUpMgr.removePopUp(this.node) : this.readyFinishControl(u.RoleBaseInfo.roleID);
};
e.prototype.onBossReadyCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o].RoleID;
this.txtMap.hasOwnProperty(i) && (this.txtMap[i].getComponent(cc.Label).string = this.getRoleStateStr(e[o]));
this.readyFinishControl(i);
}
};
e.prototype.readyFinishControl = function(t) {
if (t == u.RoleBaseInfo.roleID) {
this.frame1_b1.active = !1;
this.frame1_b2.active = !1;
this.desLabel.active = !0;
}
};
e.prototype.onBossReadyOverCallBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.BOSS_READY_FIGHT_EVENT, this.onBossReadyCallBack, this);
h.MessageCenter.on(d.EvName.BOSS_READY_FINISH_EVENT, this.onBossReadyOverCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.BOSS_READY_FIGHT_EVENT, this.onBossReadyCallBack, this);
h.MessageCenter.off(d.EvName.BOSS_READY_FINISH_EVENT, this.onBossReadyOverCallBack, this);
};
return n([ g ], e);
}(r.UIComponent);
o.BossFightReadyUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],