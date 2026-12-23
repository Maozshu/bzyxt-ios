TeamConfirmTip: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ce57bNkoOJLhrDog8cKxm/+", "TeamConfirmTip");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/resmgr/ResMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts2/ui/teamSystem/CheckOtherDressUI"), d = t("../../mgrs3/WuLinAssemblyMgr"), g = t("../../model3/ArenaTeamModel"), m = t("../../../scripts/gameconfigs/LangMgr"), f = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/mgrs/LayerMgr"), _ = cc._decorator, M = _.ccclass, C = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameArr = [];
e.tipsArr = [];
e.tipStr = null;
e.countDown = null;
e.barMask = null;
e.roles = [];
e.btns = [];
e.bTitles = [];
e.title = null;
e.maxWidth = 0;
e.startT = 0;
e.prefabMap = {
bd: "wulinAssemblyBundle",
prefab: "TeamConfirmTip"
};
e.updateT = !0;
e.tipType = 0;
e.endT = 0;
e.ended = !1;
e.pos = -1;
e.teamInfo = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.teamInfo = g.ArenaTeamModel.getTeamInfo();
for (var e = 0; e < 3; e++) {
this.nameArr.push(this.getPathByNode("name_" + e).getComponent(cc.Label));
this.tipsArr.push(this.getPathByNode("checkmark_" + e));
var o = this.getPathByNode("role_" + e);
o.active = !1;
o.addComponent(u.CheckOtherDressUI);
this.roles.push(o);
}
this.tipStr = this.getPathByNode("readyTip");
this.title = this.getPathByNode("title");
this.countDown = this.getPathByNode("countdown").getComponent(cc.Label);
this.barMask = this.getPathByNode("bar/mask");
for (e = 0; e < 2; e++) {
var i = this.getPathByNode("btn_" + e);
this.addButtonListen(i, this, this.onClick, e, 1e3);
this.btns.push(i);
this.bTitles.push(this.getPathByNode("btnTitle_" + e));
}
this.maxWidth = this.barMask.parent.width;
this.pos = g.ArenaTeamModel.getMyPosInTeam();
};
e.prototype.start = function() {
var t = this;
this.startT = d.WuLinAssemblyMgr.getSTimestamp();
for (var e = this.teamInfo.TeamMembers, o = 0; o < e.length; o++) {
var i = e[o];
if (i && cc.js.isEmptyObject(i)) cc.error(o + "号位置没有数据？"); else {
var s = this.roles[o].getComponent(u.CheckOtherDressUI);
this.roles[o].active = !0;
s.setDressData(JSON.parse(i.LookFace));
this.nameArr[o].string = i.FullName;
this.tipsArr[o].active = i.UniqueId == this.teamInfo.TeamLeaderId;
}
}
this.title.getComponent(cc.Label).string = m.getText(1 == this.tipType ? 8969 : 6000238);
this.refresh(this.data);
2 == this.tipType && y.default.wulinBundle.load("arenaTeam/ArenaTMatchUI", cc.Prefab, function(e, o) {
cc.isValid(t.node, !0) || cc.assetManager.releaseAsset(o);
});
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(h.EvName.ARENA_T_TIP_UPDATE, this.onRefreshEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(h.EvName.ARENA_T_TIP_UPDATE, this.onRefreshEvent, this);
};
e.prototype.setAllBtns = function(t) {
this.btns.forEach(function(e) {
e.active = t;
});
this.bTitles.forEach(function(e) {
e.active = t;
});
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this, i = e.WuLinTeamRingInfo;
this.refresh(i);
if (2 == e.UpdateType) {
if (1 == i.RingType) this.scheduleOnce(function() {
if (4 == e.Reason) {
f.default.show(m.getText(6000250));
a.MessageCenter.dispatch(h.EvName.ARENA_T_REFRESH_TEAM_INFO);
}
p.PopUpMgr.removePopUp(o.node);
}, 1); else if (2 == i.RingType) if (4 == e.Reason) {
var s = new Promise(function(t) {
o.scheduleOnce(function() {
t();
}, 1);
}), n = new Promise(function(t) {
y.default.wulinBundle.load("arenaTeam/ArenaTMatchUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t(i);
});
});
Promise.all([ s, n ]).then(function(t) {
var e = r(t, 2), i = (e[0], e[1]);
p.PopUpMgr.removePopUp(o.node);
a.MessageCenter.dispatch(h.EvName.ARENA_T_SHOW_PAGE, "close");
i.addComponent("ArenaTMatchUI");
p.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
});
} else this.scheduleOnce(function() {
p.PopUpMgr.removePopUp(o.node);
}, 1);
for (var c = "", l = "", u = 0; u < i.RingAnswerList.length; u++) if (0 == i.RingAnswerList[u]) l += " " + this.teamInfo.TeamMembers[u].FullName; else if (2 == i.RingAnswerList[u]) {
l = "";
c = this.teamInfo.TeamMembers[u].FullName + "拒绝了";
break;
}
l.length > 0 ? c = m.getText(6000240).replace(/\[1\]/, l) : 0 == c.length && (c = m.getText(6000241));
this.tipStr.getComponent(cc.Label).string = c;
}
};
e.prototype.refresh = function(t) {
this.endT = d.WuLinAssemblyMgr.getSTimestamp() + 1e3 * t.RingDeadline;
for (var e = 0; e < 3; e++) {
var o = t.RingAnswerList[e];
this.showAccept(e, o);
if (2 == o) {
this.setAllBtns(!1);
break;
}
e == this.pos && this.setAllBtns(0 == o);
}
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
g.ArenaTeamModel.reqRespond(0 == e);
};
e.prototype.setData = function(t) {
this.tipType = t.RingType;
this.data = t;
};
e.prototype.update = function() {
if (this.updateT) {
var t = d.WuLinAssemblyMgr.getSTimestamp(), e = (t - this.startT) / (this.endT - this.startT);
this.barMask.width = this.maxWidth * (1 - e);
var o = "" + m.getText(4286) + Math.floor((this.endT - t) / 1e3);
this.countDown.string != o && (this.countDown.string = o);
}
};
e.prototype.showAccept = function(t, e) {
var o = this.tipsArr[t], i = e > 0;
if (i) {
var s = 1 == e ? "B_round_Y" : "B_round_N2";
o.getComponent(cc.Sprite).spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame(s);
}
o.active = i;
};
return n([ M ], e);
}(l.UIComponent));
o.default = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts2/ui/teamSystem/CheckOtherDressUI": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],