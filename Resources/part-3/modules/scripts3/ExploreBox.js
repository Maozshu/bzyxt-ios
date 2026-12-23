ExploreBox: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e0b06Hi53tNRaYfkgKG3CIO", "ExploreBox");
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
o.ExploreBox = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../model3/ExploreBoxModel"), p = t("../../utils3/EvName3"), l = t("../../../scripts/models/ColorVerModel"), h = t("../../../scripts/utils/SpineUtils"), u = t("../../../scripts/mgrs/GSceneMgr"), d = t("../../../scripts/gameconfigs/CFMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.boxSkeleton = null;
e.boxSprite = null;
e.btn = null;
e.isShow = !1;
e.boxType = -1;
e.boxTypes = {
Skeleton: 1,
Sprite: 2
};
e.npcPicId = -1;
e.clickItem = -1;
return e;
}
e.prototype.onLoad = function() {
this.setCf();
this.addEventListeners();
};
e.prototype.setCf = function() {
var t = d.getTable("insbox");
for (var e in t) if (t[e].map == u.GSceneMgr.curSceneID) {
var o = t[e];
if ("0" == o.resource) this.boxType = this.boxTypes.Skeleton; else {
this.boxType = this.boxTypes.Sprite;
var i = o.resource.split(","), s = d.getItem(parseInt(i[1]), "npc");
this.npcPicId = s.ModelID;
}
break;
}
};
e.prototype.show = function() {
var t = this;
this.isShow = !0;
this.btn.active = !1;
if (this.boxType == this.boxTypes.Skeleton) {
this.boxSkeleton.active = !0;
h.SpineUtils.setSkeletonData(this.boxSkeleton, this.getAniPath(), function() {
t.boxSkeleton.getComponent(sp.Skeleton).setAnimation(0, "stand", !0);
});
} else {
this.boxSprite.active = !0;
if (-1 == this.npcPicId) {
cc.error("表insbox数据有问题");
return;
}
this.setColorSpriteFrame(this.boxSprite, "npcs/" + this.npcPicId.toString());
}
};
e.prototype.hide = function() {
this.isShow = !1;
this.btn.active = !1;
if (this.boxType == this.boxTypes.Skeleton) {
this.boxSkeleton.getComponent(sp.Skeleton).clearTracks();
this.boxSkeleton.active = !1;
} else this.boxSprite.active = !1;
};
e.prototype.getAniPath = function() {
return "ui/uiSpine/mapExplore/" + (l.ColorVerModel.colorState > 0 ? "black" : "color") + "/" + [ "box1_break", "box2_break", "box3_break", "leaves1_break", "leaves2_break", "leaves3_break", "stone1_break", "stone2_break", "stone3_break" ][c.ExploreBoxModel.showMap[u.GSceneMgr.curSceneID][this.id]];
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName3.APPROACH_EXPLORE_BOX, this.onApproach, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName3.APPROACH_EXPLORE_BOX, this.onApproach, this);
};
e.prototype.testMethod = function(t) {
var e, o = this.node.convertToNodeSpaceAR(t, this.out);
e = this.boxType == this.boxTypes.Skeleton ? this.boxSkeleton.getBoundingBox() : this.boxSprite.getBoundingBox();
var i = this.btn.getBoundingBox();
e.contains(this.outV2) ? this.clickItem = 1 : i.contains(this.outV2) ? this.clickItem = 2 : this.clickItem = -1;
this.outV2.x = o.x;
this.outV2.y = o.y;
return e.contains(this.outV2) || i.contains(this.outV2);
};
e.prototype.reaction = function() {
var t = this;
if (1 == this.clickItem) this.isShow && (this.btn.active = !0); else if (2 == this.clickItem) {
this.btn.active = !1;
if (this.boxType == this.boxTypes.Skeleton) {
var e = this.boxSkeleton.getComponent(sp.Skeleton);
e.setAnimation(0, "broken", !1);
var o = !0;
e.setCompleteListener(function() {
if (o) {
t.hide();
o = !1;
c.ExploreBoxModel.open(t.id);
}
});
} else {
this.hide();
c.ExploreBoxModel.open(this.id);
}
}
};
e.prototype.onApproach = function(t, e) {
e == this.id && this.isShow && (this.btn.active = !0);
};
n([ f(cc.Node) ], e.prototype, "boxSkeleton", void 0);
n([ f(cc.Node) ], e.prototype, "boxSprite", void 0);
n([ f(cc.Node) ], e.prototype, "btn", void 0);
return n([ m ], e);
}(r.TouchableObj);
o.ExploreBox = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/utils/SpineUtils": void 0,
"../../model3/ExploreBoxModel": "ExploreBoxModel",
"../../utils3/EvName3": "EvName3"
} ],