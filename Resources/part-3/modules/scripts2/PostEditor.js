PostEditor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "64c36zV8YNJ04Pwqon1V9uk", "PostEditor");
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
o.PostEditor = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/UserModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/models/SchoolModel"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/models/RoleOtherInfo"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numLeft = null;
e.editor = null;
e.holder = null;
e.prefabName = "menpai/PostEditor";
return e;
}
e.prototype.start = function() {
this.numLeft.string = a.getText(857).replace(/\[1\]/, 100);
};
e.prototype.onEnterBtn = function() {
var t = this.editor.string;
if (null == t || "" == t || " " == t || "  " == t || "\n" == t) u.default.show(a.getText(879)); else if (g.RoleOtherInfo.hasAllBadWords(t)) u.default.show(a.getText("480")); else {
var e = c.filterWords(t);
d.SchoolModel.reqCreatPost(p.UserModel.entity.school, h.RoleBaseInfo.userName, e);
}
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCancleBtn = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.editBoxEditingDidBegan = function() {
this.holder.active = !1;
};
e.prototype.editBoxEditingDidEnded = function(t) {
cc.log("editBox  DidEnd !");
this.holder.active = t.length <= 0;
};
e.prototype.editBoxTextChanged = function(t) {
var e = t;
this.numLeft.string = a.getText(857).replace(/\[1\]/, 100 - e.length);
};
n([ v(cc.Label) ], e.prototype, "numLeft", void 0);
n([ v(cc.EditBox) ], e.prototype, "editor", void 0);
n([ v(cc.Node) ], e.prototype, "holder", void 0);
return n([ m ], e);
}(r.UIComponent);
o.PostEditor = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],