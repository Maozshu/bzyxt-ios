RobberyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0498clcphhOqpuUTgVF1cYe", "RobberyUI");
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
o.RobberyUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/MarryModel"), p = t("../../../scripts/models/TeamModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/RobberyUI";
e.infoTxt = null;
e.sp = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.infoTxt = this.getPathByNode("Bg/DesLabel");
this.sp = this.getPathByNode("Bg/Sprite");
var e = this.getPathByNode("Bg/Button");
this.addButtonListen(e, this, this.onClick);
};
e.prototype.start = function() {
var t, e = h.RoleBaseInfo.sexId;
t = 1 == l.MarryModel.rentProState ? "jh63" : e > 0 ? "jh62" : "jh61";
this.infoTxt.getComponent(cc.Label).string = r.getText(t);
var o;
o = 1 == l.MarryModel.rentProState ? "ui/marry/m1" : e > 0 ? "ui/marry/m3" : "ui/marry/m2";
this.setSpriteFrame(this.sp, o);
};
e.prototype.onClick = function() {
c.PopUpMgr.removePopUp(this.node);
1 == l.MarryModel.rentProState ? a.MessageCenter.dispatch(d.EvName.MOVE_WELCOME_TEAM) : a.MessageCenter.dispatch(d.EvName.CLEAR_TEAM_EVENT);
1 != l.MarryModel.rentProState && l.MarryModel.reqMarryNpc(p.TeamModel.getWelcomeMarryId(), 0);
};
return n([ g ], e);
}(u.UIComponent);
o.RobberyUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/TeamModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],