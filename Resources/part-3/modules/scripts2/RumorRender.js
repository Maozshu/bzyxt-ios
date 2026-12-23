RumorRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "25e5e9MrnxM7K64oxRG90mB", "RumorRender");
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
o.RumorRender = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hearsay_background0_label = null;
e.hearsay_background0_end = null;
e.hearsay_background0_B_gongfu = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.hearsay_background0_label = this.getPathByNode("hearsay_background0/label");
this.hearsay_background0_end = this.getPathByNode("hearsay_background0/end");
this.hearsay_background0_B_gongfu = this.getPathByNode("hearsay_background0/B_gongfu");
};
e.prototype.setData = function(t) {
this.hearsay_background0_label.getComponent(cc.Label).string = a.getText(t.des);
this.hearsay_background0_end.active = t.state;
var e = this;
c.default.colorBd.load("npcs/" + t.icon, cc.SpriteFrame, function(t, o) {
e.hearsay_background0_B_gongfu.getComponent(cc.Sprite).spriteFrame = o;
});
};
return n([ l ], e);
}(r.UIComponent);
o.RumorRender = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],