MyReputationRenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8d734Nu59VINKBm/wmzxPwC", "MyReputationRenderUI");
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
o.MyReputationRenderUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/SchoolModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.label1 = null;
e.label2 = null;
e.icon = null;
e.progressBar = null;
e.bar = null;
e.school = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label1 = this.getPathByNode("Label1");
this.label2 = this.getPathByNode("Label2");
this.progressBar = this.getPathByNode("progressBar");
this.bar = this.getPathByNode("progressBar/bar");
this.icon = this.getPathByNode("sect");
};
e.prototype.start = function() {
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + this.school);
var t = this.progressBar.width;
this.bar.width = t;
var e = this.getRepuNum(this.data[1], this.school, parseInt(this.data[2]) + 1), o = parseInt(this.data[1]) / e, i = Math.round(10 * o) / 10 * t;
this.bar.width = i;
this.label2.getComponent(cc.Label).string = this.data[1] + "/" + e;
this.label1.getComponent(cc.Label).string = a.getText(this.getRelation(this.data[1], this.school, this.data[2]));
};
e.prototype.setData = function(t, e) {
this.data = t;
this.school = e;
};
e.prototype.getRelation = function(t, e, o) {
var i = 0, s = c.SchoolModel.schoolTaskData.affiliationSchool;
if (9 == l.RoleBaseInfo.school) s != e ? t <= 420 && t >= 0 ? i = 6001 : t <= 1020 && t >= 421 ? i = 6002 : t <= 1920 && t >= 1021 ? i = 6003 : t <= 3240 && t >= 1921 ? i = 6004 : t >= 3241 && (i = 6005) : i = [ 6075, 6076, 6077 ][o - 1]; else if (9 != l.RoleBaseInfo.school) if (l.RoleBaseInfo.school == e) {
i = [ 6070, 6071, 6072, 0, 6073, 6074 ][o - 1];
4 == o && (i = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ][e - 1]);
} else t <= 420 && t >= 0 ? i = 6001 : t <= 1020 && t >= 421 ? i = 6002 : t <= 1920 && t >= 1021 ? i = 6003 : t <= 3240 && t >= 1921 ? i = 6004 : t <= 5400 && t >= 3241 ? i = 6005 : t > 5400 && (i = 6005);
return i;
};
e.prototype.getRepuNum = function(t, e, o) {
r.getSectLevelData(e, o);
var i = 1e4;
c.SchoolModel.schoolTaskData.affiliationSchool;
9 == l.RoleBaseInfo.school ? t <= 420 && t >= 0 ? i = 420 : t <= 1020 && t >= 421 ? i = 1020 : t <= 1920 && t >= 1021 ? i = 1920 : t <= 3240 && t >= 1921 ? i = 3240 : t >= 3241 && (i = 3240) : 9 != l.RoleBaseInfo.school && (t <= 420 && t >= 0 ? i = 420 : t <= 1020 && t >= 421 ? i = 1020 : t <= 1920 && t >= 1021 ? i = 1920 : t <= 3240 && t >= 1921 ? i = 3240 : t <= 5400 && t >= 3241 ? i = 5400 : t > 5400 && (i = 5400));
return i;
};
return n([ h ], e);
}(p.UIComponent);
o.MyReputationRenderUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],