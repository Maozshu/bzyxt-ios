ArenaJoinItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6d00Z3UxBGGKSsOevMPMu3", "ArenaJoinItem");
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
o.ArenaJoinItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../model3/ArenaTeamModel"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBg = null;
e.teamName = null;
e.declaration = null;
e.marks = [];
e.btnApply = null;
e.applyLabel = null;
e.inited = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.data;
this.addButtonListen(this.btnBg, this, this.onClickBg);
this.teamName = this.getPathByNode("teamName").getComponent(cc.Label);
this.declaration = this.getPathByNode("declaration").getComponent(cc.Label);
for (var e = 0; e < 3; e++) this.marks[e] = this.getPathByNode("layout1/toggle" + (e + 1) + "/checkmark");
this.addButtonListen(this.btnApply, this, this.onClickApply);
this.applyLabel = this.getPathByNode("btnApply/Background/Label").getComponent(cc.Label);
};
e.prototype.start = function() {
this.initialize();
};
e.prototype.initialize = function() {
this.inited = !0;
var t = this.data.TeamName, e = this.data.TeamDeclaration;
t.length > 0 && (this.teamName.string = t);
e.length > 0 && (this.declaration.string = e);
for (var o = 0; o < this.marks.length; o++) this.marks[o].active = this.data.TeamMemberIds[o] > 0;
this.btnApply.active = 0 == this.data.Status;
};
e.prototype.setData = function(t) {
this.data = t;
this.inited && this.initialize();
};
e.prototype.onClickBg = function() {
a.ArenaTeamModel.reqTeamInfo(this.data.TeamId);
};
e.prototype.refresh = function() {
this.applyLabel.string = "申请入队";
};
e.prototype.onClickApply = function() {
if (1 != this.data.Status) {
var t = this.data.TeamId;
t && a.ArenaTeamModel.reqJoinTeam(t);
}
};
n([ l(cc.Node) ], e.prototype, "btnBg", void 0);
n([ l(cc.Node) ], e.prototype, "btnApply", void 0);
return n([ p ], e);
}(r.UIComponent);
o.ArenaJoinItem = h;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],