MeihuaRankRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f7594DroX1PG7OhgOi/8qFA", "MeihuaRankRender");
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
o.MeihuaRankRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.lineBg = null;
e.backBg = null;
e.labels = [];
e.curRankId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curRankId = 0;
this.lineBg = this.getPathByNode("bg");
this.backBg = this.getPathByNode("ItemBg");
this.backBg.active = !1;
this.lineBg.active = !0;
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("label" + e);
this.labels.push(o);
}
};
e.prototype.start = function() {
this.labels[0].getComponent(cc.Label).string = this.curRankId > 10 ? r.getText(1424) : this.curRankId;
this.labels[1].getComponent(cc.Label).string = this.data[1].toString();
this.labels[2].getComponent(cc.Label).string = r.getSchool(this.data[2]);
this.labels[3].getComponent(cc.Label).string = this.data[3].toString();
a.RoleBaseInfo.roleID == this.data[0] && (this.backBg.active = !0);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.curRankId = parseInt(e) + 1;
};
return n([ l ], e);
}(c.UIComponent);
o.MeihuaRankRender = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],