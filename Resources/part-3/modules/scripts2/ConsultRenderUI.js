ConsultRenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ddbcf922XFAsIkEofYhY0Yb", "ConsultRenderUI");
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
o.ConsultRenderUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.label1 = null;
e.label2 = null;
e.label3 = null;
e.button = null;
e.tag = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tag = 0;
this.bg = this.getPathByNode("bg");
this.label1 = this.getPathByNode("label2");
this.label2 = this.getPathByNode("label1");
this.label3 = this.getPathByNode("label3");
this.button = this.getPathByNode("button");
this.button.getComponentInChildren(cc.Label).string = a.getText(406);
this.addButtonListen(this.button, this, this.onClick);
this.addButtonListen(this.node, this, this.onSelect);
};
e.prototype.start = function() {
this.changeItem();
};
e.prototype.onSelect = function() {
c.MessageCenter.dispatch(l.EvName.CONSULT_SELECT_ITEM, {
tag: this.tag
});
};
e.prototype.onClick = function() {
this.data.isLearning ? c.MessageCenter.dispatch(l.EvName.STOP_LEARNING_SKILL, this.data) : c.MessageCenter.dispatch(l.EvName.LEARN_SKILL, this.data);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag = e;
};
e.prototype.changeItem = function() {
var t = r.getItem(this.data.id, "skill");
this.label1.getComponent(cc.Label).string = a.getText(t.Name);
if (this.data.lv <= 0) {
this.label2.getComponent(cc.Label).string = a.getText(407);
this.label3.getComponent(cc.Label).string = "";
} else if (3 == t.Type1) {
this.label2.getComponent(cc.Label).string = a.getText(408);
this.label3.getComponent(cc.Label).string = "";
} else {
this.label2.getComponent(cc.Label).string = a.getText(471) + this.data.lv + "(" + this.data.pgr + "%)";
var e = r.getItem(this.data.lv, "level");
this.label3.getComponent(cc.Label).string = e ? a.getText(e.SkillEvaluate) : "";
}
this.label3.active = !(9 == this.data.id);
this.bg.active = this.data.selected;
if (this.data.selected) if (this.data.isLearning) {
this.button.active = this.data.isLearning;
this.button.getComponentInChildren(cc.Label).string = a.getText(333);
} else {
this.button.active = !this.data.isLearning && this.data.selected && (3 != t.Type1 || this.data.lv <= 0);
this.button.getComponentInChildren(cc.Label).string = a.getText(406);
} else this.button.active = !1;
};
return n([ h ], e);
}(p.UIComponent);
o.ConsultRenderUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0
} ],