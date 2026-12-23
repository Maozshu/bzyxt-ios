EventNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "08813eFW8hEJIkYFRtBMw/R", "EventNpc");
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
o.EventNpc = void 0;
var a = t("./Npc"), s = t("../../gameconfigs/CFMgr"), l = t("../../models/TowerModel"), c = t("../../models/ColorVerModel"), p = t("../../mgrs/BundleMgr"), h = t("../../utils/LayerMask"), u = t("../../utils/MadConst"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = u.madConst.NPC_SCALE;
e.eventData = null;
e.cdState = !0;
return e;
}
e.prototype.reaction = function() {
var t = this;
this.scheduleOnce(function() {
t.cdState = !0;
}, .3);
t.cdState && (this.eventData ? l.TowerModel.openEventNpc(this.eventData) : l.TowerModel.selectEventUI());
};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = 0);
var e = "";
if (l.TowerModel.canActivateStatus) return "ui/langhuan/lh_dx";
var o = l.TowerModel.randomEventId, i = s.getItem(o, "lh_event");
if (i) {
this.eventData = i;
switch (parseInt(i.type)) {
case 1:
case 8:
case 9:
e = "lh_transfer";
break;

case 4:
case 5:
e = s.getItem(i.parameter[0], "npc").ModelID.toString();
break;

case 2:
e = "lh_box" + i.parameter[0];
break;

case 11:
e = "elite_transfer";
break;

default:
e = "lh_transfer";
}
}
return "npcs/" + e;
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = h.LayerMask.map;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.addComponent(cc.Sprite);
var o, i = s.getItem(this._npcID, "npc");
if ((o = i && i.hasOwnProperty("ModelID") ? this.getImagePng(i.ModelID) : this.getImagePng()) && o.length) {
var n = c.ColorVerModel.getCurrentRes();
l.TowerModel.canActivateStatus && (n = p.default.commonRes);
n.load(o + "", cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.setImg(o);
});
this.setChildNode();
}
};
e.prototype.setNewEventIcon = function() {
var t, e = this;
if ((t = this.getImagePng()) && t.length) {
var o = c.ColorVerModel.getCurrentRes();
l.TowerModel.canActivateStatus && (o = p.default.commonRes);
o.load(t + "", cc.SpriteFrame, function(t, o) {
t ? cc.log(t) : e.setImg(o);
});
}
};
return r([ f ], e);
}(a.Npc);
o.EventNpc = d;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/TowerModel": "TowerModel",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadConst": "MadConst",
"./Npc": "Npc"
} ],