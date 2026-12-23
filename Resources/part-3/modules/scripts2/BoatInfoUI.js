BoatInfoUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5d435gY+4ZK3K75GCC7M4u2", "BoatInfoUI");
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
o.BoatInfoUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/core/resmgr/ResMgr"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/BoatInfoUI";
e.boatImg = null;
e.nameLabel = null;
e.starOneAy = [];
e.starTwoAy = [];
e.starThreeAy = [];
e.npcID = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.boatImg = this.getPathByNode("Bg/boatSprite");
this.nameLabel = this.getPathByNode("Bg/bg2/name").getComponent(cc.Label);
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("Bg/bg2/fireStar/star" + Math.floor(e + 1)), i = this.getPathByNode("Bg/bg2/defenceStar/star" + Math.floor(e + 1)), s = this.getPathByNode("Bg/bg2/repairStar/star" + Math.floor(e + 1));
this.starOneAy.push(o);
this.starTwoAy.push(i);
this.starThreeAy.push(s);
}
};
e.prototype.start = function() {};
e.prototype.setBoatData = function(t) {
this.npcID = t;
for (var e = {
13013: [ 2, 5, 0 ],
13014: [ 5, 2, 0 ],
13015: [ 1, 2, 5 ],
13016: [ 3, 4, 0 ]
}, o = 1; o <= 5; o++) {
e[this.npcID][0] < o && (this.starOneAy[o - 1].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("star_1"));
e[this.npcID][1] < o && (this.starTwoAy[o - 1].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("star_1"));
e[this.npcID][2] < o && (this.starThreeAy[o - 1].getComponent(cc.Sprite).spriteFrame = l.ResMgr.commonAtlas.getSpriteFrame("star_1"));
}
var i = c.getItem(this.npcID, "npc");
this.nameLabel.string = a.getText(i.NpcName);
this.setColorSpriteFrame(this.boatImg, "npcs/" + i.ModelID);
};
return n([ p ], e);
}(r.UIComponent);
o.BoatInfoUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],