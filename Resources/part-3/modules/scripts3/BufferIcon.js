BufferIcon: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1efbfj7FehEGLic+mUmlBBj", "BufferIcon");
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
o.BufferIcon = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/mgrs/BundleMgr"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.burrerData = {};
e.roundTxt = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.roundTxt = this.getPathByNode("bufname").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onTipCallBack);
};
e.prototype.start = function() {
this.burrerData.buffid < 12 ? this.setSpriteFrameName(this.node, "dafuweng/dice_ui", "dice_buff" + this.burrerData.buffid, null, l.default.monolopBundle) : this.setSpriteFrameName(this.node, "dafuweng/trade", "dice_buff" + this.burrerData.buffid, null, l.default.monolopBundle);
this.roundTxt.string = 12 != this.burrerData.buffid ? "x" + this.burrerData.surplusRound.toString() : "";
};
e.prototype.setData = function(t) {
this.burrerData = t;
};
e.prototype.onTipCallBack = function() {
var t = a.getItem(this.burrerData.buffid, "dicebuff");
p.default.show(c.getText(t.text).replace(/\[1\]/, this.burrerData.value));
};
return n([ u ], e);
}(r.UIComponent));
o.BufferIcon = d;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0
} ],