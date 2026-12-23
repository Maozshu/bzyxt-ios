SkillPlayerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3806f6MDipHfIQj7OLDQfiY", "SkillPlayerBase");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillPlayerBase = void 0;
var r = t("./ActionPlayerBase"), a = t("../../../../gameconfigs/CFMgr"), s = t("../../../../mgrs/SoundMgr"), l = function(t) {
n(e, t);
function e(e, o, i, n) {
var r = t.call(this, e, o) || this;
r.skillID = 0;
r.featID = 0;
r.skillID = i;
r.featID = n;
return r;
}
e.prototype.getN = function() {
return this.findDistance(this.skillID);
};
e.prototype.findDistance = function(t) {
var e = this.sc1.getModelID(t), o = a.getItem(e, "ActconfigNew");
return a.getItem(e, "skill").Type1 >= 3 ? 3 : o.Move;
};
e.prototype.playHitEf = function() {
var t = a.getItem(this.skillID, "ActconfigNew"), e = t.HitM;
if (e) {
var o = e.length;
o > 0 && "0" != e[0] && s.SoundMgr.playEffect(e[Math.floor(Math.random() * o)]);
}
var i = t.HitEffect, n = t.HitEffectPoint;
i && n && "" !== i && "0" !== i && "" !== n && "0" != n && this.sc2.addEffect(i, this.sc2.topLayer, n);
};
return e;
}(r.ActionPlayerBase);
o.SkillPlayerBase = l;
cc._RF.pop();
}, {
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../mgrs/SoundMgr": "SoundMgr",
"./ActionPlayerBase": "ActionPlayerBase"
} ],