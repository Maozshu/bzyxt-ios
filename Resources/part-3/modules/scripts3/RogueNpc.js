RogueNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "169f4Qd7IJNHaqNSzodoBJj", "RogueNpc");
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
o.RogueNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gamescenes/helpers/NPCManager"), p = t("../../../scripts/gamescenes/objects/Npc"), l = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/mgrs/SoundMgr"), d = t("../../model3/RogueModel"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cdState = !0;
e.tag = 0;
e._state = 0;
e._anim = null;
e._shadow = null;
e._sAnim = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this._shadow || this.createShadow();
this._shadow.active = 1 == this._state;
d.RogueModel.setNpc(this.tag, this);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
d.RogueModel.removeNpc(this.tag);
};
e.prototype.getImagePng = function(e) {
this.updateBoxState();
1 == this._state ? e = "box" : 2 == this._state && (e = "box_empty");
return t.prototype.getImagePng.call(this, e);
};
e.prototype.updateBoxState = function() {
var t = 0;
if (1 == this.tag) {
var e = d.RogueModel.getTrunkId(), o = a.getItem(e, "Rogue_trunk").type;
if (d.RogueModel.nextState) {
if ([ 5001, 7001 ].includes(o)) if (d.RogueModel.isHaveOutfitting()) t = 1; else {
this.hideNpc();
t = 0;
}
t = d.RogueModel.isHaveOutfitting() ? 1 : 2;
}
} else 99 == this.tag && (t = d.RogueModel.nextState ? d.RogueModel.isHaveOutfitting() ? 1 : 2 : 1);
if (this._state != t) {
this._state = t;
this.onStateCh();
}
};
e.prototype.onStateCh = function() {
if (1 == this._state) {
if (this._anim) return;
this.spriteNode.setAnchorPoint(.5, .5);
this._shadow || this.createShadow();
this._shadow.active = !0;
var t = .05, e = cc.tween().by(.1, {
angle: -20
}).by(.1, {
angle: 20
}), o = cc.tween().by(t, {
angle: 10
}).repeat(3, e).to(t, {
angle: 0
}).delay(.5), i = cc.tween().call(function() {
u.SoundMgr.playEffect("roguebox");
}).by(3 * t, {
y: 50
}).delay(.4).to(3 * t, {
y: 0
}).delay(.5);
this._anim = cc.tween(this.spriteNode).parallel(o, i).repeatForever().start();
var s = cc.tween().to(3 * t, {
scale: .7
}).delay(.4).to(3 * t, {
scale: 1
}).delay(.5);
this._sAnim = cc.tween(this._shadow).repeatForever(s).start();
} else {
if (this._anim) {
this._anim.stop();
this._anim = null;
this.spriteNode.setAnchorPoint(.5, 0);
this.spriteNode.setPosition(0, 0);
this.spriteNode.angle = 0;
}
if (this._sAnim) {
this._sAnim.stop();
this._sAnim = null;
}
this._shadow && (this._shadow.active = !1);
}
};
e.prototype.createShadow = function() {
var t = new cc.Node(), e = t.addComponent(cc.Sprite);
this.setSpriteFrame(t, "ui/rogue/shadow", function(e) {
if (e) {
var o = e.getOriginalSize();
t.setContentSize(.7 * o.width, .7 * o.height);
}
});
t.setPosition(0, -45);
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.CUSTOM;
e.trim = !1;
this.node.addChild(t);
t.setSiblingIndex(0);
this._shadow = t;
};
e.prototype.showRewardBox = function() {
var t = "box";
this.updateBoxState();
if (0 != this._state) {
2 == this._state && (t = "box_empty");
this.changeRprsntn(t);
}
};
e.prototype.initNpcData = function(t) {
this.tag = t;
var e;
if (1 == t) {
if (d.RogueModel.isPvP) return;
e = d.RogueModel.nowTrunkData.n;
} else e = d.RogueModel.nowTrunkData.adv[t - 2];
this.setNpcID(e);
};
e.prototype.reaction = function() {
var t = this;
if (this.cdState) {
this.cdState = !1;
this.scheduleOnce(function() {
t.cdState = !0;
}, .1);
var e = this._npcData.Type;
1 == this.tag ? d.RogueModel.onClickNpc() : 99 == this.tag || [ 16 ].includes(parseInt(e)) ? c.NPCManager.NpcToFuncType(e, this._npcID, this._npcData, this.openConvstCmp.bind(this), this.node) : this.openConvstCmp();
}
};
e.prototype.openConvstCmp = function() {
var t = {
npcSceneID: this.sceneID,
npcID: this._npcID,
npcData: this._npcData
}, e = this._npcData;
l.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
r.PopUpMgr.addPopUp(s, h.LayerMgr.popUpLayer, 2, !1, 1);
s.addComponent("ConvstnBoard").setNpcData(t, e);
});
};
return n([ g ], e);
}(p.Npc);
o.RogueNpc = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/helpers/NPCManager": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../model3/RogueModel": "RogueModel"
} ],