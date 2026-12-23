RogueEliminateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6a741rdeWBPZYQWwf/6GgN+", "RogueEliminateUI");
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
o.RogueEliminateUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../model3/RogueModel"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../utils3/RogueUtil"), u = t("../../../../scripts/mgrs/BattleMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/crossLevel/RogueEliminateUI";
e.content = null;
e.item = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.startFight = function() {
u.BattleMgr.startRoguePVEFight({
npcID: p.RogueModel.nowTrunkData.n,
treasureId: h.RogueUtil.getEliminateTreasureId()
});
};
e.prototype.loadItems = function() {
var t = this;
this.content.removeAllChildren();
for (var e = h.RogueUtil.getNowEnemyElites(), o = 0; o < e.length; o++) {
var i = cc.instantiate(this.item);
this.setItem(i, e[o]);
this.content.addChild(i);
e[o] == this.data && cc.tween(i).to(1, {
opacity: 0
}).call(function() {
r.PopUpMgr.removePopUp(t.node);
t.startFight();
}).start();
}
};
e.prototype.setItem = function(t, e) {
var o = c.getItem(e, "rogue_elite");
t.getChildByName("name").getComponent(cc.Label).string = l.getText(o.name);
t.getChildByName("des").getComponent(cc.Label).string = l.getText(o.description);
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
return n([ g ], e);
}(a.UIComponent);
o.RogueEliminateUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BattleMgr": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],