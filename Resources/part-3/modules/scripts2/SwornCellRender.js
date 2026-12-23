SwornCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ed989whDwZIo5ogaU/vxxOk", "SwornCellRender");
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
o.SwornCellRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/mgrs/TimeMgr"), p = t("../../../scripts/models/SwornModel"), h = t("../../../scripts/models/RoleOtherInfo"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.obj = null;
e.nameTxt = null;
e.artTxt = null;
e.descTxt = null;
e.timeTxt = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.obj = null;
this.nameTxt = this.getPathByNode("ItemBg/Label_0").getComponent(cc.Label);
this.artTxt = this.getPathByNode("ItemBg/Label_1").getComponent(cc.Label);
this.descTxt = this.getPathByNode("ItemBg/Label_2").getComponent(cc.Label);
this.timeTxt = this.getPathByNode("ItemBg/Label_3").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onSelected);
};
e.prototype.setData = function(t) {
this.obj = t;
this.nameTxt.string = h.RoleOtherInfo.changeInputWordStr(this.obj.friendName);
this.descTxt.string = c.RoleBaseInfo.getSkillArt(this.obj.friendLevel);
this.obj.seniorSchool > 0 ? this.artTxt.string = a.getSchool(this.obj.friendRace) + "|" + a.getSchool(this.obj.seniorSchool) : this.artTxt.string = a.getSchool(this.obj.friendRace);
var e = l.TimeMgr.getSTimestamp() - parseInt(this.obj.loginTime);
if (e <= 864e5) this.timeTxt.string = a.getText("1182"); else if (e > 864e5 && e <= 85536e5) {
var o = Math.floor(e / 864e5);
this.timeTxt.string = a.getText("1183").replace(/\[1\]/, o);
} else this.timeTxt.string = a.getText("1185");
};
e.prototype.onSelected = function() {
p.SwornModel.reqFriendIdFind(this.obj.friendId);
};
e.prototype.onRegistration = function() {
p.SwornModel.reqRegistrationPlayer(this.obj.friendId);
};
return n([ u ], e);
}(r.UIComponent));
o.SwornCellRender = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],