BooksRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b47d9m+OUZMpZdlxiXyHdLb", "BooksRender");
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
o.BooksRender = void 0;
var a = t("../../../../models/SkillTable"), s = t("../../../../gameconfigs/CFMgr"), l = t("../../../../gameconfigs/LangMgr"), c = t("../../../../gameconfigs/AppData"), p = t("../../../uicomponents/UIComponent"), h = t("../../../../core/ui/mgrs/PopUpMgr"), u = t("../../../../mgrs/LayerMgr"), f = cc._decorator, d = f.ccclass, g = f.property, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bgSprite = null;
e.titleName = null;
e.learnImg = null;
e.bgFrames = [];
e.rogueState = !1;
e.rogueTitle = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleName = this.getPathByNode("label").getComponent(cc.Label);
this.rogueTitle = this.getPathByNode("rogueF");
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = !1);
this.data = t;
var o = a.SkillTable.dic, i = s.getItem(t.skillid.toString(), "skill");
this.titleName.string = i ? l.getText(i.Name) : "等着配表呢";
if (e) {
this.rogueState = e;
this.learnImg.node.active = !1;
} else if (o.hasOwnProperty(t.skillid)) {
var n = "learn";
c.lang == c.L_EN && (n = "learn_en");
this.setSpriteFrame(this.learnImg.node, n, !0, null, cc.assetManager.getBundle("illustrate"));
} else {
n = "unleran";
c.lang == c.L_EN && (n = "unleran_en");
this.setSpriteFrame(this.learnImg.node, n, !0, null, cc.assetManager.getBundle("illustrate"));
}
this.bgSprite.spriteFrame = this.bgFrames[parseInt(t.rare) - 1];
this.node.active = !0;
var r = !1;
if (this.rogueState) {
var p = s.getTable("rogue_book");
for (var h in p) if (p[h].skill.indexOf(t.skillid) >= 0) {
var u = p[h].lvunlock;
if (u > 0) {
r = !0;
var f = s.getItem(u, "rogue_level");
this.rogueTitle.getComponentInChildren(cc.Label).string = l.getText(6013560).replace(/\[1\]/, l.getText(f.chapter));
}
break;
}
}
this.rogueTitle.active = r;
};
e.prototype.onSelected = function() {
var t = this, e = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/ShowSkillUI1", cc.Prefab, function(o, i) {
var n = cc.instantiate(i), r = n.getComponent("ShowSkillUI1");
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer);
r.setData(e.data, t.rogueState);
});
};
r([ g(cc.Sprite) ], e.prototype, "bgSprite", void 0);
r([ g(cc.Label) ], e.prototype, "titleName", void 0);
r([ g(cc.Sprite) ], e.prototype, "learnImg", void 0);
r([ g(cc.SpriteFrame) ], e.prototype, "bgFrames", void 0);
return r([ d ], e);
}(p.UIComponent);
o.BooksRender = m;
cc._RF.pop();
}, {
"../../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../../gameconfigs/AppData": "AppData",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../gameconfigs/LangMgr": "LangMgr",
"../../../../mgrs/LayerMgr": "LayerMgr",
"../../../../models/SkillTable": "SkillTable",
"../../../uicomponents/UIComponent": "UIComponent"
} ],