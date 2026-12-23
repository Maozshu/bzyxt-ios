OptionalTrickItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec892pkaclFKq+2RgSBUNv6", "OptionalTrickItem");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/AppData"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/models/SkillTable"), u = t("../../../utils3/EvName3"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.tip = null;
e.learn = null;
e.skillId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("nameLabel").getComponent(cc.Label);
this.tip = this.getPathByNode("");
this.learn = this.getPathByNode("learn");
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.showSkill = function(t) {
this.skillId = t;
var e = cc.assetManager.getBundle("illustrate");
this.setSpriteFrame(this.node, "book" + this.getRare(), !0, null, e);
var o = c.getItem(this.skillId, "skill");
if (o) {
this.nameLabel.string = p.getText(o.Name);
var i = h.SkillTable.dic.hasOwnProperty(this.skillId) ? "learn" : "unleran";
a.lang == a.L_EN && (i += "_en");
this.setSpriteFrame(this.learn, i, !0, void 0, e);
}
};
e.prototype.getRare = function() {
var t = c.getTable("illustartion");
for (var e in t) if (t[e].skillid == this.skillId) return t[e].rare;
return 1;
};
e.prototype.onClick = function() {
this.skillId > 0 && r.MessageCenter.dispatch(u.EvName3.OPTIONAL_CHOOSE_SKILL, this.skillId);
};
return n([ d ], e);
}(l.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../utils3/EvName3": "EvName3"
} ],