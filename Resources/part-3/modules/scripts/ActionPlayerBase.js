ActionPlayerBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "530677IRKlI/4IjIBDBawlW", "ActionPlayerBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActionPlayerBase = void 0;
var i = t("../../../../utils/SFightUtils"), n = t("../../btcomps/BattleActor"), r = t("../../FSSettings"), a = function() {
function t(t, e) {
this.attacker = null;
this.defender = null;
this.sc1 = null;
this.sc2 = null;
this.playerWidth = 0;
this.left = 0;
this.right = 0;
this.attacker = t;
this.defender = e;
this.sc1 = this.attacker.getComponent(n.BattleActor);
this.sc2 = this.defender.getComponent(n.BattleActor);
var o = this.sc1.phyObj.getComponent(cc.BoxCollider);
this.playerWidth = o.size.width;
this.left = r.FSSettings.left;
this.right = r.FSSettings.right;
}
t.prototype.move2AtkPos = function(t, e, o) {
this.setZIndex();
var a = o, s = r.FSSettings.unitSize, l = e.getPosition(), c = t.getPosition(), p = cc.v3(0, l.y, 0);
if (c.x > l.x) {
(h = l.x + a * s) + .5 * this.playerWidth > this.right && (h = l.x - a * s);
p.x = h;
} else {
var h;
(h = l.x - a * s) - .5 * this.playerWidth < this.left && (h = l.x + a * s);
p.x = h;
}
return t.getComponent(n.BattleActor).runTo(p).then(function() {
i.SFightUtils.updateDir(t, e);
});
};
t.prototype.setZIndex = function() {
this.attacker.setSiblingIndex(3);
this.defender.setSiblingIndex(2);
};
t.prototype.getN = function() {
return 3;
};
t.prototype.play = function() {
var t = this, e = this;
return this.move2AtkPos(this.attacker, this.defender, this.getN()).then(function() {
return e.action();
}).then(function() {
t.dispose();
});
};
t.prototype.action = function() {
return Promise.resolve();
};
t.prototype.dispatchLastDmg = function() {};
t.prototype.dispose = function() {
this.dispatchLastDmg();
cc.isValid(this.attacker, !0) && this.attacker.targetOff(this);
cc.isValid(this.defender, !0) && this.defender.targetOff(this);
};
return t;
}();
o.ActionPlayerBase = a;
cc._RF.pop();
}, {
"../../../../utils/SFightUtils": "SFightUtils",
"../../FSSettings": "FSSettings",
"../../btcomps/BattleActor": "BattleActor"
} ],