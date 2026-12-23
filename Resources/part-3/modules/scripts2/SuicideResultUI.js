SuicideResultUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2d8b4czhQFPxYa61bOy2F5A", "SuicideResultUI");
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
o.SuicideResultUI = void 0;
var r = t("../../../scripts/mgrs/BundleMgr"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/models/SkillTable"), d = t("../../../scripts/models/UserModel"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/mgrs/SaveDataMgr"), f = t("../../../scripts/models/AdModel"), m = t("../../../scripts/core/events/MessageCenter"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/gui/uicomponents/Screenshot"), I = t("../../../scripts/mgrs/GSceneMgr"), b = t("../../../scripts/models/RoleOtherInfo"), C = cc._decorator, _ = C.ccclass, M = C.property, B = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.resultNode = null;
e.evaluationNode = null;
e.titleTxt = null;
e.playerName = null;
e.contentTxt = null;
e.image = null;
e.shareLayer = null;
e.formerLayer = null;
e.shareBtn = null;
e.isEnterShare = !1;
e.resPath = "";
e.currentObjTitle = "";
e.prefabName = "suicideUI/SuicideResultUI";
return e;
}
e.prototype.start = function() {
this.resultNode.active = !0;
this.evaluationNode.active = !1;
this.shareLayer.active = !1;
this.shareBtn.active = b.RoleOtherInfo.getShareBtnState();
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
};
e.prototype.onShareCallBack = function(t, e) {
if (!f.AdModel.yybShareAutoReward()) {
this.isEnterShare = !0;
cc.sys.isNative && y.Screenshot.createrScreenShots(function(t) {
f.AdModel.share(t, e);
});
f.AdModel.iosShareRewardTW();
}
};
e.prototype.onKillEvent = function() {
this.showUI();
};
e.prototype.showUI = function() {
var t = l.getTable("title");
for (var e in t) {
for (var o = t[e].require.split("|"), i = o[o.length - 1], s = 0, n = 0; n < o.length - 1; n++) this.judgeCondition(o[n].split(",")) && s++;
if (0 == i && s == o.length - 1) {
this.currentObjTitle = t[e];
break;
}
}
this.titleTxt.string = p.getText(this.currentObjTitle.name);
this.playerName.string = b.RoleOtherInfo.changeInputWordStr(a.RoleBaseInfo.userName);
var r = this.currentObjTitle[a.RoleBaseInfo.sexId > 0 ? "male" : "female"];
this.resPath = "ui/zisha/" + r;
this.setSpriteFrame(this.image, this.resPath, !0);
var c = this.currentObjTitle.hasOwnProperty("description") ? p.getText(this.currentObjTitle.description) : "", h = l.getTable("evaluate"), d = 1;
for (var e in h) {
var u = h[e];
if (parseInt(u.sortid) == d) {
for (var g = u.requireid.split("|"), f = g[g.length - 1], m = 0, v = 0; v < g.length - 1; v++) this.judgeCondition(g[v].split(",")) && m++;
if (0 == f && m == g.length - 1 || 0 != f && m == f) {
c = c + "\n" + p.getText(h[e].evaluate);
d++;
}
} else parseInt(u.sortid) > d && d++;
}
this.contentTxt.string = c;
this.evaluationNode.active = !0;
this.formerLayer.active = !0;
this.resultNode.active = !1;
};
e.prototype.judgeCondition = function(t) {
var e = !1;
switch (parseInt(t[0])) {
case 1:
e = this.judgeAttributeValue(t, 0);
break;

case 2:
e = this.judgeAttributeValue(t, 1);
break;

case 3:
h.SkillTable.skillEvaluation() >= parseInt(t[1]) && (e = !0);
break;

case 4:
parseInt(t[1]) == d.UserModel.entity.school && (e = !0);
break;

case 5:
a.RoleBaseInfo.coins >= parseInt(t[1]) && (e = !0);
break;

case 6:
a.RoleBaseInfo.finishTaskObj.hasOwnProperty(parseInt(t[1])) && (e = !0);
break;

case 7:
break;

case 8:
a.RoleBaseInfo.hastitle && d.UserModel.entity.school == t[1] && (e = !0);
}
return e;
};
e.prototype.judgeAttributeValue = function(t, e) {
var o = !1;
1 == t[1] ? (0 == e && d.UserModel.entity.luckValue >= parseInt(t[2]) || 1 == e && d.UserModel.entity.luckValue < parseInt(t[2])) && (o = !0) : 2 == t[1] ? (0 == e && a.RoleBaseInfo.exp >= parseInt(t[2]) || 1 == e && a.RoleBaseInfo.exp < parseInt(t[2])) && (o = !0) : 3 == t[1] ? (0 == e && d.UserModel.entity.age.finalValue >= parseInt(t[2]) || 1 == e && d.UserModel.entity.age.finalValue < parseInt(t[2])) && (o = !0) : 4 == t[1] ? (0 == e && a.RoleBaseInfo.sexId == parseInt(t[2]) || 1 == e && a.RoleBaseInfo.sexId != parseInt(t[2])) && (o = !0) : 5 == t[1] ? (0 == e && d.UserModel.entity.getTotalLook() >= parseInt(t[2]) || 1 == e && d.UserModel.entity.getTotalLook() < parseInt(t[2])) && (o = !0) : 6 == t[1] && (0 == e && d.UserModel.entity.evilness >= parseInt(t[2]) || 1 == e && d.UserModel.entity.evilness < parseInt(t[2])) && (o = !0);
return o;
};
e.prototype.backCreateRoleUI = function() {
g.SaveDataMgr.killRoleClear();
g.SaveDataMgr.resetModel();
r.default.commonRes.loadScene("scenes/createrole", function(t, e) {
cc.director.runScene(e);
I.GSceneMgr.clearPlayer();
I.GSceneMgr.destroy();
});
};
e.prototype.onBackBtn = function() {
u.PopUpMgr.removePopUp(this.node);
this.backCreateRoleUI();
};
e.prototype.onShareBtn = function() {
if (!this.isEnterShare) {
f.AdModel.shareRewardFunc();
this.shareLayer.active = !0;
this.formerLayer.active = !1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
r.default.common.release(this.resPath, cc.SpriteFrame);
};
n([ M(cc.Node) ], e.prototype, "resultNode", void 0);
n([ M(cc.Node) ], e.prototype, "evaluationNode", void 0);
n([ M(cc.Label) ], e.prototype, "titleTxt", void 0);
n([ M(cc.Label) ], e.prototype, "playerName", void 0);
n([ M(cc.Label) ], e.prototype, "contentTxt", void 0);
n([ M(cc.Node) ], e.prototype, "image", void 0);
n([ M(cc.Node) ], e.prototype, "shareLayer", void 0);
n([ M(cc.Node) ], e.prototype, "formerLayer", void 0);
n([ M(cc.Node) ], e.prototype, "shareBtn", void 0);
return n([ _ ], e);
}(c.UIComponent);
o.SuicideResultUI = B;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/SaveDataMgr": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],