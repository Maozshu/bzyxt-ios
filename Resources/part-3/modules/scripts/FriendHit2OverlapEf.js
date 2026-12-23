FriendHit2OverlapEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "e535aljKlpC0Lk5ZF+gRMwn", "FriendHit2OverlapEf");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = t("./SEBase"), r = t("../utils/Event"), a = t("../BattleUtils"), s = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).listener = null;
return e;
}
var i = e.prototype;
i.apply = function() {
this.listener = this.onTargetHit.bind(this);
this.target.battleSystem.eventBus.addListener(r.TARGET_HIT, this.listener);
};
i.dispose = function() {
this.target.battleSystem.eventBus.removeListener(this.listener);
};
i.onTargetHit = function(t) {
var e = this.dataN[0], o = t.data.target;
this.target.team == o.team && e == o.npcID && a.triggerState(this.dataM[0], this.target, this.target, this.pSkillID);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/Event": "Event",
"./SEBase": "SEBase"
} ],