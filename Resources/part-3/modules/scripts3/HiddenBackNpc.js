HiddenBackNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "462d2kt/ZxKWJbDG8rXW9aa", "HiddenBackNpc");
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
o.HiddenBackNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/Npc"), c = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../model3/RogueModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.reaction = function() {
var t = this;
c.default.show(p.getText(6004387), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("682")
} ], function(e) {
if (0 == e) {
l.RogueModel.leaveHideFloor();
r.PopUpMgr.removePopUp(t.node);
}
});
};
return n([ h ], e);
}(a.Npc);
o.HiddenBackNpc = u;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../model3/RogueModel": "RogueModel"
} ],