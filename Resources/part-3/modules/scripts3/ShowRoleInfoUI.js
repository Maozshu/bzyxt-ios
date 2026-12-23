ShowRoleInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "98bff973fFOq7DBAKc7fcaP", "ShowRoleInfoUI");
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
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uiComSCript/RoleInfoUI"), l = t("../../../scripts/models/SchoolModel"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/gui/uicomponents/Alert"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.roleType = 0;
return e;
}
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
h.MessageCenter.on(u.HttpConst.APPLY_MASTER, this.onApplyMaster, this);
h.MessageCenter.on(u.HttpConst.APPLY_PUPIL, this.onApplyPupil, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
h.MessageCenter.off(u.HttpConst.APPLY_MASTER, this.onApplyMaster, this);
h.MessageCenter.off(u.HttpConst.APPLY_PUPIL, this.onApplyPupil, this);
};
e.prototype.start = function() {
var t = "";
if (this.roleInfo.hasOwnProperty("declaration")) {
var e = r.filterWords(this.roleInfo.declaration), o = a.getText("6265");
2 == l.SchoolModel.pageType ? o = a.getText("6264") : 3 == l.SchoolModel.pageType && (1 == l.SchoolModel.idType ? o = a.getText("6265") : 2 == l.SchoolModel.idType && (o = a.getText("6264")));
t = t + o + ": " + e;
}
this.desLabel_2.getComponent(cc.Label).string = t;
};
e.prototype.setBtns = function(t, e) {
this.roleType = e;
this.setData(t);
var o = [ 6266 ];
if (1 == e) {
o = [ 6267 ];
(1 == l.SchoolModel.idType || 0 == l.SchoolModel.idType || t.applyState) && (o = []);
} else if (2 == e) {
o = [ 6301, 6300 ];
0 == l.SchoolModel.idType && (o = []);
} else if (0 == e) (2 == l.SchoolModel.idType || 0 == l.SchoolModel.idType || t.applyState) && (o = []); else if (3 == e) {
o = [ 6314, 6312 ];
if (1 == l.SchoolModel.idType) {
o = [ 6314, 8829 ];
this.roleInfo.otherIsMaster ? this.roleInfo.passMeritTimes > 0 ? o = [ 6314 ] : 0 != this.roleInfo.passMeritRewardState && 2 != this.roleInfo.passMeritRewardState || (o = [ 6314 ]) : o = [];
} else 0 == this.roleInfo.passMeritTimes && (o = [ 6314 ]);
}
if (t.applyState) {
this.lbTips.active = !0;
this.lbTips.getComponent(cc.Label).string = a.getText(6278);
}
this.setBtnsTitle(o);
};
e.prototype.onBtn0 = function() {
var t = this;
if (0 == this.roleType) l.SchoolModel.reqApplyMaster({
masterId: this.roleInfo.ohterInfo.id
}); else if (1 == this.roleType) l.SchoolModel.reqApplyPupil({
pupilId: this.roleInfo.ohterInfo.id
}); else if (2 == this.roleType) {
l.SchoolModel.reqCancelApply({
otherPlayerId: this.roleInfo.ohterInfo.id
});
c.PopUpMgr.removePopUp(this.node);
} else if (3 == this.roleType) {
var e = a.getText(8833).replace(/\[1\]/g, this.roleInfo.ohterInfo.name);
d.default.show(e, [ {
name: a.getText(333),
flag: 0
}, {
name: a.getText(332),
flag: 1
} ], function(e) {
if (1 == e) {
l.SchoolModel.reqApplyRemove({
otherPlayerId: t.roleInfo.ohterInfo.id
});
c.PopUpMgr.removePopUp(t.node);
}
});
} else this.roleType;
};
e.prototype.onBtn1 = function() {
if (2 == this.roleType) l.SchoolModel.reqConfirmApply({
otherPlayerId: this.roleInfo.ohterInfo.id
}); else if (3 == this.roleType) if (1 == l.SchoolModel.idType) {
l.SchoolModel.otherRoleData = this.roleInfo;
l.SchoolModel.reqPupilPassMeritReward();
} else if (2 == l.SchoolModel.idType) {
l.SchoolModel.otherRoleData = this.roleInfo;
l.SchoolModel.reqMasterPassMerit({
pupilId: this.roleInfo.ohterInfo.id
});
}
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onApplyMaster = function(t, e) {
var o = {
1: 6278,
2: 8940,
3: 8940,
4: 6262,
5: 6257,
6: 6257,
7: 3252,
8: 6289,
9: 6289,
10: 6289,
11: 6280,
12: 6282,
13: 8843,
14: 6278,
15: 8940
};
o[e.eRet] && d.default.show(a.getText(o[e.eRet]));
c.PopUpMgr.removePopUp(this.node);
l.SchoolModel.reqGetSchoolMasterList(l.SchoolModel.menpaiSchool);
};
e.prototype.onApplyPupil = function(t, e) {
var o = {
1: 6278,
2: 8940,
3: 8940,
4: 6262,
5: 6287,
6: 6287,
7: 3252,
8: 8844,
9: 8844,
10: 8844,
11: 6295,
12: 6285,
13: 6296,
14: 6291,
15: 8940,
16: 6285,
17: 6285
};
o[e.eRet] && d.default.show(a.getText(o[e.eRet]));
c.PopUpMgr.removePopUp(this.node);
l.SchoolModel.reqGetSchoolPupilList(l.SchoolModel.menpaiSchool);
};
return n([ g ], e);
}(p.RoleInfoUI);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/RoleInfoUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/net/HttpConst": void 0
} ],