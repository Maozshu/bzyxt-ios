RogueSuitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "76c0bp1xFdBn7Agb2DPREOo", "RogueSuitUI");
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
o.RogueSuitUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../utils3/RogueUtil"), p = t("../../../model3/vos/RogueRoleInfo"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/reward/RogueSuitUI";
e.effect = null;
e.part = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.effect = this.getPathByNode("bg/scrollview/view/content/effect").getComponent(cc.Label);
this.part = this.getPathByNode("bg/scrollview/view/content/part").getComponent(cc.RichText);
var e = l.getItem(this.data, "rogue_suit");
this.effect.string = a.getText(e.description);
this.part.string = this.getAllSuitPartStr(this.data);
};
e.prototype.getAllSuitPartStr = function(t) {
var e = l.getTable("rogue_item"), o = "";
for (var i in e) {
var s = e[i];
e[i].suit == t && (o = o + this.getSuitPartStr(parseInt(i), s) + "\n");
}
return o;
};
e.prototype.getSuitPartStr = function(t, e) {
return "<color=" + (p.RogueRoleInfo.getPreciousNum(t) <= 0 ? "7e7e7e" : c.RogueUtil.getHEX(e.rare)) + ">" + a.getText(e.name) + "</c>";
};
return n([ h ], e);
}(r.UIComponent);
o.RogueSuitUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],