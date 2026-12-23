BreakListShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c2463XWFLNH3pdlwzWyyy11", "BreakListShowUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "skillsUI/BreakListShowUI";
e.itemTemplate = null;
e.content = null;
e.skillList = [];
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("ItemCell");
this.content = this.getPathByNode("scrollview/view/content");
};
e.prototype.start = function() {
this.setSource(this.data);
};
e.prototype.setSource = function(t) {
this.skillList = t;
this.index = 0;
this.content.destroyAllChildren();
};
e.prototype.update = function() {
if (this.index < this.skillList.length) {
var t = a.getItem(this.skillList[this.index].skillID, "skill"), e = a.getItem(this.skillList[this.index].lv, "level"), o = cc.instantiate(this.itemTemplate), i = o.getChildByName("nameTxt").getComponent(cc.Label), s = o.getChildByName("lvTxt").getComponent(cc.Label);
i.string = c.getText(t.Name);
s.string = c.getText(e.SkillEvaluate);
this.content.addChild(o);
o.active = !0;
this.index++;
}
};
return n([ p ], e);
}(r.UIComponent));
o.default = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],