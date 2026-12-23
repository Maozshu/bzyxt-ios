RogueCollectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "09903IUWiNEXrjOTrUjOAvL", "RogueCollectUI");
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
o.RogueCollectUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../mgrs3/RogueMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueCollectUI";
e.effect = null;
e.cover = null;
e.playing = !1;
e.tween_0 = null;
e.tween_1 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.effect = this.getPathByNode("animNode/bg/effect").getComponent(cc.Label);
this.cover = this.getPathByNode("cover");
this.cover.active = !0;
this.addButtonListen(this.cover, this, this.onClickCover);
this.showSuit(this.data);
};
e.prototype.onClickCover = function(t) {
if (!this.playing) {
var e = t.node.tag1;
this.tween_0 && this.tween_0.stop();
this.tween_1 && this.tween_1.stop();
e > 0 && this.showSuit(e);
}
};
e.prototype.showSuit = function(t) {
var e = this, o = a.getItem(t, "rogue_suit");
this.effect.string = c.getText(o.name) + ":" + c.getText(o.description);
this.playing = !0;
var i = this.getPathByNode("animNode");
i.setScale(.1);
var s = this.getPathByNode("animNode/anim"), n = s.scaleX;
s.setScale(n / .1);
cc.tween(i).to(.2, {
scale: 1.3
}).to(.1, {
scale: 1
}).call(function() {
e.playing = !1;
var t = p.RogueMgr.getNextCollectId();
e.cover.active = t > 0;
e.changButtonTag(e.cover, t);
}).start();
cc.tween(s).to(.2, {
scale: n / 1.3
}).to(.1, {
scale: n
}).start();
};
return n([ l ], e);
}(r.UIComponent);
o.RogueCollectUI = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../mgrs3/RogueMgr": "RogueMgr"
} ],