RumorListInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b13biC8f9EIaE+bbYL9CBt", "RumorListInfoUI");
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
o.RumorListInfoUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator, l = c.ccclass, p = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "noticeboard/NoticeBoardHearsayUI";
e.cellRender = null;
e.shopState = !1;
e.sprite_button1 = null;
e.listview = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.listview = this.getPathByNode("sprite/TitleScrollView/view/content");
this.cellRender = this.getPathByNode("sprite/TitleScrollView/view/content/item");
this.sprite_button1 = this.getPathByNode("btnNode/button1");
this.addButtonListen(this.sprite_button1, this, this.onCloseCallBack);
};
e.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setStateData = function(t) {
this.shopState = t;
for (var e = this.getListData(), o = 0; o < e.length; o++) {
var i = cc.instantiate(this.cellRender);
i.active = !0;
var s = i.addComponent("RumorRender");
this.listview.addChild(i);
s.setData(e[o]);
}
};
e.prototype.getListData = function() {
return [ {
type: 7,
icon: 10163,
des: 4732,
state: this.shopState
}, {
type: 2,
icon: 1182,
des: 4731,
state: !1
}, {
type: 9,
icon: 1009,
des: 4733,
state: !1
} ];
};
return n([ l ], e);
}(a.UIComponent));
o.RumorListInfoUI = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],