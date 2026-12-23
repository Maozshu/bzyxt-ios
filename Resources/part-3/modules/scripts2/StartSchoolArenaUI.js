StartSchoolArenaUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3a6704RIMZOwJKr2EGV9Krf", "StartSchoolArenaUI");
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
o.StartSchoolArenaUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SchoolModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/ChallengeCount";
e.startBtn = null;
e.titleLabel = null;
e.titleTime = null;
e.tips = null;
e.queueCountLabele = null;
e.countdown = -1;
e.roleConfirm = 0;
e.isStart = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("Bg/ChallengeInfo");
this.titleTime = this.getPathByNode("Bg/countdown");
this.queueCountLabele = this.getPathByNode("Bg/queueCount");
this.tips = this.getPathByNode("Bg/tips");
this.startBtn = this.getPathByNode("Bg/Button");
this.addButtonListen(this.startBtn, this, this.onClick);
this.titleTime.getComponent(cc.Label).string = "";
};
e.prototype.start = function() {
var t = this.getMyData(this.data.CampaignRolePair);
this.countdown = this.data.countdown;
this.roleConfirm = t.RoleConfirm;
this.titleTime.getComponent(cc.Label).string = this.countdown.toString();
var e = a.getText(t.RoleId == c.SchoolModel.arenaRoleId ? 6168 : 6167);
e = e.replace(/\[1\]/, a.getSchool(c.SchoolModel.othenSchool));
var o = r.getItem(t.RoleLevel < 1 ? 1 : t.RoleLevel, "level");
e = (e = e.replace(/\[2\]/, a.getText(o.SkillEvaluate))).replace(/\[3\]/, a.getText(t.RoleName));
this.titleLabel.getComponent(cc.Label).string = e;
if (this.data && this.queueCountLabele) {
this.queueCountLabele.active = !0;
e = (e = a.getText(7057)).replace(/\[1\]/, this.data.queueCount);
this.queueCountLabele.getComponent(cc.Label).string = e;
}
this.schedule(this.updateTime, 1);
};
e.prototype.getMyData = function(t) {
for (var e = null, o = 0; o < t.length; o++) t[o].RoleId != l.RoleBaseInfo.roleID && (e = t[o]);
return e;
};
e.prototype.updateTime = function() {
if (this.countdown > 0) this.countdown -= 1; else {
this.countdown = 0;
this.unschedule(this.updateTime);
this.isStart || this.onClick(null);
}
this.titleTime.getComponent(cc.Label).string = this.countdown.toString();
};
e.prototype.onClick = function() {
this.isStart = !0;
this.tips.getComponent(cc.Label).string = a.getText(6236);
this.startBtn.active = !1;
c.SchoolModel.reqSchoolCampaignConfirm();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.updateTime);
};
return n([ h ], e);
}(p.UIComponent);
o.StartSchoolArenaUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],