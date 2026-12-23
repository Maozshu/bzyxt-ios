Bagua: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b2a62/BRg5Gj74OPWbUDs2a", "Bagua");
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
o.Bagua = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/BaguaModel"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../utils3/EvName3"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
this.node.addComponent(cc.Sprite);
this.addEventListeners();
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName3.ACTIVE_BAGUA, this.onActive, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName3.ACTIVE_BAGUA, this.onActive, this);
};
e.prototype.testMethod = function(t) {
var e = this.node.parent.convertToNodeSpaceAR(t, this.out), o = this.node.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.reaction = function() {
c.BaguaModel.show(this.index);
};
e.prototype.onActive = function(t, e) {
this.index == e && this.setSprite();
};
e.prototype.setSprite = function() {
var t = c.BaguaModel.getNpcId(this.index), e = a.getItem(t, "npc");
this.setColorSpriteFrame(this.node, "npcs/" + e.ModelID);
};
return n([ h ], e);
}(r.TouchableObj);
o.Bagua = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../model3/BaguaModel": "BaguaModel",
"../../utils3/EvName3": "EvName3"
} ],