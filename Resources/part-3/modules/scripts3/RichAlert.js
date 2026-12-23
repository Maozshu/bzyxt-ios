RichAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5cdb3/9w7VFDZJgFrUKbISn", "RichAlert");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("frame");
this.title = this.getPathByNode("frame/title").getComponent(cc.RichText);
this.des = this.getPathByNode("frame/label").getComponent(cc.RichText);
this.btnBox = this.getPathByNode("frame/btnBox");
this.btnTemplate = this.getPathByNode("btn");
this.title.string = "";
};
e.prototype.showMsg = function(t) {
var e = this.bg.height;
this.des.string = t.msg;
var o = this.des.node.height;
if (void 0 === t.title) o += 50; else {
this.title.string = t.title;
var i = this.title.getComponent(cc.Widget);
o += this.title.node.height + i.top + 30;
}
this.btnBox.destroyAllChildren();
if (void 0 === t.btns || void 0 === t.onClick) o += 40; else {
this.clickCallback = t.onClick;
for (var s = Math.min(t.btns.length, 3), n = 0; n < s; n++) {
var r = cc.instantiate(this.btnTemplate);
this.btnBox.addChild(r);
r.active = !0;
this.addButtonListen(r, this, this.onClickBtn, t.btns[n].flag);
var a = r.getChildByName("Label").getComponent(cc.Label);
a.string = t.btns[n].name;
if (void 0 !== t.btns[n].color) {
var c = t.btns[n].color;
a.node.color = cc.color(c[0], c[1], c[2]);
}
void 0 !== t.btns[n].enabled && (r.getComponent(cc.Button).enabled = t.btns[n].enabled);
1 == s ? r.setPosition(0, 0) : 2 == s ? r.setPosition(240 * n - 120, 0) : r.setPosition(170 * n - 170, 0);
}
var p = this.btnBox.getComponent(cc.Widget);
o += this.btnBox.height + p.bottom + 20;
}
o > e && (this.bg.height = o);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
this.clickCallback(e);
r.PopUpMgr.removePopUp(this.node);
};
return n([ c ], e);
}(a.UIComponent);
o.default = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],