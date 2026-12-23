MultiPlayerTip: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5831+z8WpAca1q1Kxs04tB", "MultiPlayerTip");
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
o.MultiPlayerTip = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/MultiPlayerModel"), d = t("../../../scripts/models/SwornModel"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/mgrs/LayerMgr"), v = t("../../../scripts/models/RoleOtherInfo"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "huashan/challenge";
e.roleData = {};
e.needTime = 0;
e.timeState = !0;
e.endTime = 0;
e.LoadingBar = null;
e.frame1_b1 = null;
e.frame1_b2 = null;
e.frame1_b3 = null;
e.destxt = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.LoadingBar = this.getPathByNode("frame1/progressBar").getComponent(cc.ProgressBar);
this.frame1_b1 = this.getPathByNode("frame1/b1");
this.frame1_b2 = this.getPathByNode("frame1/b2");
this.frame1_b3 = this.getPathByNode("frame1/b3");
this.destxt = this.getPathByNode("frame1/label1");
this.addButtonListen(this.frame1_b1, this, this.onSelectEvent, 0);
this.addButtonListen(this.frame1_b2, this, this.onSelectEvent, 1);
this.addButtonListen(this.frame1_b3, this, this.onSelectEvent, 2);
this.LoadingBar.totalLength = this.LoadingBar.node.width;
};
e.prototype.setData = function(t) {
this.roleData = t;
this.needTime = 1e3 * parseInt(r.getConstByID(104));
this.timeState = !0;
this.endTime = p.TimeMgr.getSTimestamp() + this.needTime;
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.FINDS_FRIEND_INFO, this.findFriendCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.FINDS_FRIEND_INFO, this.findFriendCallBack, this);
};
e.prototype.start = function() {
this.destxt.getComponent(cc.Label).string = this.getRoleDest(this.roleData);
};
e.prototype.getRoleDest = function(t) {
var e = r.getItem(t.sRoleSkillLevel > 0 ? t.sRoleSkillLevel : 1, "level"), o = e ? a.getText(e.SkillEvaluate) : "", i = a.getText(1490).replace(/\[1\]/, a.getSchool(t.sRoleSchool));
i = (i = i.replace(/\[2\]/, v.RoleOtherInfo.changeInputWordStr(t.sRoleName))).replace(/\[3\]/, o);
if (1 == t.type && parseInt(t.sRolePowerLevel) > 0 && parseInt(t.sRolePowerLevel) < 10) {
var s = a.getText(3839 + parseInt(t.sRolePowerLevel)), n = a.getText(3880).replace(/\[5\]/, s);
i = i.replace(/\[4\]/, n);
} else i = i.replace(/\[4\]/, "");
return i;
};
e.prototype.update = function() {
if (0 != this.needTime) {
var t = p.TimeMgr.getSTimestamp();
if (this.endTime > t) {
var e = this.endTime - t;
this.LoadingBar.progress = 1 - (this.needTime - e) / this.needTime;
} else if (this.timeState) {
this.timeState = !1;
h.MultiPlayerModel.reqIsAcceptPk(1, this.roleData.sRoleId, this.roleData.type);
c.PopUpMgr.removePopUp(this.node);
}
}
};
e.prototype.onSelectEvent = function(t) {
var e = t.node.tag1;
if (0 == e) {
c.PopUpMgr.removePopUp(this.node);
h.MultiPlayerModel.reqIsAcceptPk(0, this.roleData.sRoleId, this.roleData.type);
} else if (1 == e) {
c.PopUpMgr.removePopUp(this.node);
h.MultiPlayerModel.reqIsAcceptPk(1, this.roleData.sRoleId, this.roleData.type);
} else 2 == e && d.SwornModel.reqFindChatPlayer(this.roleData.sRoleId);
};
e.prototype.findFriendCallBack = function(t, e) {
var o = this.roleData;
c.PopUpMgr.removePopUp(this.node);
1 == e.eRet && u.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
c.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer, 1, !1);
s.addComponent("MultiPlayerTipInfo").setBtns(e, o.type);
});
};
return n([ y ], e);
}(l.UIComponent);
o.MultiPlayerTip = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],