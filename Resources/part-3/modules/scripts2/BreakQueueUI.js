BreakQueueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a4e1eYIl9LzYJX+bCaJfW0", "BreakQueueUI");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uiComSCript/ONHookUI"), l = t("../../../../scripts/models/HangUpModel"), p = t("../../../../scripts/models/UserModel"), h = t("../../../../scripts/models/SkillUpgradeModel"), d = t("../../../../scripts/models/WorldChatModel"), u = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/core/events/MessageCenter"), f = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/mgrs/BundleMgr"), v = t("../../../../scripts/mgrs/LayerMgr"), y = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../../scripts/utils/MadUtilsTS"), b = cc._decorator.ccclass, C = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t._isCounting = !1;
t.timestamp = 0;
t._state = -1;
t.timeLeft = 0;
t.breakNum = 0;
t.wife = !1;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.progressBar.active = !0;
this.labelTime.active = !0;
this.labelSuss.active = !0;
this.labelSkillName.active = !0;
this.labelLevel.active = !0;
this.labelSingleDes.active = !0;
this.spineNode.active = !1;
this.spineNode1.active = !1;
};
o.prototype.addEventListeners = function() {
e.prototype.addEventListeners.call(this);
g.MessageCenter.on(f.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
g.MessageCenter.on(f.EvName.GET_DOUBLE_BR_RESULT, this.onGetBrResultEvent, this);
g.MessageCenter.on(f.EvName.REFRESH_BREAK_STATE, this.onRefreshEvent, this);
g.MessageCenter.on(f.EvName.GET_BR_RESULT, this.onGetBrResultEvent, this);
};
o.prototype.removeEventListeners = function() {
e.prototype.removeEventListeners.call(this);
g.MessageCenter.off(f.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
g.MessageCenter.off(f.EvName.GET_DOUBLE_BR_RESULT, this.onGetBrResultEvent, this);
g.MessageCenter.off(f.EvName.REFRESH_BREAK_STATE, this.onRefreshEvent, this);
g.MessageCenter.off(f.EvName.GET_BR_RESULT, this.onGetBrResultEvent, this);
};
o.prototype.onGetBrResultEvent = function(t, e) {
this._isCounting = !1;
g.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_CLOSE);
var o = {
wife: this.wife,
data: e
};
m.default.prefabs.load("comUI/BreakEndUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
y.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
var s = i.addComponent("BreakEndUI");
s.setData(o);
s.setLabelTitle("");
});
};
o.prototype.onHookBgUICallBack = function() {
var t = "";
this.wife || (t = r.getText(500));
u.default.show(t, [ {
flag: 0,
name: r.getText(501)
}, {
flag: 1,
name: r.getText(333)
} ], function(t) {
0 == t && h.SkillUpgradeModel.reqQuitBreakQueue();
}, r.getText(499));
};
o.prototype.onRefreshEvent = function() {
this.refresh();
this._isCounting = !0;
};
o.prototype.start = function() {
this.data.hasOwnProperty("wife") && (this.wife = this.data.wife);
var t = this.wife ? [ 502, 6165, 33, 0, 0 ] : [ 1107, 6165, 33, 502, 0 ];
I.MadUtilsTS.isShowRogue() && t.push(6001909);
this.setBtns(t);
this.refresh();
this._isCounting = !0;
this.timestamp = Date.now();
};
o.prototype.setBtns = function(t) {
for (var e = 0; e < this.btns.length; e++) {
var o = this.btns[e];
if (t[e] > 0) {
o.getComponentInChildren(cc.Label).string = r.getText(t[e]);
o.active = !0;
}
}
};
o.prototype.onClick = function(e) {
var o = e.node.tag1;
switch (o) {
case 1:
this.wife ? this.onAccBtn() : h.SkillUpgradeModel.reqRefreshQueueData();
break;

case 2:
h.SkillUpgradeModel.startBreakQueue(!0, this.wife ? 2 : 1);
break;

case 3:
d.WorldChatModel.openChatUI();
break;

case 4:
this.onAccBtn();
break;

case 6:
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
});
break;

default:
cc.log("不应该存在的按钮" + o);
}
};
o.prototype.onAccBtn = function() {
var t = r.getText([ 504, 1229 ][this.wife ? 1 : 0]), e = r.getText(503), o = {
name: r.getText(7400),
flag: 0
}, i = {
name: r.getText(7392),
flag: 1
};
u.default.show(t, [ o, i ], function(t) {
var e = 0, o = h.SkillUpgradeModel.breakData;
if (0 == t) {
for (var i = 0; i < o.q.length; i++) if ((s = o.q[i]).id == o.qcs) {
e += s.lv + 1;
break;
}
} else for (i = 0; i < o.q.length; i++) {
for (var s = o.q[i], n = !1, a = 0; a < o.qfs.length; a++) if (o.qfs[a] == s.id) {
n = !0;
break;
}
n || (e += s.lv + 1);
}
var c = r.getText([ 7393, 7401 ][t]) + "\n";
c += r.getText(505) + ":" + e + r.getText(506);
var l = r.getText([ 7400, 7392 ][t]), p = {
name: r.getText(332),
flag: 0
}, d = {
name: r.getText(333),
flag: 1
};
u.default.show(c, [ p, d ], function(e) {
0 == e && h.SkillUpgradeModel.reqAccBreakQueue(t);
}, l);
}, e);
};
o.prototype.update = function() {
if (this._isCounting) {
var t = Date.now(), e = t - this.timestamp;
this.timestamp = t;
this.timeLeft = .001 * (1e3 * this.timeLeft - e);
if (this.timeLeft <= 0) {
this.timeLeft = 0;
this._isCounting = !1;
h.SkillUpgradeModel.reqRefreshQueueData();
}
this.updateClock();
}
};
o.prototype.updateClock = function() {
var t = Math.floor(this.timeLeft), e = Math.floor(t / 3600), o = Math.floor((t - 3600 * e) / 60), i = Math.floor(t % 60), s = o >= 10 ? o.toString() : "0" + o, n = i >= 10 ? i.toString() : "0" + i, a = e >= 10 ? e.toString() : "0" + e;
this.labelTime.getComponent(cc.Label).string = r.getText(255) + ": " + a + ":" + s + ":" + n;
var c = h.SkillUpgradeModel.breakData, l = c.cnt + (c.serverTime - c.cbt) / 1e3, p = (l - t) / l, d = this.progressBar.width;
this.progress.width = p * d;
};
o.prototype.refresh = function() {
if (this.wife) this.setState(2); else {
this.setState(0);
this.waterfall.active = !0;
}
this.breakNum = 100;
this.labelSuss.getComponent(cc.Label).string = r.getText(256) + ": 100%";
var t = h.SkillUpgradeModel.breakData;
t.hasOwnProperty("cnt") && (this.timeLeft = t.cnt);
this.updateClock();
this.initQueueView();
};
o.prototype.checkNullObj = function(t) {
for (var e in t) return !1;
return !0;
};
o.prototype.initQueueView = function() {
var t = h.SkillUpgradeModel.breakData;
if (!this.checkNullObj(t)) {
for (var e = t.q, o = t.qcs, i = 1, s = 0; s < e.length; s++) e[s].id == o && (i = e[s].lv);
var n = a.getItem(o, "skill");
this.labelSkillName.getComponent(cc.Label).string = r.getText(n.Name);
var c = a.getSkillLvData(i);
this.labelLevel.getComponent(cc.Label).string = r.getText(6121) + ":" + r.getText(c.SkillEvaluate);
}
};
o.prototype.setState = function(t) {
var e = "";
if (t != this._state) {
this._state = t;
switch (this._state) {
case 2:
this.labelSingleDes.getComponent(cc.Label).string = r.getText(1230);
e = "shuangxiu_chuang";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "shuangxiu_chuang");
break;

default:
e = 1 == p.UserModel.entity.sex ? "dazuo_girl" : "dazuo_boy";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + e, "yunqi");
var o = l.HangUpModel.actFriends, i = r.getText("775") + "\n\n";
if (o) for (var s in o) {
var n = Math.floor(.001 * o[s] / 60);
i += r.getText(776).replace(/\[1\]/g, s).replace(/\[2\]/g, n) + "\n";
}
this.labelSingleDes.getComponent(cc.Label).string = i;
}
}
};
return n([ b ], o);
}(c.ONHookUI);
o.default = C;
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
"../../../../scripts/models/HangUpModel": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],