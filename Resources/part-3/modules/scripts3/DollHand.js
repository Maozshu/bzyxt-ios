DollHand: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e6c59U50jpAI7bEg5eZk2xl", "DollHand");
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
o.DollHand = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, p = (a.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.line = null;
e.hook1 = null;
e.hook2 = null;
e.bag = null;
e.hookSpine = null;
e.hookanis = null;
e.cb = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.line = this.getPathByNode("hand/line");
this.hook1 = this.getPathByNode("hand/hook_1");
this.hook2 = this.getPathByNode("hand/hook_2");
this.bag = this.getPathByNode("hand/bag");
this.hookSpine = this.getPathByNode("hand/spine");
this.hookanis = this.hookSpine.getComponent(sp.Skeleton);
};
e.prototype.start = function() {
this.hookSpine.active = !1;
};
e.prototype.changeHand = function(t) {
this.stopAni();
if (0 == t) {
this.hook2.scaleX = .8;
this.hook2.active = !0;
this.setSpriteFrame(this.hook2, "resource/steal_hook_Org_2", !0, null, cc.assetManager.getBundle("dollBundle"));
this.setSpriteFrame(this.hook1, "resource/steal_hook_Org_1", !0, null, cc.assetManager.getBundle("dollBundle"));
} else if (1 == t) {
this.hook2.scaleX = 1;
this.hook2.active = !0;
this.hookSpine.active = !0;
this.setSpriteFrame(this.hook2, "resource/steal_hook_1_2", !0, null, cc.assetManager.getBundle("dollBundle"));
this.setSpriteFrame(this.hook1, "resource/steal_hook_1_1", !0, null, cc.assetManager.getBundle("dollBundle"));
this.setSkeletonData(this.hookSpine, "resource/doll/doll_hook_line", "doll_hook_line", 1, 0, null, !0, !0, cc.assetManager.getBundle("dollBundle"));
} else if (2 == t) {
this.hook2.active = !1;
this.hookSpine.active = !0;
this.setSpriteFrame(this.hook1, "resource/steal_hook_2", !0, null, cc.assetManager.getBundle("dollBundle"));
this.setSkeletonData(this.hookSpine, "resource/doll/doll_hook_roll", "doll_hook_roll", 1, 0, null, !0, !0, cc.assetManager.getBundle("dollBundle"));
}
};
e.prototype.setLength = function(t) {
this.line.setContentSize(2, t);
this.hook1.y = -t;
this.hook2.y = -t;
this.hookSpine && (this.hookSpine.y = -t);
this.bag.y = -t - 40;
};
e.prototype.getLength = function() {
return -this.hook1.y;
};
e.prototype.toBag = function(t) {
this.bag.active = !0;
4 != t.quality ? this.setSpriteFrame(this.bag, "resource/Reward_Lv_" + t.quality + "b", !0, null, cc.assetManager.getBundle("dollBundle")) : this.setSpriteFrame(this.bag, "resource/Reward_Lv_" + t.quality, !0, null, cc.assetManager.getBundle("dollBundle"));
this.bag.scale = t.scale / 100;
};
e.prototype.clearBage = function() {
this.bag.getComponent(cc.Sprite).spriteFrame = null;
this.bag.active = !1;
};
e.prototype.stopAni = function() {
this.hookSpine.active = !1;
};
e.prototype.playDrawAni = function(t) {
var e = this;
this.cb = t;
this.setSkeletonData(this.hookSpine, "resource/doll/doll_draw", "doll_draw", 1, 0, function() {
e.scheduleOnce(function() {
t();
}, .5);
}, !0, !1, cc.assetManager.getBundle("dollBundle"));
};
return n([ c ], e);
}(r.UIComponent));
o.DollHand = p;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],