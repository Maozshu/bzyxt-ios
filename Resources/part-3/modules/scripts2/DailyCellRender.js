DailyCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "59271sXV3RFu69XdrlYoedd", "DailyCellRender");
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
o.DailyCellRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.dailyText = null;
e.showUncheck = null;
e.obj = {};
e.index = 0;
e.remove = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.showUncheck = this.node.getChildByName("uncheckBg");
this.showUncheck.active = !0;
this.dailyText = this.showUncheck.getChildByName("taskText");
this.node.show = this.show.bind(this);
};
e.prototype.show = function(t) {
this.obj = t;
this.dailyText.getComponent(cc.Label).string = this.obj.taskDes;
this.dailyText.getComponent(cc.Label)._forceUpdateRenderData();
this.node.getComponent(cc.Layout).updateLayout();
this.node.getChildByName("uncheckBg").getComponent(cc.Layout).updateLayout();
};
e.prototype.onRemove = function() {
this.remove && this.remove(this.index);
};
e.prototype.start = function() {};
e.prototype.setData = function(e, o, i, s, n) {
void 0 === s && (s = 0);
void 0 === n && (n = !1);
t.prototype.setData.call(this, e, o, i, s, n);
this.obj = e;
this.dailyText.getComponent(cc.Label).string = this.obj.taskDes;
};
return n([ a ], e);
}(r.UIComponent);
o.DailyCellRender = c;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],