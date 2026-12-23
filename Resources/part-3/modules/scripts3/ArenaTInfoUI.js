ArenaTInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b35f01sdlxDUrJmapMLhjrS", "ArenaTInfoUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts2/ui/teamSystem/CheckOtherDressUI"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.teamName = null;
e.desLabel = null;
e.names = [];
e.lfNodes = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.teamName = this.getPathByNode("teamName").getComponent(cc.Label);
this.desLabel = this.getPathByNode("description").getComponent(cc.Label);
for (var e = 0; e < 3; e++) {
this.names.push(this.getPathByNode("name_" + e).getComponent(cc.Label));
var o = this.getPathByNode("role_" + e);
o.addComponent(c.CheckOtherDressUI);
this.lfNodes.push(o);
}
var i = this.getPathByNode("backBtn");
this.addButtonListen(i, this, this.onBackBtn);
};
e.prototype.start = function() {
if (this.data) {
this.teamName.string = this.data.TeamName;
this.desLabel.string = this.data.TeamDeclaration;
for (var t = this.data.TeamMembers, e = 0; e < 3; e++) {
var o = t[e];
this.lfNodes[e].getComponent(c.CheckOtherDressUI).setDressData(JSON.parse(o.LookFace));
this.names[e].string = o.FullName;
}
}
};
e.prototype.onBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.data = t;
};
return n([ l ], e);
}(a.UIComponent));
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts2/ui/teamSystem/CheckOtherDressUI": void 0
} ],