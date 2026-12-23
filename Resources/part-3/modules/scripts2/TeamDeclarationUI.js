TeamDeclarationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "31d58A43R1O0LRKn9tOtXCM", "TeamDeclarationUI");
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
o.TeamDeclarationUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyTeamModel"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/models/RoleOtherInfo"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/TeamWord";
e.button = null;
e.button2 = null;
e.inputText = null;
e.desLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.button = this.getPathByNode("button");
this.addButtonListen(this.button, this, this.onTapCallBack, 0);
this.button2 = this.getPathByNode("button2");
this.addButtonListen(this.button2, this, this.onTapCallBack, 1);
this.inputText = this.getPathByNode("editbox").getComponent(cc.EditBox);
this.desLabel = this.getPathByNode("destxt").getComponent(cc.Label);
this.desLabel.string = u.RoleOtherInfo.changeInputWordStr(a.CopyTeamModel.teamBrief.TeamDeclaration);
};
e.prototype.onTapCallBack = function(t) {
if (1 == t.node.tag1) {
var e = this.inputText.string;
if (u.RoleOtherInfo.hasAllBadWords(e)) {
l.default.show(c.getText("480"));
return;
}
if (e.length > 18) return;
a.CopyTeamModel.reqSetDeclarationTeam(e);
} else p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSetDeclearaCallBack = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.SET_DECLEARA_EVENT, this.onSetDeclearaCallBack, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.SET_DECLEARA_EVENT, this.onSetDeclearaCallBack, this);
};
return n([ f ], e);
}(r.UIComponent));
o.TeamDeclarationUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],