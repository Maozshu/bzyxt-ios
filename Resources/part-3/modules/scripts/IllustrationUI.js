IllustrationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "81efaw6KN5Lr7f8NLS7U8rI", "IllustrationUI");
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
o.IllustrationUI = void 0;
var a = t("../../../uicomponents/UIComponent"), s = t("../../../../gameconfigs/LangMgr"), l = t("../../../../gameconfigs/CFMgr"), c = t("../../../../models/SkillTable"), p = t("../../../../core/ui/mgrs/PopUpMgr"), h = cc._decorator, u = h.ccclass, f = h.property, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.book = null;
e.titleStr = null;
e.scrollView = null;
e.assets = [];
e.doLoad = !1;
e.idx = 0;
e.curIndex = null;
e.skillAy = [];
e.prefabName = "network/settingUI/IllustrationUI";
e.rogueIllustraSkill = {
2: [],
3: [],
4: [],
5: [],
6: [],
7: [],
8: [],
9: []
};
e.rogueState = !1;
e.rogueSeason = 0;
e.roleSkill = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.start = function() {
if (this.rogueState) this.showRogueSkillData(); else {
this.rogueIllustraSkill = l.illustraSkill;
this.roleSkill = c.SkillTable.dic;
}
for (var t = 0; t < this.assets.length; t++) this.assets[t].addRef();
this.getSkillListData(4);
};
e.prototype.setData = function(t) {
this.rogueState = !0;
this.rogueSeason = t;
this.roleSkill = {};
};
e.prototype.showRogueSkillData = function() {
var t = l.illustraSkill1;
for (var e in t) {
var o = t[e], i = o.type, n = o.rogueSeason;
n > 0 && n <= this.rogueSeason && this.rogueIllustraSkill[i].push(o);
}
for (var r in this.rogueIllustraSkill) this.rogueIllustraSkill[r].sort(function(t, e) {
return t.id - e.id;
});
};
e.prototype.getSkillListData = function(t) {
this.content.removeAllChildren();
this.skillAy = [];
for (var e = this.rogueIllustraSkill[t], o = e.length, i = Math.ceil(o / 3), n = 0; n < i; n++) {
var r = [], a = 3 * n, l = 3 * n + 1, c = 3 * n + 2;
a < o && r.push(e[a]);
l < o && r.push(e[l]);
c < o && r.push(e[c]);
this.skillAy.push(r);
}
this.rogueState ? this.titleStr.string = "" : this.titleStr.string = s.getText([ 18, 19, 16, 396, 398, 397, 399, 400 ][t - 2]) + "(" + this.curLearnNum(t) + "/" + o + ")";
this.content.destroyAllChildren();
this.doLoad = !0;
this.idx = 0;
this.scrollView.scrollToTop();
};
e.prototype.update = function() {
if (this.doLoad) {
var t = cc.instantiate(this.itemTemplate);
this.content.addChild(t);
var e = this.skillAy[this.idx];
t.getChildByName("book1").removeFromParent();
for (var o = 0; o < 3; o++) if (o < e.length) {
var i = cc.instantiate(this.book);
i.getComponent(cc.Widget).horizontalCenter = .32 * o - .32;
t.addChild(i);
i.getComponent("BooksRender").setData(e[o], this.rogueState);
}
this.idx++;
this.doLoad = this.idx < this.skillAy.length;
}
};
e.prototype.curLearnNum = function(t) {
for (var e = this.rogueIllustraSkill[t], o = this.roleSkill, i = 0, n = 0; n < e.length; n++) o.hasOwnProperty(e[n].skillid) && i++;
return i;
};
e.prototype.onSelected = function(t, e) {
var o = parseInt(e);
if (this.curIndex != o) {
this.curIndex = o;
this.getSkillListData(o);
}
};
e.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.doLoad = !1;
this.itemTemplate.destroy();
for (var e = 0; e < this.assets.length; e++) this.assets[e].decRef();
};
r([ f(cc.Node) ], e.prototype, "content", void 0);
r([ f(cc.Node) ], e.prototype, "itemTemplate", void 0);
r([ f(cc.Node) ], e.prototype, "book", void 0);
r([ f(cc.Label) ], e.prototype, "titleStr", void 0);
r([ f(cc.ScrollView) ], e.prototype, "scrollView", void 0);
r([ f([ cc.SpriteFrame ]) ], e.prototype, "assets", void 0);
return r([ u ], e);
}(a.UIComponent);
o.IllustrationUI = d;
cc._RF.pop();
}, {
"../../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../gameconfigs/LangMgr": "LangMgr",
"../../../../models/SkillTable": "SkillTable",
"../../../uicomponents/UIComponent": "UIComponent"
} ],