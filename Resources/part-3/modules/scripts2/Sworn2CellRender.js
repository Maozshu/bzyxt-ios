Sworn2CellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "03fbcJd6j1A04+sxhiE/bDY", "Sworn2CellRender");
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
o.Sworn2CellRender = void 0;
var r = t("../../../scripts/models/vos/RoleBaseInfo"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/SwornModel"), p = t("../../../scripts/models/RoleOtherInfo"), h = cc._decorator, d = h.ccclass, u = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.obj = null;
e.nameTxt = null;
e.artTxt = null;
e.descTxt = null;
e.curIndex = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("Label_0").getComponent(cc.Label);
this.artTxt = this.getPathByNode("Label_1").getComponent(cc.Label);
this.descTxt = this.getPathByNode("Label_2").getComponent(cc.Label);
};
e.prototype.setData = function(t, e) {
this.node.active = !0;
this.curIndex = e;
this.obj = t;
this.nameTxt.string = p.RoleOtherInfo.changeInputWordStr(this.obj.friendName);
this.descTxt.string = r.RoleBaseInfo.getSkillArt(this.obj.friendLevel);
this.obj.seniorSchool > 0 ? this.artTxt.string = c.getSchool(this.obj.friendRace) + "|" + c.getSchool(this.obj.seniorSchool) : this.artTxt.string = c.getSchool(this.obj.friendRace);
};
e.prototype.onRegistration = function() {
l.SwornModel.reqRegistrationPlayer(this.obj.friendId);
};
return n([ d ], e);
}(a.UIComponent));
o.Sworn2CellRender = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],