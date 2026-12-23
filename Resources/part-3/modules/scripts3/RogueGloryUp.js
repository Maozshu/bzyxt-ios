RogueGloryUp: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e99a9+QEDZGO7gulT/0UUs6", "RogueGloryUp");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/glory/RogueGloryUp";
e.icon_0 = null;
e.icon_1 = null;
e.name_0 = null;
e.name_1 = null;
e.arrow = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.icon_0 = this.getPathByNode("current");
this.icon_1 = this.getPathByNode("new");
this.name_0 = this.getPathByNode("current/name");
this.name_1 = this.getPathByNode("new/name");
this.arrow = this.getPathByNode("arrow");
var e = this.getPathByNode("close");
this.addButtonListen(e, this, this.onClickBtn);
};
e.prototype.setRank = function(t, e) {
var o = a.getItem(e, "rogue_reputation");
this.name_1.getComponent(cc.Label).string = r.getText(o.name);
this.setSpriteFrame(this.icon_1, "ui/rogue/" + o.icon);
if (t > 0) {
var i = a.getItem(t, "rogue_reputation");
this.name_0.getComponent(cc.Label).string = r.getText(i.name);
this.setSpriteFrame(this.icon_0, "ui/rogue/" + i.icon);
} else {
this.icon_0.active = !1;
this.arrow.active = !1;
this.icon_1.x = 0;
}
};
e.prototype.onClickBtn = function() {
c.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(p.UIComponent));
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],