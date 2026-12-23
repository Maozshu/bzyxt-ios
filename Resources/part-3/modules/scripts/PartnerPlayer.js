PartnerPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "db0e3EALzZN1JEQj+m+9ywi", "PartnerPlayer");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerPlayer = void 0;
var i = t("../../../../core/events/MessageCenter"), n = t("../../../../utils/EvName"), r = t("../../btcomps/BattleActor"), a = t("../../btcomps/PartnerActor"), s = t("../../../../gameconfigs/CFMgr"), l = function() {
function t(t, e, o, i, n) {
this.attacker = null;
this.defender = null;
this.sc1 = null;
this.sc2 = null;
this.parent1 = null;
this.parent2 = null;
this.skillID = 0;
this.featID = 0;
this._battlePanel = null;
this.attacker = t;
this.defender = e;
this.parent1 = this.attacker.parent;
this.parent2 = this.defender.parent;
this._battlePanel = n;
this.skillID = o;
this.featID = i;
this.sc1 = this.attacker.getComponent(a.PartnerActor);
this.sc2 = this.defender.getComponent(r.BattleActor);
s.getItem(this.sc1.partnerId, "Friend");
}
t.prototype.action = function() {
this.defender.opacity = 0;
return Promise.all([ this.sc1.atk("attack"), this.sc2.atk(this.skillID, this.featID) ]);
};
t.prototype.play = function() {
var t = this, e = this.attacker.position;
this.sc1.hideBubble();
this.attacker.removeFromParent(!1);
this.attacker.position = cc.v3(0, 0);
this._battlePanel.fightSceneNode.addChild(this.attacker);
i.MessageCenter.dispatch(n.EvName.DISPLAY_PARTNER, {
Type: 2,
evtName: "blackscreen_on",
opacity: 0
});
return this.action().then(function() {
t.attacker.removeFromParent(!1);
t.attacker.position = e;
t.parent1.addChild(t.attacker);
i.MessageCenter.dispatch(n.EvName.DISPLAY_PARTNER, {
Type: 2,
evtName: "blackscreen_off",
opacity: 255
});
t.defender.opacity = 255;
t.sc1.resetScale();
t.sc1.idle();
t.dispose();
});
};
t.prototype.dispose = function() {
cc.isValid(this.attacker, !0) && this.attacker.targetOff(this);
cc.isValid(this.defender, !0) && this.defender.targetOff(this);
};
return t;
}();
o.PartnerPlayer = l;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../utils/EvName": "EvName",
"../../btcomps/BattleActor": "BattleActor",
"../../btcomps/PartnerActor": "PartnerActor"
} ],