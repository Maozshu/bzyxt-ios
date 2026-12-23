GuestNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a9d9ctIR3tBzqaOu6VkgwFb", "GuestNpc");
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
o.GuestNpc = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../models/MarryModel"), l = t("./Npc"), c = t("../../gui/uicomponents/Alert"), p = t("../../mgrs/StoryDialogMgr"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.reaction = function() {
var t = this._npcData.guestsid;
s.MarryModel.guestNpcAy.indexOf(t) >= 0 ? c.default.show(a.getText(this._npcData.talk)) : p.default.addDialogEvent(this._npcData.dialog, 0, function() {
s.MarryModel.reqMarryAward(t);
});
};
return r([ h ], e);
}(l.Npc);
o.GuestNpc = u;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../models/MarryModel": "MarryModel",
"./Npc": "Npc"
} ],