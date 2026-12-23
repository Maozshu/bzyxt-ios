ArenaInvitationItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3cdf5g2YTpIP4vgucRSZQ82", "ArenaInvitationItem");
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
o.ArenaInvitationItem = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/ArenaTeamModel"), l = t("../../mgrs3/WuLinAssemblyMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnBg = null;
e.btnCross = null;
e.teamName = null;
e.declaration = null;
e.marks = [];
e.btnAccept = null;
e.tipIcon = null;
e.inited = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnBg, this, this.onClickBg);
this.addButtonListen(this.btnCross, this, this.onClickCross);
this.teamName = this.getPathByNode("teamName").getComponent(cc.Label);
this.declaration = this.getPathByNode("declaration").getComponent(cc.Label);
for (var e = 0; e < 3; e++) this.marks[e] = this.getPathByNode("layout1/toggle" + (e + 1) + "/checkmark");
this.addButtonListen(this.btnAccept, this, this.onClickAccept);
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
if (this.data.del) {
this.btnAccept.active = !1;
this.btnCross.active = !1;
}
};
e.prototype.setData = function(t) {
this.data = t;
this.inited && this.initialize();
};
e.prototype.onClickBg = function() {
p.ArenaTeamModel.reqTeamInfo(this.data.TeamId);
};
e.prototype.onClickCross = function() {
this.onSelect(!1);
};
e.prototype.onClickAccept = function() {
var t = this;
this.data.TeamMemberIds[p.ArenaTeamModel.getPosByLv()] > 0 ? l.WuLinAssemblyMgr.popText(c.getText(6000232)) : r.default.showPrompt(c.getText(9702), function() {
0 == t.data ? l.WuLinAssemblyMgr.popText(c.getText(6000232)) : t.onSelect(!0);
});
};
e.prototype.onSelect = function(t) {
t ? p.ArenaTeamModel.reqAnswerInvite(this.data.TeamId) : p.ArenaTeamModel.reqDeleteInvite(this.data.TeamId);
};
n([ d(cc.Node) ], e.prototype, "btnBg", void 0);
n([ d(cc.Node) ], e.prototype, "btnCross", void 0);
n([ d(cc.Node) ], e.prototype, "btnAccept", void 0);
n([ d(cc.Node) ], e.prototype, "tipIcon", void 0);
return n([ u ], e);
}(a.UIComponent);
o.ArenaInvitationItem = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],