StoryDetailsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8864emUR+RHE7ut+VWLQ+1L", "StoryDetailsUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.title = null;
e.des = null;
e.storyId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("bg/sv/view/content");
this.itemTemplate = this.getPathByNode("box/item");
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
};
e.prototype.start = function() {
var t = a.getTable("StoryChapter"), e = [];
for (var o in t) t[o].branchid == this.storyId && e.push(t[o]);
e.sort(function(t, e) {
return t.order < e.order ? -1 : 1;
});
for (var i = 0, s = 0; s < e.length; s++) {
var n = this.checkAchieved(e[s].taskid);
if (!n) break;
i++;
var r = cc.instantiate(this.itemTemplate);
this.content.addChild(r);
r.getChildByName("idxName").getComponent(cc.Label).string = c.getText(6013344).replace(/\[1\]/, e[s].order);
r.getChildByName("title").getComponent(cc.Label).string = c.getText(e[s].title);
r.getChildByName("des").getComponent(cc.Label).string = c.getText(e[s].des);
r.getChildByName("fin").active = n;
r.getChildByName("tipSpr").active = n;
}
var p = a.getItem(this.storyId, "circle_branch");
this.title.string = c.getText(p.title);
this.des.string = c.getText(6013345).replace(/\[1\]/, i).replace(/\[2\]/, e.length);
};
e.prototype.checkAchieved = function(t) {
for (var e = t.split("|"), o = e[1].split(","), i = parseInt(e[0]), s = p.RoleBaseInfo.finishTaskObj, n = 0, r = 0; r < o.length && !(s.hasOwnProperty(o[r]) && ++n >= i); r++) ;
return n >= i;
};
e.prototype.setData = function(t) {
this.storyId = t;
};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],