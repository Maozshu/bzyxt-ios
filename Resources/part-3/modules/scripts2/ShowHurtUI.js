ShowHurtUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ed9caSyH/ROha7bQd5jlXMW", "ShowHurtUI");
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
o.ShowHurtUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/UserModel"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gui/guidUI/GuideMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/ShowHurtUI";
e.btn = null;
e.sp = null;
e.bas = [];
e.label = null;
e.picStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
h.GuideMgr.addGuidePage(this);
this.btn = this.getPathByNode("button");
this.addButtonListen(this.btn, this, this.onTisp);
this.sp = this.getPathByNode("sprite");
this.sp.active = !1;
for (var e = 1; e < 11; e++) {
var o = this.getPathByNode("ba" + e);
this.bas.push(o);
}
this.label = this.getPathByNode("label");
};
e.prototype.start = function() {
var t = c.RoleBaseInfo.sexId;
this.picStr = "ren_" + t;
this.setSpriteFrame(this.sp, "ui/home/" + this.picStr);
for (var e = a.UserModel.entity.numDeaths, o = 0; o < 10; o++) this.bas[o].active = o < e;
var i = r.getText(1542).replace(/\[1\]/, e);
this.label.getComponent(cc.Label).string = i;
};
e.prototype.onTisp = function() {
l.default.show(r.getText(1543));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.GuideMgr.deleteGuidePage(this.node.name);
};
return n([ d ], e);
}(p.UIComponent);
o.ShowHurtUI = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],