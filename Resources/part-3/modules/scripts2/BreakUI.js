BreakUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fbd0cKj9A9FK7WTrq4psQQl", "BreakUI");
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
o.BreakUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gui/uiComSCript/ONHookUI"), l = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/mgrs/BundleMgr"), d = t("../../../../scripts/models/FishingModel"), u = t("../../../../scripts/models/HangUpModel"), g = t("../../../../scripts/models/SkillUpgradeModel"), f = t("../../../../scripts/models/UserModel"), m = t("../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../../scripts/models/WorldChatModel"), y = t("../../../../scripts/utils/EvName"), I = t("../../../../scripts/gui/uicomponents/Alert"), b = t("../../../../scripts/mgrs/TimeMgr"), C = t("../../../../scripts/mgrs/LayerMgr"), _ = t("../../../../scripts/models/RoleOtherInfo"), M = t("../../../../scripts/utils/MadUtilsTS"), B = t("../../../../scripts/models/CrossServiceModel"), N = cc._decorator.ccclass, S = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t._isCounting = !1;
t.timestamp = 0;
t._state = -1;
t.timeLeft = 0;
t.breakNum = 0;
t.wife = !1;
t.cState = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.labelTime.active = !0;
this.labelSingleDes.active = !0;
this.progressBar.active = !0;
this.labelSkillName.active = !0;
this.labelLevel.active = !0;
this.labelSuss.active = !0;
var t = this.getPathByNode("DownNode/woodLay/toggle");
this.addButtonListen(t, this, this.onToggleWoodLay);
};
o.prototype.addEventListeners = function() {
e.prototype.addEventListeners.call(this);
l.MessageCenter.on(y.EvName.CANCEL_BR_RET, this.onCancelBrRetEvent, this);
l.MessageCenter.on(y.EvName.GET_BR_RESULT, this.onGetBrResultEvent, this);
l.MessageCenter.on(y.EvName.GET_FRIEND_LIST, this.onGetFriendListEvent, this);
l.MessageCenter.on(y.EvName.REFRESH_BREAK_STATE, this.onRefreshBreakStateEvent, this);
l.MessageCenter.on(y.EvName.GET_DOUBLE_BR_RESULT, this.onDoubleBrResultEvent, this);
l.MessageCenter.on(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.on(y.EvName.REFRESH_BREAK_RATE_EVENT, this.onShowUpgrade, this);
l.MessageCenter.on(y.EvName.ON_HOOK_WOOD_STATE_CHANGE, this.onWoodStateChange, this);
};
o.prototype.removeEventListeners = function() {
e.prototype.removeEventListeners.call(this);
l.MessageCenter.off(y.EvName.CANCEL_BR_RET, this.onCancelBrRetEvent, this);
l.MessageCenter.off(y.EvName.GET_BR_RESULT, this.onGetBrResultEvent, this);
l.MessageCenter.off(y.EvName.GET_FRIEND_LIST, this.onGetFriendListEvent, this);
l.MessageCenter.off(y.EvName.REFRESH_BREAK_STATE, this.onRefreshBreakStateEvent, this);
l.MessageCenter.off(y.EvName.GET_DOUBLE_BR_RESULT, this.onDoubleBrResultEvent, this);
l.MessageCenter.off(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.off(y.EvName.REFRESH_BREAK_RATE_EVENT, this.onShowUpgrade, this);
l.MessageCenter.off(y.EvName.ON_HOOK_WOOD_STATE_CHANGE, this.onWoodStateChange, this);
};
o.prototype.start = function() {
this.data.hasOwnProperty("wife") && (this.wife = this.data.wife);
this.woodLay.active = u.HangUpModel.isDouble && !this.wife;
this.refresh();
this._isCounting = !0;
this.timestamp = b.TimeMgr.getSTimestamp();
var t = r.getItem(u.HangUpModel.id, "skill");
this.labelSkillName.getComponent(cc.Label).string = a.getText(t.Name);
var e = r.getItem(u.HangUpModel.lv, "level");
this.labelLevel.getComponent(cc.Label).string = a.getText(6121) + ":" + a.getText(e.SkillEvaluate);
this.setButton();
};
o.prototype.setButton = function() {
for (var t = [ 1107, 502, 33, 262, 80 ], e = 0; e < t.length; e++) {
this.btns[e].getComponentInChildren(cc.Label).string = a.getText(t[e]);
if (3 == e && u.HangUpModel.isDouble) this.btns[e].active = !1; else {
this.btns[e].active = !0;
if (this.wife) if (e > 2) this.btns[e].active = !1; else if (0 == e) {
this.changButtonTag(this.btns[e], 2);
this.btns[e].getComponentInChildren(cc.Label).string = a.getText(502);
} else 1 == e && (this.btns[e].active = !1); else if (1 == e) this.btns[e].active = !1; else if (4 == e) {
this.changButtonTag(this.btns[e], 2);
this.btns[e].getComponentInChildren(cc.Label).string = a.getText(502);
}
}
}
if (M.MadUtilsTS.isShowRogue()) {
this.btns[5].getComponentInChildren(cc.Label).string = a.getText(6001909);
this.btns[5].active = !0;
}
this.btns[6].active = !u.HangUpModel.isDouble && !this.wife;
};
o.prototype.onClick = function(e) {
switch (e.node.tag1) {
case 1:
if (g.SkillUpgradeModel.breakType > 0) g.SkillUpgradeModel.reqRefreshQueueData(); else {
this.cState = 0;
u.HangUpModel.checkBreak();
}
break;

case 2:
if (this.needCheck()) {
this.cState = 2;
u.HangUpModel.checkBreak();
} else this.acc();
break;

case 3:
v.WorldChatModel.openChatUI();
break;

case 4:
if (g.SkillUpgradeModel.breakType <= 0) {
this.cState = 4;
u.HangUpModel.checkBreak();
}
break;

case 5:
l.MessageCenter.dispatch(y.EvName.SHOW_SWORN_UI);
break;

case 6:
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
});
break;

case 7:
v.WorldChatModel.reqOpenChatChannel("DoubleMajorChannel");
B.CrossServiceModel.reqChangeWorldServer();
}
};
o.prototype.acc = function() {
var t = this, e = a.getText(504) + "\n";
this.wife && (e = a.getText(1229) + "\n");
e += a.getText(505) + ":" + (u.HangUpModel.lv + 1) * r.getConstByID("39") + a.getText(506);
I.default.show(e, [ {
flag: 0,
name: a.getText(332)
}, {
flag: 1,
name: a.getText(333)
} ], function(e) {
0 == e && (t.wife ? u.HangUpModel.reqEndWifeBreak(2) : u.HangUpModel.reqInstantFinish());
}, a.getText(503));
};
o.prototype.close = function() {
var t = this, e = a.getText(500);
this.wife && (e = "");
I.default.show(e, [ {
flag: 0,
name: a.getText(501)
}, {
flag: 1,
name: a.getText(502)
} ], function(e) {
if (0 == e) t.wife ? u.HangUpModel.reqEndWifeBreak(0) : u.HangUpModel.requestBreak(u.HangUpModel.id, u.HangUpModel.lv, !0); else {
var o = a.getText(504) + "\n";
t.wife && (o = a.getText(1229) + "\n");
o += a.getText(505) + ":" + (u.HangUpModel.lv + 1) * r.getConstByID("39") + a.getText(506);
I.default.show(o, [ {
flag: 0,
name: a.getText(332)
}, {
flag: 1,
name: a.getText(333)
} ], function(e) {
0 == e && (t.wife ? u.HangUpModel.reqEndWifeBreak(2) : u.HangUpModel.reqInstantFinish());
}, a.getText(503));
}
}, a.getText(499));
};
o.prototype.onSelectBrFriend = function(t) {
u.HangUpModel.requestDouble(t);
};
o.prototype.onCancelBrRetEvent = function() {
l.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_CLOSE);
d.FishingModel.getAutoHungData();
};
o.prototype.onGetBrResultEvent = function(t, e) {
this._isCounting = !1;
l.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_CLOSE);
var o = {
wife: this.wife,
data: e
};
h.default.prefabs.load("comUI/BreakEndUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
p.PopUpMgr.addPopUp(i, C.LayerMgr.popUpLayer);
var s = i.addComponent("BreakEndUI");
s.setData(o);
s.setLabelTitle("");
});
};
o.prototype.onGetFriendListEvent = function(t, e) {
if (e && e.length > 0) {
for (var o = [], i = 0; i < e.length; ++i) {
var s = {};
s.id = e[i][0];
s.name = _.RoleOtherInfo.changeInputWordStr(e[i][1]);
s.school = e[i][2];
s.lv = e[i][3];
s.bonus = e[i][4];
o.push(s);
}
var n = {
type: 3,
datas: o
};
g.SkillUpgradeModel.showListUI(n);
} else I.default.show(a.getText(260));
};
o.prototype.onRefreshBreakStateEvent = function() {
switch (this.cState) {
case 1:
this.close();
break;

case 2:
this.acc();
break;

case 4:
u.HangUpModel.requestBrFriendList();
}
this.cState = 0;
this.refresh();
};
o.prototype.onDoubleBrResultEvent = function(t, e) {
l.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_CLOSE);
var o = {
wife: this.wife,
data: e
};
h.default.prefabs.load("comUI/BreakEndUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
p.PopUpMgr.addPopUp(i, C.LayerMgr.popUpLayer);
var s = i.addComponent("BreakEndUI");
s.setData(o);
s.setLabelTitle("");
});
};
o.prototype.onUpLv = function() {
var t = this;
h.default.prefabs.load("comUI/tanchuang/TupoItem", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, C.LayerMgr.popUpLayer);
i.addComponent("AddBreakRateUI").setData({
breakNum: t.breakNum,
itemId: 7602
});
});
};
o.prototype.onShowUpgrade = function(t, e) {
this.breakNum = parseInt(this.breakNum + e);
this.breakNum >= 100 && (this.breakNum = 100);
this.labelSuss.getComponent(cc.Label).string = a.getText(256) + ": " + this.breakNum + "%";
this.upButton.active = this.breakNum < 100;
I.default.show(a.getText(5959).replace(/\[1\]/, this.breakNum));
};
o.prototype.onToggleWoodLay = function() {
u.HangUpModel.reqHookWoodStateCh();
};
o.prototype.onWoodStateChange = function() {
this.wCheckmark.active = !this.wCheckmark.active;
};
o.prototype.onHookBgUICallBack = function() {
if (this.needCheck()) {
this.cState = 1;
u.HangUpModel.checkBreak(null);
} else this.close();
};
o.prototype.refresh = function() {
var t = !1;
if (u.HangUpModel.isDouble) this.wife ? this.setState(2) : this.setState(1); else if (this.wife) this.setState(2); else {
this.setState(0);
t = !0;
}
this.woodLay.active = u.HangUpModel.isDouble && !this.wife;
this.wCheckmark.active = u.HangUpModel.woodState > 0;
this.waterfall.active = t;
var e = r.getItem(u.HangUpModel.lv, "level");
if (e) {
var o = u.HangUpModel.breakBonus + u.HangUpModel.itemBreakAdditionNum;
this.wife || (o += e ? e.Success : 0);
this.setButton();
o > 100 && (o = 100);
this.breakNum = o;
if (cc.isValid(this.labelSuss, !0)) {
this.labelSuss.getComponent(cc.Label).string = a.getText(256) + ": " + o + "%";
this.upButton.active = this.breakNum < 100;
}
this.timeLeft = u.HangUpModel.timeRemaining;
this._isCounting = this.timeLeft > 0;
this.updateClock();
} else I.default.show("invalid level: " + u.HangUpModel.lv);
};
o.prototype.updateClock = function() {
var t = Math.floor(this.timeLeft / 3600), e = Math.floor((this.timeLeft - 3600 * t) / 60), o = Math.floor(this.timeLeft % 60), i = e >= 10 ? e.toString() : "0" + e, s = o >= 10 ? o.toString() : "0" + o, n = t >= 10 ? t.toString() : "0" + t, r = 0;
if (cc.isValid(this.labelTime, !0) && this.timeLeft > 0) {
this.labelTime.getComponent(cc.Label).string = a.getText(255) + ": " + n + ":" + i + ":" + s;
r = (u.HangUpModel.totalTime - this.timeLeft) / u.HangUpModel.totalTime;
}
if (cc.isValid(this.progressBar, !0)) {
var c = this.progressBar.width;
this.progress.width = r * c;
}
};
o.prototype.setState = function(t) {
var e = "";
if (t != this._state) {
this._state = t;
switch (this._state) {
case 1:
var o = a.getText(264);
o = u.HangUpModel.starter == m.RoleBaseInfo.userName ? o.replace(/\[1\]/g, a.getText("10562")).replace(/\[2\]/g, u.HangUpModel.friend) : o.replace(/\[1\]/g, u.HangUpModel.friend).replace(/\[2\]/g, a.getText("10562"));
var i = f.UserModel.entity.sex, s = u.HangUpModel.friendSex;
if (0 == i && 0 == s || 0 == i && 2 == s || 2 == i && 0 == s || 2 == i && 2 == s) {
e = "shuangxiu_cao";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "shuangxiu2_cao");
} else if (1 == i && 1 == s) {
e = "shuangxiu_cao";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "shuangxiu3_cao");
} else {
e = "shuangxiu_cao";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "shuangxiu_cao");
}
cc.isValid(this.labelSingleDes, !0) && (this.labelSingleDes.getComponent(cc.Label).string = o);
break;

case 2:
cc.isValid(this.labelSingleDes, !0) && (this.labelSingleDes.getComponent(cc.Label).string = a.getText(1230));
e = "shuangxiu_chuang";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "shuangxiu_chuang");
break;

default:
e = 1 == f.UserModel.entity.sex ? "dazuo_girl" : "dazuo_boy";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "yunqi");
var n = u.HangUpModel.actFriends, r = a.getText("775") + "\n\n";
if (n) for (var c in n) {
var l = Math.floor(.001 * n[c] / 60);
r += a.getText(776).replace(/\[1\]/g, c).replace(/\[2\]/g, l) + "\n";
}
cc.isValid(this.labelSingleDes, !0) && (this.labelSingleDes.getComponent(cc.Label).string = r);
}
}
};
o.prototype.update = function() {
if (this._isCounting) {
var t = b.TimeMgr.getSTimestamp(), e = .001 * (t - this.timestamp);
this.timestamp = t;
this.timeLeft -= e;
if (this.timeLeft <= 0) {
this.timeLeft = 0;
this._isCounting = !1;
if (this.wife) u.HangUpModel.reqEndWifeBreak(1); else {
this.cState = 0;
u.HangUpModel.checkBreak();
}
}
this.updateClock();
}
};
o.prototype.needCheck = function() {
return g.SkillUpgradeModel.breakType <= 0 && !this.wife;
};
o.prototype.onDestroy = function() {
this._isCounting = !1;
e.prototype.onDestroy.call(this);
};
return n([ N ], o);
}(c.ONHookUI);
o.BreakUI = S;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/ONHookUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/CrossServiceModel": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/HangUpModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],