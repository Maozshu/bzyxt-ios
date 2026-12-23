EveryDayRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0fd5/EPQFAWJweTC8xQ7f2", "EveryDayRender");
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
o.EveryDayRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.contentStr = null;
e.activeId = -1;
e.data = {};
e.numTime = 0;
return e;
}
e.prototype.setData = function(t, e) {
this.activeId = t;
this.data = {};
this.numTime = e;
this.data = a.getItem(this.activeId, "daily_active_tips");
if (2 == this.activeId || 3 == this.activeId) {
var o = c.RoleBaseInfo.isvip ? 4 : 3, i = r.getText(this.data.title).replace(/\[1\]/, this.numTime).replace(/\[2\]/, o);
this.contentStr.string = i;
} else this.contentStr.string = r.getText(this.data.title).replace(/\[1\]/, this.numTime);
};
e.prototype.onCheckInfo = function() {
l.default.show(r.getText(this.data.description));
};
n([ u(cc.Label) ], e.prototype, "contentStr", void 0);
return n([ d ], e);
}(p.UIComponent);
o.EveryDayRender = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],