LetterUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7d3776H6nFEGK8/NqG+NsyT", "LetterUI");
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
o.LetterUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/models/TaskSystemMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/models/InventoryModel"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "noticeboard/LetterUI";
e.labelContent = null;
e.label = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.labelContent = this.getPathByNode("scrollview/view/content");
this.label = this.getPathByNode("Label");
this.node.on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
var t = this.data.Data1, e = a.default.judgeNoNpcTask(t).npcState;
e = l.RoleBaseInfo.finishTaskObj.hasOwnProperty(t);
this.labelContent.getComponent(cc.Label).string = r.getText(this.data.Data2);
this.label.getComponent(cc.Label).string = r.getText(e ? 982 : 981);
this.label.active = 61 != this.data.Effect;
l.RoleBaseInfo.requireTaskObj.hasOwnProperty(t) || e || p.InventoryModel.useItemFunc(this.data.ID, this.data.Effect, 1);
};
return n([ h ], e);
}(c.UIComponent);
o.LetterUI = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/TaskSystemMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],