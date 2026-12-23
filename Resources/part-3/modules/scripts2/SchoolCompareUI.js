SchoolCompareUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f70a11WOdlLBqKwwIIgv6SA", "SchoolCompareUI");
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
o.SchoolCompareUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/MultiPlayerModel"), l = t("../../../scripts/net/Net"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/RoleOtherInfo"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/MenpaiSquaireFight";
e.textTime = null;
e.titleLabel = null;
e.downTime = 5;
e.timeState = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("Bg/Label");
this.textTime = this.getPathByNode("Bg/numLabel");
var e = this.getPathByNode("Bg/Button");
this.addButtonListen(e, this, this.onClick, 0);
var o = this.getPathByNode("Bg/Button2");
this.addButtonListen(o, this, this.onClick, 1);
};
e.prototype.start = function() {
this.textTime.getComponent(cc.Label).string = this.downTime.toString();
this.titleLabel.getComponent(cc.Label).string = r.getText(7413).replace(/\[1\]/, h.RoleOtherInfo.changeInputWordStr(this.data.sRoleName));
this.schedule(this.updatetime, 1);
};
e.prototype.onClick = function(t) {
this.timeState = !1;
var e = t.node.tag1, o = l.Net.getMessageEnumValue("Answer"), i = 0;
0 == e ? i = o.Agree : 1 == e && (i = o.Refuse);
c.MultiPlayerModel.reqIsAcceptPk(i, this.data.sRoleId, this.data.type);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.updatetime = function() {
if (this.downTime > 0) {
this.downTime--;
var t = this.downTime % 3600 % 60;
this.textTime.getComponent(cc.Label).string = t.toString();
} else if (this.timeState) {
this.timeState = !1;
a.PopUpMgr.removePopUp(this.node);
var e = l.Net.getMessageEnumValue("Answer");
c.MultiPlayerModel.reqIsAcceptPk(e.Refuse, this.data.sRoleId, this.data.type);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.updatetime);
};
return n([ d ], e);
}(p.UIComponent);
o.SchoolCompareUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/net/Net": void 0
} ],