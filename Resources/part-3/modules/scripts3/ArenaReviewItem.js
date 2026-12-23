ArenaReviewItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1caaehL5k9LzpwUZHt9MdmO", "ArenaReviewItem");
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
o.ArenaReviewItem = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../model3/ArenaTeamModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnCross = null;
e.personName = null;
e.level = null;
e.btnAccept = null;
e.idx = -1;
e.inited = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.personName = this.getPathByNode("personName").getComponent(cc.Label);
this.level = this.getPathByNode("level").getComponent(cc.Label);
this.addButtonListen(this.btnCross, this, this.onClickCross);
this.addButtonListen(this.btnAccept, this, this.onClickAccept);
};
e.prototype.start = function() {
this.initialize();
};
e.prototype.initialize = function() {
this.inited = !0;
var t = this.data.RoleName, e = p.getItem(this.data.WuGongLevel, "level"), o = c.getText(e.SkillEvaluate);
t.length > 0 && (this.personName.string = t);
o.length > 0 && (this.level.string = o);
if (this.data.del) {
this.btnCross.active = !1;
this.btnAccept.active = !1;
}
};
e.prototype.setData = function(t) {
this.data = t;
this.inited && this.initialize();
};
e.prototype.onClickCross = function() {
this.onSelect(!1);
};
e.prototype.onClickAccept = function() {
var t = this;
r.default.showPrompt(c.getText(9702), function() {
t.onSelect(!0);
});
};
e.prototype.onSelect = function(t) {
var e = this.data.RoleId;
e && (t ? l.ArenaTeamModel.reqAnswerApply(e) : l.ArenaTeamModel.reqDeleteApply(e));
};
n([ d(cc.Node) ], e.prototype, "btnCross", void 0);
n([ d(cc.Node) ], e.prototype, "btnAccept", void 0);
return n([ u ], e);
}(a.UIComponent);
o.ArenaReviewItem = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel"
} ],