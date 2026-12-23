NPC65: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "78cc29Oq0dNAb/1ihvQpKK1", "NPC65");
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
o.NPC65 = void 0;
var a = t("./Npc"), s = t("../../gameconfigs/CFMgr"), l = t("../../gameconfigs/LangMgr"), c = t("../../models/CopyFightModel"), p = t("../../gui/uicomponents/Alert"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.origritNpcId = 0;
return e;
}
e.prototype.setNpcID = function(e) {
this.origritNpcId = e;
var o = c.CopyFightModel.getReplaceNpcState(e);
t.prototype.setNpcID.call(this, o);
};
e.prototype.reaction = function() {
if (s.getItem(this._npcID, "gear")) c.CopyFightModel.levelMap.indexOf(this._npcID) < 0 && c.CopyFightModel.reqOpenGear(this._npcID, this.origritNpcId); else {
var t = s.getItem(this.origritNpcId, "gear"), e = l.getText(t.tips), o = c.CopyFightModel.checkNextGearId(this.origritNpcId);
if (o > 0) {
var i = s.getItem(o, "gear");
e += l.getText(i.tips1);
}
p.default.show(e);
}
};
e.prototype.testMethod = function(t) {
var e = s.getItem(this.getNpcID(), "npc"), o = e ? parseInt(e.ModelID) : 0;
if (1e3 !== o) {
if (2e3 == o) {
this.spriteNode.width = 120;
this.spriteNode.height = 120;
}
var i = this.spriteNode.convertToNodeSpaceAR(t, this.out), n = this.spriteNode.getBoundingBox();
this.outV2.x = i.x;
this.outV2.y = i.y;
return n.contains(this.outV2);
}
return !1;
};
e.prototype.changeNpcModel = function() {
this._npcID = c.CopyFightModel.getReplaceNpcState(this._npcID);
var t = s.getItem(this._npcID, "npc");
this.changeRprsntn(t.ModelID);
};
e.prototype.resetNpcModel = function() {
this._npcID = this.origritNpcId;
var t = s.getItem(this._npcID, "npc");
this.changeRprsntn(t.ModelID);
};
return r([ h ], e);
}(a.Npc);
o.NPC65 = u;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../models/CopyFightModel": "CopyFightModel",
"./Npc": "Npc"
} ],