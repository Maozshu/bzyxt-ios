NewStoryEndingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "69e9fbMbUtAU78kwt5zlqsz", "NewStoryEndingUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("./ReincarnatMgr"), l = cc._decorator, p = l.ccclass, h = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.index = 0;
e.dataAy = [];
e.prefabName = "MissionIncomplete";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.index = 0;
};
e.prototype.update = function() {
if (!(this.index >= this.dataAy.length)) {
var t = cc.instantiate(this.itemTemplate);
t.getComponent("NewEndingRender").setData(this.dataAy[this.index]);
this.content.addChild(t);
this.index++;
}
};
e.prototype.setData = function(t) {
this.dataAy = t;
};
e.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.startInheritChildren = function() {
r.PopUpMgr.removePopUp(this.node);
c.ReincarnatMgr.openInheritSkillUI();
};
n([ h(cc.Node) ], e.prototype, "content", void 0);
n([ h(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ p ], e);
}(a.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"./ReincarnatMgr": "ReincarnatMgr"
} ],