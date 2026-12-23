RogueDifficultyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d60487TRcdEgo8xTMxtiV1G", "RogueDifficultyUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueDifficultyUI = void 0;
var c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/utils/EvName"), u = t("../../../model3/RogueModel"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../scripts/mgrs/TimeMgr"), f = cc._decorator, y = f.ccclass, v = f.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/entrance/RogueDifficultyUI";
e.scroll = null;
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.loadItems();
var e = Math.max.apply(Math, a(u.RogueModel.unlockDifficultys)), o = (this.item.height + this.content.getComponent(cc.Layout).spacingY) * (e - 1);
this.scroll.getComponent(cc.ScrollView).setContentPosition(new cc.Vec2(0, o));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
var t = d.getTable("rogue_level");
for (var e in t) if (!(t[e].season > u.RogueModel.season)) {
var o = cc.instantiate(this.item);
this.setItem(o, t[e]);
this.content.addChild(o);
}
for (var i = 0; i < 2; i++) {
o = cc.instantiate(this.item);
this.setItem(o);
this.content.addChild(o);
}
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1;
if (!(e < 0) && 1 != d.getItem(e, "rogue_level").locked && u.RogueModel.isUnlockDifficulty(e)) {
c.MessageCenter.dispatch(h.EvName.ROGUE_CHOOSE_DIFFICULTY, e);
p.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.setItem = function(t, e) {
var o = !1, i = -1;
void 0 === e && (o = !0);
e && (i = e.id);
var s = i > 0 && e.locked > 1 && !u.RogueModel.isUnlockDifficulty(i) && m.TimeMgr.getSTimestamp() < e.locked;
this.addButtonListen(t, this, this.onClickItem, i);
t.getChildByName("lock").active = i < 0 || !u.RogueModel.isUnlockDifficulty(i);
var n = s ? g.getText(6016962) : o ? g.getText(6003426) : g.getText(e.chapter);
t.getChildByName("name").getComponent(cc.Label).string = n;
t.getChildByName("warm").active = s;
};
n([ v(cc.Node) ], e.prototype, "scroll", void 0);
n([ v(cc.Node) ], e.prototype, "content", void 0);
n([ v(cc.Node) ], e.prototype, "item", void 0);
return n([ y ], e);
}(l.UIComponent);
o.RogueDifficultyUI = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],