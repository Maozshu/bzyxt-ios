RogueSelectCastUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "22705zsuCVFF5d7WsK41iK7", "RogueSelectCastUI");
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
o.RogueSelectCastUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../model3/vos/RogueRoleInfo"), l = t("../../../model3/RogueModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/cast/RogueSelectCastUI";
e.btnBack = null;
e.content = null;
e.treasureItem = null;
e.equipItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.treasureItem.removeFromParent(!1);
this.equipItem.removeFromParent(!1);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.loadItems();
};
e.prototype.isHaveInSameSuit = function(t) {
var e = a.getItem(t, "rogue_item").suit, o = a.getTable("rogue_item"), i = !1;
for (var s in o) if (o[s].suit == e && p.RogueRoleInfo.getPreciousNum(s) > 0 && parseInt(s) != t) {
i = !0;
break;
}
return i;
};
e.prototype.loadItems = function() {
for (var t in l.RogueModel.castData) {
var e = parseInt(t), o = a.getItem(e, "rogue_store"), i = void 0;
if (1 == o.item[0]) {
if (p.RogueRoleInfo.getItemNum(o.item[1]) <= 0) {
(i = cc.instantiate(this.equipItem)).getComponent("RogueCastEquipItem").setData([ e, o.item[1], this.node ]);
this.content.addChild(i);
}
} else if (2 == o.item[0] && p.RogueRoleInfo.getPreciousNum(o.item[1]) <= 0) {
var s = a.getItem(o.item[1], "rogue_item");
if (0 == s.invisible && (0 == s.suit || this.isHaveInSameSuit(o.item[1])) && s.value > 0) {
(i = cc.instantiate(this.treasureItem)).getComponent("RogueCastTreasureItem").setData([ e, o.item[1], this.node ]);
this.content.addChild(i);
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.destroy.call(this);
this.treasureItem.destroy();
this.equipItem.destroy();
};
e.prototype.onClickBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ d(cc.Node) ], e.prototype, "btnBack", void 0);
n([ d(cc.Node) ], e.prototype, "content", void 0);
n([ d(cc.Node) ], e.prototype, "treasureItem", void 0);
n([ d(cc.Node) ], e.prototype, "equipItem", void 0);
return n([ u ], e);
}(r.UIComponent);
o.RogueSelectCastUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],