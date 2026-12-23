AlertWithIcon: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2108cm5UytG/quQMoPWq6ji", "AlertWithIcon");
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
o.AlertWithIcon = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = cc._decorator, l = c.ccclass, p = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desLabel = null;
e.itemTemplate = null;
e.btnTemplate = null;
e.itemContent = null;
e.itemContentS = null;
e.scrollView = null;
e.btnContent = null;
e.closeCB = null;
e.cb = null;
e.prefabName = "homeSim/InnManage/AlertWithIcon";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.desLabel = this.getPathByNode("bg/des").getComponent(cc.Label);
this.itemContentS = this.getPathByNode("bg/scrollview/view/content");
this.itemTemplate = this.getPathByNode("item");
this.btnTemplate = this.getPathByNode("btn");
this.itemContent = this.getPathByNode("bg/content");
this.btnContent = this.getPathByNode("bg/btnLayout");
};
e.prototype.setShowData = function(t, e, o, i, s) {
this.desLabel.string = t;
if (0 == e.length) {
this.itemContent.active = !1;
this.itemContentS.active = !1;
} else {
var n = this.itemContent;
if (e.length > 5) {
n.active = !1;
n = this.itemContentS;
} else this.itemContentS.parent.parent.active = !1;
for (var r = 0; r < e.length; r++) {
var a = cc.instantiate(this.itemTemplate);
n.addChild(a);
var c = e[r].icon;
if (c) {
var l = a.getChildByName("icon");
l.active = !0;
l.getComponent(cc.Sprite).spriteFrame = c;
}
a.getChildByName("des").getComponent(cc.Label).string = e[r].des;
}
}
if (0 == o.length) this.btnContent.active = !1; else {
i && (this.cb = i);
for (r = 0; r < o.length; r++) {
a = cc.instantiate(this.btnTemplate);
this.btnContent.addChild(a);
a.getChildByName("label").getComponent(cc.Label).string = o[r].name;
this.addButtonListen(a, this, this.onClickBtn, o[r].flag);
}
}
s && (this.closeCB = s);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
this.cb && this.cb(e);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.closeCB && this.closeCB();
};
return n([ l ], e);
}(r.UIComponent));
o.AlertWithIcon = p;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],