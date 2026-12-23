SwitchAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82075ZBtBtIZ5IyvatTk3m+", "SwitchAction");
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
o.SwitchAction = void 0;
var r = t("../../../core/events/MessageCenter"), a = t("../../../gameconfigs/CFMgr"), s = t("../../../gameconfigs/LangMgr"), l = t("../../../utils/EvName"), c = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.takeActions = function() {
for (var t = this.item[4], e = [], o = 0; o < t.length; ++o) {
var i = t[o], n = this.actorDic[i[0]];
if (0 == o) {
var r = this.actorDic[t[1][0]].node.position;
e.push(this.performSwitchPos(n, r));
} else e.push(this.performBlink(n, i));
}
return Promise.all(e);
};
e.prototype.performBlink = function(t, e) {
t.node.active = !0;
t.entityPartner = this.btPanel.myActor.entityPartner;
this.btPanel.myActor = t;
this.btPanel.mediator.setBattleID(t.id);
return t.blink2SvrGrid(cc.v2(e[1], e[2])).then(function() {
t.idle();
t.setMine();
t.showName();
t.setGrid(e[1], e[2]);
});
};
e.prototype.performSwitchPos = function(t, e) {
var o = a.getItem(t.partner2Id, "Friend");
o && r.MessageCenter.dispatch(l.EvName.DISPLAY_PARTNER, {
Type: 1,
path: "ui/FriendNpc/" + o.content + "_battle",
text: s.getText(6003608)
});
return t.switchPos(cc.v2(e.x, e.y));
};
return e;
}(t("./ActionBase").ActionBase);
o.SwitchAction = c;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/EvName": "EvName",
"./ActionBase": "ActionBase"
} ],