ButlerAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c3454hPK91EFJLLCZqBLa3C", "ButlerAvatar");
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
o.ButlerAvatar = void 0;
var r = t("../../../scripts/gamescenes/objects/roles/PlayerAvatar"), a = t("../../../scripts/mgrs/GSceneMgr"), c = t("../../../scripts/models/ColorVerModel"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gamescenes/objects/components/Runner"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts/core/events/CustomEvent"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._speed = 0;
e.scale = 0;
e.dialogJS = null;
e.dLoading = !1;
e.animation = "stand";
e._loop = !0;
e._hId = 0;
return e;
}
Object.defineProperty(e.prototype, "helperId", {
get: function() {
return this._hId;
},
set: function(t) {
this._hId = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.touchEnd = function() {
var t = new u.CustomEvent(h.EvName.SCENEOBJ_TAPPED, !0);
t.data = this.sceneID;
this.node.dispatchEvent(t);
return !0;
};
e.prototype.playAnim = function() {};
e.prototype.reaction = function() {
this.onClickButler();
};
e.prototype.onClickButler = function() {
cc.log("Touched");
};
e.prototype.setButlerId = function(t, e) {
this._hId = t;
this.callback = e;
};
e.prototype.setPlayer = function() {
var t = this, e = cc.assetManager.getBundle("delegateBundle");
this.initBubbleStr();
var o, i = this.helperId;
o = c.ColorVerModel.colorState ? "uiSpine/blackRes/helper_" + i : "uiSpine/colorRes/helper_" + i;
if (this.armatureNode) {
var s = this;
this.addSpineAction(this.armatureNode, "resource/" + o, 1, s.animation, null, e, s._loop, function() {
t.setAnimation(s.animation, s._loop);
});
this.setScale();
this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
}
};
e.prototype.setScale = function() {
var t = a.GSceneMgr.getCurSceneID(), e = p.getTable("helper"), o = this.helperId;
this.scale = 1e3 == t || 5e3 == t ? e[o].size_map : e[o].size_scene;
if (this.armatureNode) {
var i = this.getComponent(l.Runner);
i.direction == l.Direction.RIGHT || i.direction == l.Direction.DOWN_RIGHT || i.direction == l.Direction.UP_RIGHT ? this.boatID > 0 && 40038 == a.GSceneMgr.getCurSceneID() ? this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1)) : this.armatureNode.setScale(cc.v3(-this.scale, this.scale, 1)) : this.boatID > 0 && 40038 == a.GSceneMgr.getCurSceneID() ? this.armatureNode.setScale(cc.v3(-this.scale, this.scale, 1)) : this.armatureNode.setScale(cc.v3(this.scale, this.scale, 1));
this.n2ch = !0;
}
};
e.prototype.addDialogue = function(t, e) {
var o = this;
void 0 === t && (t = cc.v3(0, 125));
if (e) {
e.setPosition(t);
this.node && this.node.addChild(e);
this.dialogJS = e.addComponent("delegateDialogPlotUI");
} else if (!this.dLoading) {
var i = cc.assetManager.getBundle("delegateBundle");
this.dLoading = !0;
i.load("prefabs/delegateDialogueUI", cc.Prefab, function(i, s) {
o.dLoading = !1;
if (!i) {
(e = cc.instantiate(s)).setPosition(t);
o.node && o.node.addChild(e);
o.dialogJS = e.addComponent("delegateDialogPlotUI");
}
});
}
};
e.prototype.findRandomAnim = function(t) {
var e = [];
this.skeleton.findAnimation(t) && e.push(t);
for (var o = 1; o < 4; o++) {
var i = t + o;
this.skeleton.findAnimation(i) && e.push(i);
}
return 1 == e.length ? t : e[Math.floor(Math.random() * e.length)];
};
e.prototype.setAnimation = function(t, e) {
void 0 === e && (e = !1);
this.animation = t;
this._loop = e;
if (this.skeleton) {
var o = this.findRandomAnim(t);
this.skeleton.setAnimation(0, o, e);
}
};
e.prototype.initBubbleStr = function() {};
return n([ g ], e);
}(r.PlayerAvatar));
o.ButlerAvatar = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/CustomEvent": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],