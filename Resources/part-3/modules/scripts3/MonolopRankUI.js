MonolopRankUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3c1ceC6quhE0ZY9Gzlo7vMP", "MonolopRankUI");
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
o.MonolopRankUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/gui/uicomponents/UISuperLayout"), h = t("../../../model3/MonopoModel"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../utils3/EvName3"), g = t("../../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/models/InventoryDB"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonolopRankUI"
};
e.content = null;
e.titleLabel = null;
e.timeLabel = null;
e.oneselfRankLabel = null;
e.oneselfNameLabel = null;
e.oneselfScoreLabel = null;
e.selectBtnAy = [];
e.selectBtnTag = 0;
e.rankListData = [];
e.endTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("bg/titles/scoreDes").getComponent(cc.Label);
this.timeLabel = this.getPathByNode("bg/time").getComponent(cc.Label);
var e = this.getPathByNode("UINode/btnTip");
this.addButtonListen(e, this, this.onClickTip);
var o = this.getPathByNode("UINode/btnBack");
this.addButtonListen(o, this, this.onClickBack);
this.oneselfRankLabel = this.getPathByNode("bg/oneItem/rank").getComponent(cc.Label);
this.oneselfNameLabel = this.getPathByNode("bg/oneItem/name").getComponent(cc.Label);
this.oneselfScoreLabel = this.getPathByNode("bg/oneItem/score").getComponent(cc.Label);
var i = this.getPathByNode("bg/btn1/bg1/bspr"), s = this.getPathByNode("bg/btn2/bg2/bspr");
this.selectBtnAy.push(i);
this.selectBtnAy.push(s);
this.addButtonListen(this.getPathByNode("bg/btn1"), this, this.onClickBtn, 2);
this.addButtonListen(this.getPathByNode("bg/btn2"), this, this.onClickBtn, 1);
};
e.prototype.start = function() {
cc.log("MonolopRankUI start");
h.MonopoModel.reqMonolopRank(2);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName3.GET_MONOLOP_RANK_EVENT, this.onMonolopRankCallBack, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName3.GET_MONOLOP_RANK_EVENT, this.onMonolopRankCallBack, this);
};
e.prototype.onMonolopRankCallBack = function(t, e) {
this.rankListData = e.diceRankList;
this.content.getComponent(l.default).total(this.rankListData.length);
this.showRankData(e.selfdata);
e.hasOwnProperty("endTime") && (this.endTime = e.endTime);
};
e.prototype.showRankData = function(t) {
0 == t[0] || t[0] > 30 ? this.oneselfRankLabel.string = c.getText(8979) : this.oneselfRankLabel.string = t[0];
this.oneselfNameLabel.string = g.RoleBaseInfo.userName;
this.oneselfScoreLabel.string = t[1];
};
e.prototype.refreshItem = function(t, e) {
var o = this.rankListData[e];
if (o) {
t.active = !0;
t.getComponent("MonolopRankItem").setData(e, o);
}
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.selectBtnTag) {
this.selectBtnAy[0].active = 2 == e;
this.selectBtnAy[1].active = 1 == e;
this.selectBtnTag = e;
this.titleLabel.string = c.getText({
2: 6015444,
1: 6015445
}[e]);
h.MonopoModel.reqMonolopRank(e);
}
};
e.prototype.onClickTip = function() {
r.default.show(c.getText(6015446));
};
e.prototype.onClickBack = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.update = function() {
if (0 != this.endTime) {
var t = m.TimeMgr.getSTimestamp();
if (this.endTime >= t) {
var e = (this.endTime - t) / 1e3;
this.timeLabel.getComponent(cc.Label).string = e > 0 ? f.InventoryDB.getDayDurationTime(e) : "00:00:00";
}
}
};
n([ _(cc.Node) ], e.prototype, "content", void 0);
return n([ v ], e);
}(a.UIComponent);
o.MonolopRankUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InventoryDB": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"../../../utils3/EvName3": "EvName3"
} ],