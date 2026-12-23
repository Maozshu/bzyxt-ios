GoodEvilPostEditor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5870GtqKdEq5lU9sK2lvij", "GoodEvilPostEditor");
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
o.GoodEvilPostEditor = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts2/ui/school/PostEditor"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/SchoolModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/models/RoleOtherInfo"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilBoard/GoodEvilPostEditor";
return e;
}
e.prototype.onEnterBtn = function() {
var t = this.editor.string;
if (null == t || "" == t || " " == t || "  " == t || "\n" == t) r.default.show(c.getText(879)); else if (d.RoleOtherInfo.hasAllBadWords(t)) r.default.show(c.getText("480")); else {
var e = p.filterWords(t);
l.SchoolModel.reqCreatPost(h.RoleBaseInfo.goodEvilCamp, h.RoleBaseInfo.userName, e);
}
u.PopUpMgr.removePopUp(this.node);
};
return n([ m ], e);
}(a.PostEditor));
o.GoodEvilPostEditor = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SchoolModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts2/ui/school/PostEditor": void 0
} ],