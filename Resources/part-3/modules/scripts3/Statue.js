Statue: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "86b31NTkRtPZJztUF2S+8YA", "Statue");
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
o.Statue = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/StatueModel"), p = t("../../../scripts/utils/SpineUtils"), l = t("../../../scripts/utils/LayerMask"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.aniNode = new cc.Node();
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.node.addComponent(cc.Sprite);
this.aniNode.groupIndex = l.LayerMask.map;
this.aniNode.addComponent(sp.Skeleton);
this.aniNode.y = -160;
this.node.addChild(this.aniNode);
p.SpineUtils.setSkeletonData(this.aniNode, "ui/uiSpine/yyg/statue", function() {
t.aniNode.getComponent(sp.Skeleton).setAnimation(0, "rw_nlbp_success", !0);
t.showAni();
});
this.addEventListeners();
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
};
e.prototype.onKillMasterNpc = function() {
this.node.active = c.StatueModel.isShow();
};
e.prototype.showAni = function() {
this.aniNode.active = c.StatueModel.isNpcActive(this.npcId);
};
e.prototype.setSprite = function() {
var t = a.getItem(this.npcId, "npc");
this.setColorSpriteFrame(this.node, "npcs/" + t.ModelID);
};
return n([ d ], e);
}(r.TouchableObj);
o.Statue = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/SpineUtils": void 0,
"../../model3/StatueModel": "StatueModel"
} ],