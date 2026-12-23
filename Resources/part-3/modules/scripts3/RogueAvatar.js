RogueAvatar: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "862b73ejQBOoKPtQMNwyd+8", "RogueAvatar");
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
var r = t("../../../../scripts/core/events/CustomEvent"), a = t("../../../../scripts/gamescenes/objects/components/Runner"), c = t("../../../../scripts/gamescenes/objects/roles/PlayerAvatar"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/RogueModel"), u = t("../../../utils3/RogueUtil"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.rank = 0;
e.titlePic = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.active = !1;
0 == this.rank && h.RogueModel.reqGetRoguePlayer();
};
e.prototype.start = function() {
cc.log("Do nothing.");
};
e.prototype.showRankSpr = function() {
var t, e;
if (this.titlePic) {
t = this.titlePic;
e = t.getComponent(cc.Sprite);
} else {
(t = new cc.Node()).setPosition(0, 220);
(e = t.addComponent(cc.Sprite)).sizeMode = cc.Sprite.SizeMode.RAW;
e.trim = !1;
this.titlePic = t;
this.node.addChild(t);
}
p.default.common.load("ui/rogue/rank" + this.rank, cc.SpriteFrame, function(o, i) {
if (o) cc.log(o); else {
t.setContentSize(i.getOriginalSize());
e.spriteFrame = i;
}
});
};
e.prototype.refreshLook = function(t, e, o, i) {
void 0 === e && (e = !0);
void 0 === o && (o = "stand_F");
this.nonPic = this.node.getChildByName("non");
this.armatureNode = this.node.getChildByName("spine");
null == this.animation && (this.animation = o);
this.callback = i;
this.roleData = t;
this.node.active = !0;
this.armatureNode.active = !0;
this.getComponent(a.Runner).speed = 150;
this.setPlayer();
var s = this.getComponent("PlayerTitle");
if (s) {
s.RoleId = this.roleData.roleID;
s.showRoleBaseUI(this.roleData);
}
var n = this.getComponent("PlayerBubble");
n && (n.RoleId = this.roleData.roleID);
this.rank > 0 && this.showRankSpr();
};
e.prototype.touchEnd = function() {
var t = new r.CustomEvent(l.EvName.SCENEOBJ_TAPPED, !0);
t.data = this.sceneID;
this.node.dispatchEvent(t);
return !0;
};
e.prototype.reaction = function() {
cc.log("Rogue avatar reaction.");
0 == this.rank && u.RogueUtil.showStart();
};
return n([ d ], e);
}(c.PlayerAvatar);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/CustomEvent": void 0,
"../../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],