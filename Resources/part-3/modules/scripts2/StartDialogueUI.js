StartDialogueUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dcf196kVf9A6oBoHH+FeAVh", "StartDialogueUI");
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
o.StartDialogueUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/mgrs/LayerMgr"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.textLabel = null;
e.prefabName = "Login/StartDialogueUI";
e.wordIndex = 0;
e.timeIdAy = [];
e.isComplete = !1;
e.isPlayText = !0;
e.currentShowStr = "";
return e;
}
e.prototype.start = function() {
this.wordIndex = 0;
this.isComplete = !1;
this.isPlayText = !0;
var t = this, e = l.getText(4046);
e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = e + "\n\n" + l.getText(4047)) + "\n" + l.getText(4048)) + "\n" + l.getText(4049)) + "\n" + l.getText(4050)) + "\n" + l.getText(4051)) + "\n" + l.getText(4052)) + "\n" + l.getText(4053)) + "\n" + l.getText(4054)) + "\n" + l.getText(4055)) + "\n" + l.getText(4056)) + "\n" + l.getText(4057)) + "\n" + l.getText(4058)) + "\n" + l.getText(4059);
this.textLabel.string = "";
this.node.on(cc.Node.EventType.TOUCH_END, function() {
t.nextPage();
}, this);
this.currentShowStr = e;
this.typerEffect(this.textLabel, this.currentShowStr, 40, function() {
t.isComplete = !0;
for (var e = t.currentShowStr.split("").length, o = 0; o < e; o++) clearTimeout(t.timeIdAy[o]);
t.isPlayText || (t.textLabel.string = t.currentShowStr);
t.wordIndex = 0;
t.timeIdAy = [];
});
};
e.prototype.typerEffect = function(t, e, o, i) {
for (var s = e.split(""), n = s.length, r = this, a = 0; a < n; ++a) {
var c = setTimeout(function() {
t.string = t.string + s[r.wordIndex++];
r.isPlayText ? parseInt(r.wordIndex) > n - 1 && null != i && i() : i();
}, o * a);
r.timeIdAy.push(c);
}
};
e.prototype.nextPage = function() {
var t = this;
if (this.isPlayText) this.isPlayText = !1; else if (t.isComplete) {
t.isComplete = !1;
var e = setTimeout(function() {
clearTimeout(e);
a.PopUpMgr.removePopUp(t.node);
c.default.prefabs.load("Login/CreateRoleUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, p.LayerMgr.topLayer, 0);
});
}.bind(this), 1e3);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
};
n([ u(cc.Label) ], e.prototype, "textLabel", void 0);
return n([ d ], e);
}(r.UIComponent);
o.StartDialogueUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0
} ],