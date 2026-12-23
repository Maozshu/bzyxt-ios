ArenaTFinalUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "739f21eeTpEEpVdM5zg2p2m", "ArenaTFinalUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), p = t("../../mgrs3/WuLinAssemblyMgr"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.team_0 = [];
e.team_1 = [];
e.winTeam = [];
e.container = null;
e.strs = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.container = this.getPathByNode("winner");
for (var e = 0; e < 3; e++) {
var o = this.container.getChildByName("member_" + e);
this.winTeam.push(o);
}
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(c.EvName.GET_ELIMINATION_INFO_EVENT, this.onGetWinnerData, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(c.EvName.GET_ELIMINATION_INFO_EVENT, this.onGetWinnerData, this);
};
e.prototype.start = function() {
this.doTest();
};
e.prototype.onGetWinnerData = function() {};
e.prototype.showTopTwo = function(t) {
this.team_0 = this.winTeam;
for (var e = cc.instantiate(this.container), o = 0; o < 3; o++) this.team_1.push(e.getChildByName("member_" + o));
this.showTeamMembers(t[0], this.team_0);
this.showTeamMembers(t[1], this.team_1);
e.setPosition(0, 0, 0);
this.container.setPosition(0, 0, 0);
};
e.prototype.showWinner = function(t) {
this.showTeamMembers(t[0], this.winTeam);
this.container.setPosition(0, 0);
};
e.prototype.showTeamMembers = function(t, e) {
for (var o = 0; o < t.length; o++) {
var i = t[o], s = e[o].getChildByName("emptySpr");
if (i) {
var n = e[o].getComponent("CheckOtherDressUI");
n || (n = e[o].addComponent("CheckOtherDressUI"));
n.setDressData(i);
}
s.active = !!i;
}
};
e.prototype.doTest = function() {
for (var t = p.WuLinAssemblyMgr.getLookFaceStr(), e = [], o = 0; o < 2; o++) {
e.push([]);
for (var i = 0; i < 3; i++) e[o].push(t);
}
this.showTopTwo(e);
};
return n([ h ], e);
}(r.UIComponent));
o.default = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],