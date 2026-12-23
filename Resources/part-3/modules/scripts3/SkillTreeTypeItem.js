SkillTreeTypeItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "10c2aVYhYNLJJuyIeG2n2pz", "SkillTreeTypeItem");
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
o.SkillTreeTypeItem = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.lineLayout = null;
e.lineItem = null;
e.skillLayout = null;
e.skillLineItem = null;
e.sect = 1;
e.type = 1;
e.cfs = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lineItem.removeFromParent(!1);
this.skillLineItem.removeFromParent(!1);
this.nameLabel = this.getPathByNode("bg/name").getComponent(cc.Label);
this.setNameLabel();
this.setCfs();
this.setSpacingY();
this.loadLineItems();
this.loadSkillLineItem();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.lineItem.destroy();
this.skillLineItem.destroy();
};
e.prototype.setSpacingY = function() {
if (2 == this.cfs.length) {
this.lineLayout.getComponent(cc.Layout).spacingY = 200;
this.skillLayout.getComponent(cc.Layout).spacingY = 150;
} else {
this.lineLayout.getComponent(cc.Layout).spacingY = 125;
this.skillLayout.getComponent(cc.Layout).spacingY = 17;
}
};
e.prototype.loadSkillLineItem = function() {
this.skillLayout.removeAllChildren();
for (var t = 0; t < this.cfs.length; t++) {
var e = cc.instantiate(this.skillLineItem);
e.getComponent("SkillTreeLineItem").setData(this.cfs[t]);
this.skillLayout.addChild(e);
}
};
e.prototype.setLine = function(t, e) {
var o = 1, i = 1;
if (this.cfs.length % 2 == 1) {
e == (s = Math.floor(this.cfs.length / 2)) && (o = 1);
if (e < s) o = 2; else if (e > s) {
o = 2;
i = -1;
}
} else {
var s;
if (e < (s = this.cfs.length / 2)) o = 2; else {
o = 2;
i = -1;
}
}
this.setSpriteFrame(t, "ui/menpai/skill_tree/arrowtree_" + o.toString());
t.scaleY = i;
};
e.prototype.loadLineItems = function() {
this.lineLayout.removeAllChildren();
for (var t = 0; t < this.cfs.length; t++) {
var e = cc.instantiate(this.lineItem);
this.setLine(e, t);
this.lineLayout.addChild(e);
}
};
e.prototype.setData = function(t, e) {
this.sect = t;
this.type = e;
};
e.prototype.setCfs = function() {
var t = a.getTable("skill_tree"), e = [];
for (var o in t) {
var i = t[o];
i.sect == this.sect && i.skilltype == this.type && 0 == i.preskill.length && e.push(i);
}
this.cfs = e;
};
e.prototype.setNameLabel = function() {
this.nameLabel.string = r.getText({
1: 6001776,
3: 6001777,
4: 6001778
}[this.type]);
};
n([ h(cc.Node) ], e.prototype, "lineLayout", void 0);
n([ h(cc.Node) ], e.prototype, "lineItem", void 0);
n([ h(cc.Node) ], e.prototype, "skillLayout", void 0);
n([ h(cc.Node) ], e.prototype, "skillLineItem", void 0);
return n([ l ], e);
}(c.UIComponent);
o.SkillTreeTypeItem = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],