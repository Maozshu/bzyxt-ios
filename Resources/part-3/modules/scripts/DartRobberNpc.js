DartRobberNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58f58JQF3xMOLo/5WOKfsrq", "DartRobberNpc");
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
o.DartRobberNpc = void 0;
var a = t("./Npc"), s = t("../../gameconfigs/CFMgr"), l = t("../../models/NewAdventureModel"), c = t("../../utils/MadUtilsTS"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.changed = !1;
e.cdState = !0;
return e;
}
e.prototype.testMethod = function(e) {
if (!this.dead) {
var o = s.getItem(this.getNpcID(), "npc");
if (1e3 !== (o ? parseInt(o.ModelID) : 0)) return t.prototype.testMethod.call(this, e);
}
return !1;
};
e.prototype.updateSkillData = function() {
this._npcData.skillID2Level = c.MadUtilsTS.getNpcSkLvDic(this._npcData);
for (var t in this._npcData.skillID2Level) 3 != s.getItem(t, "skill").Type1 && (this._npcData.skillID2Level[t] += 0);
this._npcData.jineng[1] += 0;
this._npcData.jineng[1] > 999 && (this._npcData.jineng[1] = 999);
this._npcData.qinggong[1] += 0;
this._npcData.qinggong[1] > 999 && (this._npcData.qinggong[1] = 999);
this._npcData.neigong[1] += 0;
this._npcData.neigong[1] > 999 && (this._npcData.neigong[1] = 999);
this._npcData.fistSkill[1] += 0;
this._npcData.fistSkill[1] > 999 && (this._npcData.fistSkill[1] = 999);
this._npcData.exp *= 1;
this._npcData.exp = Math.floor(this._npcData.exp);
this._npcData.bili += 0;
this._npcData.shenfa += 0;
this._npcData.gengu += 0;
this._npcData.wuxing += 0;
};
e.prototype.updateNpcData = function(t) {
this._npcData = t;
this.updateSkillData();
};
e.prototype.reaction = function() {
if (this.cdState) {
this.cdState = !1;
var t = this;
this.scheduleOnce(function() {
t.cdState = !0;
}, .1);
l.NewAdventureModel.startAdventure();
}
};
return r([ p ], e);
}(a.Npc);
o.DartRobberNpc = h;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/NewAdventureModel": "NewAdventureModel",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./Npc": "Npc"
} ],