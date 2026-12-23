AchieveCheckRate: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8cee7lFjslERagLsTEC5Atm", "AchieveCheckRate");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.achiId = 0;
e.prefabName = "network/achievement/checkRate";
return e;
}
e.prototype.setData = function(t) {
this.achiId = t;
};
e.prototype.start = function() {
var t = a.getItem(this.achiId, "achieve_rate"), e = this.getPathByNode("bg/pre"), o = this.getPathByNode("bg/name").getComponent(cc.Label), i = this.getPathByNode("bg/des").getComponent(cc.Label);
o.string = c.getText(t.level);
i.string = c.getText(t.des);
this.setSpriteFrameName(e, "ui/achievements/achievements" + ("en" == p.lang ? "_en" : ""), t.pic);
};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],