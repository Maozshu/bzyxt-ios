PartnerPlayerAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bcafdl+wUdNYLX9qAiCAuXG", "PartnerPlayerAction");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PartnerPlayerAction = void 0;
var i = t("../../AncientActor"), n = t("../../../btcomps/PartnerActor"), r = t("../../../../../core/events/MessageCenter"), a = t("../../../../../utils/EvName"), s = function() {
function t(t, e, o, r, a) {
this.attacker = null;
this.defender = null;
this.sc1 = null;
this.sc2 = null;
this.parent1 = null;
this.parent2 = null;
this.skillID = 0;
this.featID = 0;
this.attacker = t;
this.defender = e;
this.sc1 = this.attacker.getComponent(n.PartnerActor);
this.sc2 = this.defender.getComponent(i.AncientActor);
this.parent1 = this.attacker.parent;
this.parent2 = this.defender.parent;
this.skillID = o;
this.featID = r;
this._battlePanel = a;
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
r.MessageCenter.dispatch(a.EvName.DISPLAY_PARTNER, {
Type: 2,
evtName: "blackscreen_on",
opacity: 0
});
return this.action().then(function() {
t.attacker.removeFromParent(!1);
t.attacker.position = e;
t.parent1.addChild(t.attacker);
r.MessageCenter.dispatch(a.EvName.DISPLAY_PARTNER, {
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
o.PartnerPlayerAction = s;
cc._RF.pop();
}, {
"../../../../../core/events/MessageCenter": "MessageCenter",
"../../../../../utils/EvName": "EvName",
"../../../btcomps/PartnerActor": "PartnerActor",
"../../AncientActor": "AncientActor"
} ],