ChildrenHangUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7816fJLPR1PJ5Rfb02Wvzcz", "ChildrenHangUpUI");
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
o.ChildrenHangUpUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uiComSCript/ONHookUI"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/ChildrenModel"), d = t("../../../scripts/models/FishingModel"), u = t("../../../scripts/models/StoreModel"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/models/WorldChatModel"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/gui/uicomponents/Alert"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.playId = 0;
e.timeState = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.playId = 0;
this.timeState = !0;
this.labelInfo.active = !0;
this.btns[0].active = !0;
this.btns[2].active = !0;
this.progressBar.active = !0;
this.labelSkillName.active = !0;
this.labelTime.active = !0;
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
l.MessageCenter.on(m.EvName.CHILD_PLAY_SUCCESS_EVENT, this.onChildPlayerSuccessEvent, this);
l.MessageCenter.on(m.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
l.MessageCenter.off(m.EvName.CHILD_PLAY_SUCCESS_EVENT, this.onChildPlayerSuccessEvent, this);
l.MessageCenter.off(m.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
};
e.prototype.start = function() {
this.playId = h.ChildrenModel.playType;
this.btns[0].getComponentInChildren(cc.Label).string = a.getText(502);
this.labelSkillName.getComponent(cc.Label).string = a.getText(2112);
this.labelSkillName.setPosition(cc.v3(this.labelSkillName.position.x, this.labelSkillName.position.y - 20));
var t = r.getConstByID(80), e = a.getText(2111).replace(/\[1\]/, t);
e = e.replace(/\[2\]/, a.getText([ 2, 41, 42, 44, 43 ][this.playId]));
this.labelInfo.getComponent(cc.Label).string = e;
this.labelInfo.setPosition(cc.v3(this.labelInfo.position.x, this.labelInfo.position.y - 140));
this.setCurretnTime();
var o = [ "shabao", "zhuayaling", "shabao", "xizao", "huahua" ][this.playId];
this.onChangeSpineNode("ui/uiSpine/" + o + "/" + o, 1, "Animation");
};
e.prototype.onClick = function(t) {
switch (t.node.tag1) {
case 1:
this.accSpdFinish();
break;

case 3:
f.WorldChatModel.openChatUI();
}
};
e.prototype.onChildPlayerSuccessEvent = function() {
l.MessageCenter.dispatch(m.EvName.ON_HOOK_BG_CLOSE);
d.FishingModel.getAutoHungData();
};
e.prototype.onHookBgUICallBack = function() {
v.default.show(a.getText(2114), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
if (0 == t) {
l.MessageCenter.dispatch(m.EvName.ON_HOOK_BG_CLOSE);
h.ChildrenModel.reqChildEndPlayGame(0);
}
});
};
e.prototype.accSpdFinish = function() {
var t = r.getConstByID(81);
v.default.show(a.getText(2115).replace(/\[1\]/, t), [ {
flag: 0,
name: a.getText("634")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && (g.RoleBaseInfo.gold >= t ? h.ChildrenModel.reqChildEndPlayGame(2) : u.StoreModel.openChargeList());
}, "", !1);
};
e.prototype.setCurretnTime = function() {
var t = h.ChildrenModel.beginTime, e = p.TimeMgr.getSTimestamp(), o = r.getConstByID(86), i = 6e4 * parseInt(o), s = e - t;
if (i > s) {
var n = i - s, c = Math.floor(.001 * n), l = Math.floor(c / 60), d = Math.floor(c % 60), u = (l >= 10 ? l.toString() : "0" + l) + ":" + (d >= 10 ? d.toString() : "0" + d), g = a.getText(2113).replace(/\[1\]/, u), f = h.ChildrenModel.getTalentData(), m = Math.round(100 / f.num) + Math.round(h.ChildrenModel.processNum);
m > 100 && (m = 100);
g = g.replace(/\[2\]/, m);
this.labelTime.getComponent(cc.Label).string = g;
var v = this.progressBar.width;
this.progress.width = s / i * v;
}
};
e.prototype.updateTime = function() {
var t = h.ChildrenModel.beginTime, e = p.TimeMgr.getSTimestamp(), o = r.getConstByID(86), i = 6e4 * parseInt(o), s = e - t;
if (i > s) {
var n = i - s, c = Math.floor(.001 * n), d = Math.floor(c / 60), u = Math.floor(c % 60), g = (d >= 10 ? d.toString() : "0" + d) + ":" + (u >= 10 ? u.toString() : "0" + u), f = a.getText(2113).replace(/\[1\]/, g), v = h.ChildrenModel.getTalentData(), y = Math.round(100 / v.num) + Math.round(h.ChildrenModel.processNum);
y > 100 && (y = 100);
f = f.replace(/\[2\]/, y);
this.labelTime.getComponent(cc.Label).string = f;
var I = this.progressBar.width;
this.progress.width = s / i * I;
} else {
l.MessageCenter.dispatch(m.EvName.ON_HOOK_BG_CLOSE);
if (this.timeState) {
this.timeState = !1;
h.ChildrenModel.reqChildEndPlayGame(1);
}
}
};
e.prototype.update = function() {
this.updateTime();
};
return n([ y ], e);
}(c.ONHookUI);
o.ChildrenHangUpUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/ONHookUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/FishingModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],