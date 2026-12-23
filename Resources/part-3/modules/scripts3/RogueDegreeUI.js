RogueDegreeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ac0a85syalICZvjMIdRBrCK", "RogueDegreeUI");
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
o.RogueDegreeUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/vos/RogueRoleInfo"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/home/RogueDegreeUI";
e.degree = null;
e.addition = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.degree = this.getPathByNode("bg/degree").getComponent(cc.Label);
this.addition = this.getPathByNode("bg/addition").getComponent(cc.Label);
this.setString(p.RogueRoleInfo.degreeLv);
};
e.prototype.setString = function(t) {
var e = a.getItem(t, "degree");
this.degree.string = c.getText(6000300) + "：" + c.getText(e.name);
this.addition.string = c.getText(6000301) + "：" + (100 + 100 * e.addition) + "%";
};
return n([ h ], e);
}(r.UIComponent));
o.RogueDegreeUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],