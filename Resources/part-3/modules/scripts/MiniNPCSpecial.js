MiniNPCSpecial: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1a6edtWR0hGnY2QSiptBs2U", "MiniNPCSpecial");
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
o.MiniNPCSpecial = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../models/CopyFightModel"), l = t("../../mgrs/TimeMgr"), c = t("../../models/NpcDeadModel"), p = t("../../models/ColorVerModel"), h = t("../../gameconfigs/CFMgr"), u = t("../../gameconfigs/LangMgr"), f = t("../../gui/uicomponents/Alert"), d = t("./Npc"), g = cc._decorator, m = g.ccclass, y = (g.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._npcData = {
isRmd: !1
};
e._npcID = null;
e.spriteNode = null;
e.spriteFrame = null;
e.modelID = 0;
e.npcScale = 1;
return e;
}
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.touchEnd = function() {
var t = h.getItem(this.getNpcID(), "npc");
t.Description && 57 != t.Type && f.default.show(u.getText(t.Description), null, null, u.getText(t.NpcName));
return !0;
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
var e = a.getItem(this._npcID, "npc");
for (var o in e) this._npcData[o] = e[o];
};
e.prototype.getNpcID = function() {
return this._npcID;
};
e.prototype.setNpcData = function(t) {
for (var e in t) this._npcData[e] = t[e];
};
e.prototype.setNpcScale = function(t) {
this.npcScale = t;
this.spriteNode && this.spriteNode.setScale(this.npcScale, this.npcScale);
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.setScale(this.npcScale, this.npcScale);
this.spriteNode.addComponent(cc.Sprite);
var e, o = a.getItem(this._npcID, "npc");
if ((e = 0 != this.modelID ? this.getImagePng(this.modelID) : o && o.hasOwnProperty("ModelID") ? this.getImagePng(o.ModelID) : this.getImagePng()) && e.length) {
p.ColorVerModel.getCurrentRes().load(e, cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.setImg(o);
});
this.setChildNode();
}
};
e.prototype.setChildNode = function() {};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = 0);
var e = "2015", o = s.CopyFightModel.killMasterNpc;
if (this._npcID > 0 && (this.isDead() || o.indexOf(this._npcID) >= 0)) {
var i = a.getItem(this._npcID, "npc");
i.hasOwnProperty("sex") && 1 == i.sex && (e = "2015_1");
return "npcs/" + e;
}
return t ? "npcs/" + t : "npcs/" + a.getItem(this._npcID, "npc").ModelID;
};
e.prototype.setImg = function(t) {
t.addRef();
if (cc.isValid(this.spriteNode, !0)) {
var e = this.spriteNode.getComponent(cc.Sprite);
e.trim = !1;
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.RAW;
e.spriteFrame = t;
this.spriteFrame && this.spriteFrame.decRef();
this.spriteFrame = t;
} else t.decRef();
};
e.prototype.isDead = function() {
var t = l.TimeMgr.getSTimestamp();
return c.NpcDeadModel.readNpcKillData(this._npcID) > 0 && t < c.NpcDeadModel.readNpcKillData(this._npcID);
};
return r([ m ], e);
}(d.Npc));
o.MiniNPCSpecial = y;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/NpcDeadModel": "NpcDeadModel",
"./Npc": "Npc"
} ],