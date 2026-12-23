RogueAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f43f0HPpbFNsqeCAo9xLO62", "RogueAlertUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueAlertUI";
e.des = null;
e.btnNode = null;
e.btnContent = null;
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.des = this.getPathByNode("des");
this.btnNode = this.getPathByNode("btnNode");
this.btnContent = this.getPathByNode("btnContent");
this.btnNode.active = !1;
};
e.prototype.setContent = function(t) {
this.des.getComponent(cc.Label).string = t;
};
e.prototype.setBtns = function(t, e) {
var o = this;
if (t) {
this.callback = e;
for (var i = t.length, s = 0; s < i; s++) {
var n = t[s], r = cc.instantiate(this.btnNode);
r.active = !0;
this.btnContent.addChild(r);
this.addButtonListen(r, this, function(t) {
o.callback && o.callback(t.node.tag1);
a.PopUpMgr.removePopUp(o.node);
}, n.flag);
var c = r.getChildByName("label"), p = c.getComponent(cc.Label);
p.string = n.name;
p._forceUpdateRenderData();
var l = 0;
n.hasOwnProperty("goldNum") && (l = n.goldNum);
var h = r.getChildByName("goldIcon"), u = r.getChildByName("goldNum");
h.active = l > 0;
u.active = l > 0;
u.getComponent(cc.Label).string = "" + l;
var d = 120, g = c.width;
g + 40 > d && (d = g + 40);
r.width = d;
r.height = 65;
3 == i ? 0 == s ? r.setPosition(cc.v3(r.position.x - 110, 80, 0)) : 1 == s ? r.setPosition(cc.v3(0, 0, 0)) : 2 == s && r.setPosition(cc.v3(r.position.x + 110, 80, 0)) : r.setPosition(cc.v3(120 * s - (i - s - 1) * (this.node.width - 360) / 2, 0, 0));
}
}
};
return n([ p ], e);
}(r.UIComponent));
o.default = l;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],