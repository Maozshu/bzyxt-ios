UltSkSelectionPane: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7ad15O4fjdAppwAnOGgExvv", "UltSkSelectionPane");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UltSkSelectionPane = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../utils/EvName"), c = t("../../uicomponents/UIComponent"), p = cc._decorator, h = p.ccclass, u = p.property, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.ultBtnRenderer = null;
e.scrollView = null;
e.callback = null;
e.skillData = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.on(l.EvName.ULTSKILL_CLICK, function(t) {
e.callback && e.callback(t.data);
}, this);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.node.targetOff(this);
};
e.prototype.setSkillData = function(t) {
this.skillData = t;
};
e.prototype.start = function() {
for (var t = 0; t < this.skillData.length; ++t) {
var e = this.skillData[t], o = e.id;
if (!([ 1921, 1922, 1923, 1988, 2082, 2124, 2165 ].indexOf(o) >= 0)) {
var i = cc.instantiate(this.ultBtnRenderer);
this.scrollView.content.addChild(i);
var n = a.getItem(o, "skill"), r = i.getComponent("UltBtn"), l = i.getComponent(cc.Button);
r.setSkillData(e);
r.skillName.string = s.getText(n.Name) + (e.copied ? "(" + s.getText(3607) + ")" : "");
switch (e.s) {
case 1:
e.hasOwnProperty("isCoin") && e.isCoin ? r.infoTxt.string = e.cost + "(" + s.getText("33001") + ")" : r.infoTxt.string = e.cost;
break;

case 2:
e.hasOwnProperty("isCoin") && e.isCoin ? r.infoTxt.string = e.cost + "(" + s.getText("33001") + ")" : r.infoTxt.string = e.cost;
l.interactable = !1;
break;

case 3:
r.infoTxt.string = s.getText("385").replace(/\[36\]/g, "[" + e.rl + "]");
l.interactable = !1;
break;

case 4:
r.infoTxt.string = "(" + s.getText(10786) + ")";
e.enable > 0 && (r.infoTxt.string = e.cost);
l.interactable = e.enable > 0;
break;

default:
r.infoTxt.string = s.getText("94");
l.interactable = !1;
}
}
}
};
r([ u(cc.Prefab) ], e.prototype, "ultBtnRenderer", void 0);
r([ u(cc.ScrollView) ], e.prototype, "scrollView", void 0);
return r([ h ], e);
}(c.UIComponent);
o.UltSkSelectionPane = f;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/EvName": "EvName",
"../../uicomponents/UIComponent": "UIComponent"
} ],