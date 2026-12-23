ArenaInviteItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "63e66AynTFFGrEBDxMrejte", "ArenaInviteItem");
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
o.ArenaInviteItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/ArenaTeamModel"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.personName = null;
e.level = null;
e.btnInvite = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.personName = this.getPathByNode("personName").getComponent(cc.Label);
this.level = this.getPathByNode("level").getComponent(cc.Label);
this.addButtonListen(this.btnInvite, this, this.onClickInvite);
this.node.show = this.show.bind(this);
};
e.prototype.show = function(t) {
this.data = t;
var e = t.RoleName;
e.length > 0 && (this.personName.string = e);
var o = a.getItem(t.WuGongLevel, "level");
this.level.string = c.getText(o.SkillEvaluate);
this.btnInvite.active = 1 != t.Status;
};
e.prototype.onClickInvite = function() {
this.data.RoleId && p.ArenaTeamModel.reqInvite(this.data.RoleId);
};
n([ u(cc.Node) ], e.prototype, "btnInvite", void 0);
return n([ h ], e);
}(r.UIComponent);
o.ArenaInviteItem = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],