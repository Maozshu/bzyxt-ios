FSceneBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5b7cfMp/fhF174yX0Rtg4Wm", "FSceneBase");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FSceneBase = o.BtSceneType = void 0;
var a, s = t("../../../gameconfigs/CFMgr"), l = t("../../../gameconfigs/LangMgr"), c = t("../../../core/resmgr/ResMgr"), p = cc._decorator.ccclass;
(function(t) {
t[t.STATIC_AVATAR = 0] = "STATIC_AVATAR";
t[t.ANCIENT = 1] = "ANCIENT";
t[t.ANIMATED = 2] = "ANIMATED";
})(a = o.BtSceneType || (o.BtSceneType = {}));
var h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sceneType = a.STATIC_AVATAR;
e.player1 = null;
e.player2 = null;
e.player1Sc = null;
e.player2Sc = null;
e.battlePanel = null;
e.fsCamera = null;
e.partner1 = null;
e.partner2 = null;
e.fadeawayMask = null;
e._isPlaying = !1;
e.bs = null;
return e;
}
e.prototype.rebirthPlayer1 = function() {};
e.prototype.playActions = function() {};
e.prototype.updateStatus = function() {};
e.prototype.updatePlayer1StEf = function() {};
e.prototype.updatePlayer2StEf = function() {};
e.prototype.setBs = function(t) {
this.bs = t;
};
Object.defineProperty(e.prototype, "isPlaying", {
get: function() {
return this._isPlaying;
},
set: function(t) {
this._isPlaying = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.setPlaySpeed = function() {};
e.prototype.moveOffscreen = function() {
return Promise.resolve();
};
e.prototype.moveInscreen = function() {
return Promise.resolve();
};
e.prototype.setBattlePlayPanel = function(t) {
this.battlePanel = t;
};
e.prototype.shapeshifting = function() {
return Promise.resolve();
};
e.prototype.getPlayer = function(t) {
return this.player1Sc.entity.battleID == t ? this.player1Sc : this.player2Sc;
};
e.prototype.getSwitchPopStr = function(t, e) {
for (var o = "", i = [], n = e.isPartner ? 1 : 0, r = 0; r < t.length; r++) 1 == (a = s.getItem(t[r], "Friend_act")).type && 12 == a.condition1[0] && a.condition1[1] == n && i.push(t[r]);
if (i.length > 0) {
var a, c = 1 == (a = s.getItem(i[Math.floor(Math.random() * i.length)], "Friend_act")).talkname ? e.parentName : e.opponent.name;
o += l.getText(a.text).replace(/\[1\]/, c);
}
return o;
};
e.prototype.showFadeawayMask = function() {
var t = this;
return new Promise(function(e) {
t.fadeawayMask = new cc.Node();
t.fadeawayMask.color = cc.color(0, 0, 0);
t.fadeawayMask.addComponent(cc.BlockInputEvents);
var o = t.fadeawayMask.addComponent(cc.Sprite);
o.sizeMode = cc.Sprite.SizeMode.CUSTOM;
o.type = cc.Sprite.Type.SLICED;
o.spriteFrame = c.ResMgr.commonAtlas.getSpriteFrame("f9_0");
t.fadeawayMask.setContentSize(cc.view.getVisibleSize());
t.node.addChild(t.fadeawayMask);
t.fadeawayMask.setPosition(0, 0);
t.fadeawayMask.opacity = 0;
cc.tween(t.fadeawayMask).to(.2, {
opacity: 255
}).to(.35, {
opacity: 0
}).call(function() {
t.fadeawayMask.removeFromParent();
t.fadeawayMask.destroy();
t.fadeawayMask = null;
e();
}).start();
});
};
return r([ p ], e);
}(cc.Component);
o.FSceneBase = h;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr"
} ],