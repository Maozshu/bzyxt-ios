DegreeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f04c4V7RIBPcYeUc1Iple1g", "DegreeUI");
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
o.DegreeUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/RoleOtherInfo"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.degree = null;
e.addition = null;
e.expDes = null;
e.progress = null;
e.percent = null;
e.maxExp = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.degree = this.getPathByNode("bg/degree").getComponent(cc.Label);
this.addition = this.getPathByNode("bg/addition").getComponent(cc.Label);
this.expDes = this.getPathByNode("bg/layout/expDes").getComponent(cc.Label);
this.percent = this.getPathByNode("bg/layout/percent").getComponent(cc.Label);
this.maxExp = this.getPathByNode("bg/layout/maxExp").getComponent(cc.Label);
var e = p.RoleOtherInfo.getDegreeLv(), o = c.getItem(e, "degree");
this.degree.string = a.getText(6000300) + "：" + a.getText(o.name);
this.addition.string = a.getText(6000301) + "：" + (100 + 100 * o.addition) + "%";
this.expDes.string = a.getText(6000302) + "：";
if (e < c.getMaxDegreeLv()) {
this.progress.node.active = !0;
this.percent.node.active = !0;
this.maxExp.node.active = !1;
var i = c.getItem(e + 1, "degree"), s = (p.RoleOtherInfo.getAllPotential() - o.exp) / (i.exp - o.exp);
this.percent.string = " （" + Math.floor(100 * s) + "%）";
this.progress.progress = s;
} else {
this.progress.node.active = !1;
this.percent.node.active = !1;
this.maxExp.node.active = !0;
}
};
n([ u(cc.ProgressBar) ], e.prototype, "progress", void 0);
return n([ h ], e);
}(r.UIComponent);
o.DegreeUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0
} ],