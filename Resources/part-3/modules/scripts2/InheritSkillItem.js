InheritSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "95fbdKoZshBgp1Zrg6xb7nr", "InheritSkillItem");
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
o.InheritSkillItem = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, h = p.ccclass, d = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillName = null;
e.lvTxt = null;
e.evalTxt = null;
e.checkMark = null;
e.togglebtn = null;
e.index = -1;
return e;
}
e.prototype.setData = function(t, e) {
e && (this.index = e - 1);
var o = l.getItem(t.id, "skill");
this.skillName.string = c.getText(o.Name);
if (3 != o.Type1) {
this.lvTxt.string = c.getText(471) + t.lv + (t.plus ? "+" + t.plus : "");
var i = l.getSkillLvData(t.lv);
this.evalTxt.string = c.getText(i.SkillEvaluate);
} else {
this.lvTxt.string = "";
this.evalTxt.string = "";
}
this.checkMark.active = t.on;
};
e.prototype.onClicked = function() {
r.MessageCenter.dispatch(a.EvName.SELECT_INHERIT_SKILL, this.index);
};
n([ d(cc.Label) ], e.prototype, "skillName", void 0);
n([ d(cc.Label) ], e.prototype, "lvTxt", void 0);
n([ d(cc.Label) ], e.prototype, "evalTxt", void 0);
n([ d(cc.Node) ], e.prototype, "checkMark", void 0);
n([ d(cc.Node) ], e.prototype, "togglebtn", void 0);
return n([ h ], e);
}(cc.Component);
o.InheritSkillItem = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],