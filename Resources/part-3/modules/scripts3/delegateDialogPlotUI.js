delegateDialogPlotUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "094a3D4ZBdJvYOAZ0Ws02hT", "delegateDialogPlotUI");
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
o.delegateDialogPlotUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../mgrs3/DelegateMgr"), l = t("../../model3/DelegateModel"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bubble = null;
e.textStr = null;
e.bubbleText = null;
e.bubbleTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bubble = this.getPathByNode("bubble");
this.bubbleText = this.getPathByNode("bubble/label");
this.textStr = this.getPathByNode("Label");
this.bubble.active = !1;
this.textStr.active = !1;
};
e.prototype.onEnable = function() {
this.openTextStr();
};
e.prototype.openTextStr = function() {
this.textStr.active = !0;
this.textStr.getComponent(cc.Label).string = p.DelegateMgr.strLabel;
};
e.prototype.closeBubble = function() {
this.bubble.active = !1;
};
e.prototype.bubblePanel = function() {
var t = this;
this.bubble.active = !0;
var e, o = cc.assetManager.getBundle("delegateBundle"), i = this.bubble.getComponent(cc.Sprite).spriteFrame;
i && (e = i.getTexture());
e || o.load("resource/popo", cc.SpriteFrame, function(e, o) {
t.bubble.getComponent(cc.Sprite).spriteFrame = o;
});
this.unschedule(this.closeBubble);
var s = l.DelegateModel.helperId, n = a.getItem(s, "helper").dialogue, c = n[Math.floor(Math.random() * (n.length - 1))];
this.bubbleText.getComponent(cc.Label).string = r.getText(c);
this.scheduleOnce(function() {
t.closeBubble();
}, 2);
};
e.prototype.update = function(t) {
if (p.DelegateMgr.isWorking || !p.DelegateMgr.isBackPot && !p.DelegateMgr.isWorking) {
this.bubbleTime += t;
if (this.bubbleTime >= 6) {
this.bubbleTime = 0;
this.bubblePanel();
}
} else !p.DelegateMgr.isBackPot || !p.DelegateMgr.isAward && l.DelegateModel.isAward() || (this.textStr.active = !1);
};
return n([ u ], e);
}(c.UIComponent));
o.delegateDialogPlotUI = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel"
} ],