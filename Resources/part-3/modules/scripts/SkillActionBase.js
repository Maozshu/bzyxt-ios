SkillActionBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "16633LsY2ZM+rWUdiA9rkTC", "SkillActionBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillActionBase = void 0;
var i = t("../../../../../core/events/MessageCenter"), n = t("../../../../../gameconfigs/CFMgr"), r = t("../../../../../battlesystem/SkillTypes"), a = t("../../../../../mgrs/SoundMgr"), s = t("../../../../../utils/EvName"), l = t("../../AncientActor"), c = function() {
function t(t, e, o, i) {
this._attacker = null;
this._defender = null;
this._atker = null;
this._dfder = null;
this._skillID = 0;
this._featID = 0;
this._actInfo = null;
this._lastHitReactionPromise = null;
this._onceFloated = !1;
this._attacker = t;
this._defender = e;
this._atker = this._attacker.getComponent(l.AncientActor);
this._dfder = this._defender.getComponent(l.AncientActor);
this._skillID = o;
this._featID = i;
this._actInfo = n.getSkActInfo(o);
this._attacker.zIndex = 1;
this._defender.zIndex = 0;
}
t.prototype.play = function() {
var t = this;
this._actInfo && (!this._actInfo.m || this._actInfo.s && this._actInfo.h) || this.move2AttackerPos();
return this.action().then(function() {
t.dispose();
});
};
t.prototype.action = function() {
return Promise.resolve();
};
t.prototype.playHitSfx = function() {
var t = this._actInfo;
t && t.hasOwnProperty("hs") && t.hs.length > 0 && a.SoundMgr.playEffect("" + t.hs[Math.floor(Math.random() * t.hs.length)]);
};
t.prototype.playHitAnimWithEvent = function(t) {
return t.indexOf("hit_") >= 0 ? this._dfder.hit(t) : this._dfder.hit(this._skillID, this._featID);
};
t.prototype.floatDmgOnlyOnce = function(t, e, o) {
if ((0 === n.getItem(this._featID, "feat").NoHurt || t > 0) && !this._onceFloated) {
this._onceFloated = !0;
this._dfder.floatDmg(-t);
i.MessageCenter.dispatch(s.EvName.BATTLE_UPDATE_STATUS, e);
}
o.hasOwnProperty("sdState") && o.sdState && this._dfder.floatSdDmg();
if (o.hasOwnProperty("extraDmg") && o.extraDmg) {
this._dfder.floatDmg(-o.extraDmg);
this._dfder.hp -= o.extraDmg;
}
};
t.prototype.move2AttackerPos = function() {
var t = 0;
switch (n.getItem(this._skillID, "skill").Type) {
case r.BLADE:
case r.SWORD:
case r.STICK:
t = 121;
break;

default:
t = 109;
}
this._attacker.x = this._defender.x + (this._defender.x > this._attacker.x ? -1 : 1) * t;
};
t.prototype.dispose = function() {
cc.isValid(this._attacker, !0) && this._attacker.targetOff(this);
cc.isValid(this._defender, !0) && this._defender.targetOff(this);
};
return t;
}();
o.SkillActionBase = c;
cc._RF.pop();
}, {
"../../../../../battlesystem/SkillTypes": "SkillTypes",
"../../../../../core/events/MessageCenter": "MessageCenter",
"../../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../../mgrs/SoundMgr": "SoundMgr",
"../../../../../utils/EvName": "EvName",
"../../AncientActor": "AncientActor"
} ],