SkillTreeLineItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "341e7c1MIFFOIHjYfLfK+oO", "SkillTreeLineItem");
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
o.SkillTreeLineItem = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, l = c.property, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.posNode1 = null;
e.skillItem = null;
e.graspLine = null;
e.line = null;
e.posNode2 = null;
e.hasGrasp = !1;
e.hasAdvance = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.skillItem.removeFromParent(!1);
this.cf = this.data;
this.setMyData();
this.loadItem(this.posNode1, this.cf.skillid);
if (this.hasGrasp) {
this.graspLine.active = !0;
this.loadItem(this.posNode2, this.cf.skillid, !1);
} else if (this.hasAdvance) {
this.line.active = !0;
this.loadItem(this.posNode2, this.advanceSkillId);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.skillItem.destroy();
};
e.prototype.loadItem = function(t, e, o) {
void 0 === o && (o = !0);
t.removeAllChildren();
var i = cc.instantiate(this.skillItem);
i.getComponent("SkillTreeSkillItem").setData(e, o);
t.addChild(i);
};
e.prototype.setMyData = function() {
var t = r.getTable("skill_tree");
for (var e in t) {
var o = t[e];
o.skillid == this.cf.skillid && 2 == o.preskill[0] && (this.hasGrasp = !0);
if (1 == o.preskill[0] && o.preskill[1] == this.cf.skillid) {
this.hasAdvance = !0;
this.advanceSkillId = o.skillid;
}
}
};
n([ l(cc.Node) ], e.prototype, "posNode1", void 0);
n([ l(cc.Node) ], e.prototype, "skillItem", void 0);
n([ l(cc.Node) ], e.prototype, "graspLine", void 0);
n([ l(cc.Node) ], e.prototype, "line", void 0);
n([ l(cc.Node) ], e.prototype, "posNode2", void 0);
return n([ p ], e);
}(a.UIComponent);
o.SkillTreeLineItem = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],