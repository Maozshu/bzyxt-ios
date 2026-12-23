TrickShowSkillUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "62e85p1RJNHLrE52B65hIL6", "TrickShowSkillUI");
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
o.TrickShowSkillUI = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../../scripts/battlesystem/SkillTypes"), c = t("../../../../model3/TrickLotteryModel"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillScroll = null;
e.noneLabel = null;
e.content = null;
e.skillItem = null;
e.skillType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillItem.removeFromParent(!1);
this.noneLabel = this.getPathByNode("noneLabel").getComponent(cc.Label);
this.loadSkills(a.FIST);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.skillItem.destroy();
};
e.prototype.loadSkills = function(t) {
this.skillType = t;
var e = c.TrickLotteryModel.getTypeSkills(this.skillType);
if (0 == e.length) {
this.skillScroll.active = !1;
this.noneLabel.node.active = !0;
} else {
this.skillScroll.active = !0;
this.noneLabel.node.active = !1;
this.content.removeAllChildren();
for (var o = 0; o < e.length; o++) {
var i = cc.instantiate(this.skillItem);
i.getComponent("TrickShowSkillItem").setData(e[o]);
this.content.addChild(i);
}
}
};
n([ h(cc.Node) ], e.prototype, "skillScroll", void 0);
n([ h(cc.Node) ], e.prototype, "content", void 0);
n([ h(cc.Node) ], e.prototype, "skillItem", void 0);
return n([ l ], e);
}(r.UIComponent);
o.TrickShowSkillUI = u;
cc._RF.pop();
}, {
"../../../../../scripts/battlesystem/SkillTypes": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],