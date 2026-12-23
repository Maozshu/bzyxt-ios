SkillTreeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bed2eXT4kdEXoRH7/PBtLxT", "SkillTreeUI");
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
o.SkillTreeUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = cc._decorator, l = p.ccclass, h = p.property, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/SkillTree";
e.btnBack = null;
e.title = null;
e.posNodes = [];
e.typeItem = null;
e.assets = [];
e.sect = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.typeItem.removeFromParent(!1);
this.title = this.getPathByNode("UINode/title").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.sect = this.data;
this.title.string = r.getSchool(this.sect) + r.getText(6001774);
this.loadItems();
};
e.prototype.start = function() {
for (var t = 0; t < this.assets.length; t++) this.assets[t].addRef();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.typeItem.destroy();
for (var e = 0; e < this.assets.length; e++) this.assets[e].decRef();
};
e.prototype.loadItems = function() {
for (var t = [ 1, 3, 4 ], e = 0; e < t.length; e++) {
this.posNodes[e].removeAllChildren();
var o = cc.instantiate(this.typeItem);
o.getComponent("SkillTreeTypeItem").setData(this.sect, t[e]);
this.posNodes[e].addChild(o);
}
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ h(cc.Node) ], e.prototype, "btnBack", void 0);
n([ h([ cc.Node ]) ], e.prototype, "posNodes", void 0);
n([ h(cc.Node) ], e.prototype, "typeItem", void 0);
n([ h([ cc.SpriteFrame ]) ], e.prototype, "assets", void 0);
return n([ l ], e);
}(a.UIComponent);
o.SkillTreeUI = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],