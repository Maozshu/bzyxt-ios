WBDmgRank: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2fdbfF7cttBc4W/t3y0iSm4", "WBDmgRank");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WBDmgRank = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../core/events/MessageCenter"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../../models/WorldBossModel"), p = t("../../utils/EvName"), h = t("../uicomponents/UIComponent"), u = t("../../models/RoleOtherInfo"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "worldBoss/DamageRank";
e.backBtn = null;
e.content = null;
e.rank = null;
e.playerRank = null;
e.rankList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("UINode/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.content = this.getPathByNode("UINode/Top/frame1/ScrollView/view/content");
this.rank = this.getPathByNode("rank");
this.playerRank = this.getPathByNode("UINode/Top/frame1/playerRank");
for (var e = 0; e < 9; e++) {
var o = this.getPathByNode("UINode/Top/frame2/rankList/rank" + (e + 1));
o.active = !1;
this.rankList.push(o);
}
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(p.EvName.ON_GET_WB_RANKLIST, this.onRankList, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(p.EvName.ON_GET_WB_RANKLIST, this.onRankList, this);
};
e.prototype.start = function() {
c.WorldBossModel.reqRankList();
};
e.prototype.onClick = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setRankData = function(t, e) {
for (var o = 0; o < t.length; ++o) {
var i = cc.instantiate(this.rank);
i.active = !0;
this.addRankInfo(i, t[o], 0, o + 1);
this.content.addChild(i);
}
this.addRankInfo(this.playerRank, e, 1);
};
e.prototype.setSchoolRank = function(t) {
t.sort(function(t, e) {
return parseFloat(t.damage) > parseFloat(e.damage) ? -1 : parseFloat(t.damage) < parseFloat(e.damage) ? 1 : 0;
});
for (var e = 0; e < t.length; ++e) {
var o = this.rankList[e];
o.active = !0;
this.addRankInfo(o, t[e], 2);
}
};
e.prototype.addRankInfo = function(t, e, o, i) {
void 0 === i && (i = 0);
for (var n = 0; n < 3; n++) {
var r = t.getChildByName("label" + (n + 1));
0 == n ? 0 == o ? r.getComponent(cc.Label).string = i.toString() : 1 == o ? e.rankNum <= 100 ? r.getComponent(cc.Label).string = e.rankNum : r.getComponent(cc.Label).string = a.getText(874) : r.getComponent(cc.Label).string = a.getSchool(e.school) : r.getComponent(cc.Label).string = 1 == n ? u.RoleOtherInfo.changeInputWordStr(e.roleName) : e.damage + "%";
}
};
e.prototype.onRankList = function(t, e) {
this.setRankData(e.rankList, e.myRank);
this.setSchoolRank(e.schoolList);
};
return r([ f ], e);
}(h.UIComponent);
o.WBDmgRank = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/WorldBossModel": "WorldBossModel",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],