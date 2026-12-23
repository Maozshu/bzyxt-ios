GoodEvilInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ab5bdxZ5rdH14cRpAERxSuk", "GoodEvilInfoUI");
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
o.GoodEvilInfoUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../gamescenes3/maputils3/GoodEvilUtil"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilChief/GoodEvilInfoUI";
e.btnBack = null;
e.time = null;
e.taskLabels = [];
e.contributionLabels = [];
e.scoreLabels = [];
e.record = null;
e.progressBar = null;
e.lvLayout = null;
e.lvItem = null;
e.myLvNode = null;
e.currentLv = null;
e.increase = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lvItem.removeFromParent(!1);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
for (var e = 1; e <= 4; e++) this.taskLabels.push(this.getPathByNode("bg/bg1/layout1/num" + e.toString()).getComponent(cc.Label));
for (e = 1; e <= 3; e++) this.contributionLabels.push(this.getPathByNode("bg/bg2/layout1/num" + e.toString()).getComponent(cc.Label));
for (e = 1; e <= 4; e++) this.scoreLabels.push(this.getPathByNode("bg/bg3/layout1/num" + e.toString()).getComponent(cc.Label));
this.record = this.getPathByNode("bg/record").getComponent(cc.Label);
this.currentLv = this.getPathByNode("bg/currentLv").getComponent(cc.Label);
this.increase = this.getPathByNode("bg/increase").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.setTime();
this.setTaskLabels();
this.setContributionLabels();
this.setScoreLabels();
this.record.string = a.getText(6001026).replace(/\[1\]/g, a.getSchool(c.RoleBaseInfo.goodEvilCamp));
this.setProgressBar();
var o = h.GoodEvilUtil.getPrestigeLv(this.data.prestige);
this.currentLv.string = a.getText(6001008).replace(/\[1\]/g, h.GoodEvilUtil.getPrestigeLvDes(o));
var i = l.getItem(o, "ge_popular");
this.increase.string = a.getText(6001009).replace(/\[1\]/g, i.contribution.toString() + "%");
};
e.prototype.getTableLength = function(t) {
var e = 0;
for (var o in t) e++;
return e;
};
e.prototype.getLvDis = function() {
var t = l.getTable("ge_popular"), e = this.getTableLength(t);
return this.progressBar.totalLength / (e - 1);
};
e.prototype.getLvX = function(t) {
return (t - 1) * this.getLvDis();
};
e.prototype.loadLvItems = function() {
this.lvLayout.removeAllChildren();
var t = l.getTable("ge_popular");
for (var e in t) {
var o = parseInt(e), i = t[e], s = cc.instantiate(this.lvItem);
this.lvLayout.addChild(s);
s.x = this.getLvX(o);
s.getChildByName("name").getComponent(cc.Label).string = h.GoodEvilUtil.getPrestigeLvDes(o);
s.getChildByName("num").getComponent(cc.Label).string = i.popular;
}
};
e.prototype.getProX = function() {
var t = h.GoodEvilUtil.getPrestigeLv(this.data.prestige), e = this.getLvX(t), o = 0;
if (t < h.GoodEvilUtil.getMaxPrestigeLv()) {
var i = l.getItem(t, "ge_popular"), s = l.getItem(t + 1, "ge_popular");
o = (this.data.prestige - i.popular) / (s.popular - i.popular) * this.getLvDis();
}
return e + o;
};
e.prototype.setProgressBar = function() {
var t = this.getProX();
this.progressBar.progress = t / this.progressBar.totalLength;
this.loadLvItems();
this.myLvNode.x = t;
this.myLvNode.getChildByName("num").getComponent(cc.Label).string = this.data.prestige.toString();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.lvItem.destroy();
};
e.prototype.setScoreLabels = function() {
this.scoreLabels[0].string = this.data.historyMaxScore.toString();
this.scoreLabels[1].string = this.data.curScore.toString();
this.scoreLabels[2].string = this.data.todayScore.toString();
this.scoreLabels[3].string = this.data.rankNum.toString();
};
e.prototype.setContributionLabels = function() {
this.contributionLabels[0].string = this.data.totalContribution.toString();
this.contributionLabels[1].string = this.data.avContribution.toString();
this.contributionLabels[2].string = this.data.curContribution.toString();
};
e.prototype.setTaskLabels = function() {
this.taskLabels[0].string = this.data.taskNum.toString() + "/" + this.data.maxTaskNum.toString();
this.taskLabels[1].string = this.data.totalTaskNum.toString();
this.taskLabels[2].string = this.data.totalReceiveNum.toString();
this.taskLabels[3].string = this.data.successRate.toString() + "%";
};
e.prototype.setTime = function() {
var t = new Date(this.data.joinTime), e = a.getText(6000997);
e = (e = (e = e.replace(/\[1\]/g, t.getFullYear().toString() + "." + (t.getMonth() + 1).toString() + "." + t.getDate().toString())).replace(/\[2\]/g, a.getSchool(c.RoleBaseInfo.goodEvilCamp))).replace(/\[3\]/g, this.data.joinDays.toString());
this.time.string = e;
};
e.prototype.onClickBack = function() {
p.PopUpMgr.removePopUp(this.node);
};
n([ g(cc.Node) ], e.prototype, "btnBack", void 0);
n([ g(cc.ProgressBar) ], e.prototype, "progressBar", void 0);
n([ g(cc.Node) ], e.prototype, "lvLayout", void 0);
n([ g(cc.Node) ], e.prototype, "lvItem", void 0);
n([ g(cc.Node) ], e.prototype, "myLvNode", void 0);
return n([ d ], e);
}(r.UIComponent);
o.GoodEvilInfoUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],