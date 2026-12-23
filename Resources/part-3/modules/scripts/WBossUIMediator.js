WBossUIMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "37b17uy8QJD56eCZUS6buco", "WBossUIMediator");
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
o.WBossUIMediator = void 0;
var a = t("../uicomponents/Alert"), s = t("../../gameconfigs/LangMgr"), l = t("../../models/WorldBossModel"), c = t("../../mgrs/BundleMgr"), p = t("../../core/ui/mgrs/PopUpMgr"), h = t("./WBBuyGodHelpUI"), u = t("../../core/events/MessageCenter"), f = t("../../utils/EvName"), d = t("../../mgrs/LayerMgr"), g = t("./BattlePanelMediator"), m = cc._decorator, y = m.ccclass, v = m.property, _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numChances = null;
e.bonusTxt = null;
e.doubledRwd = null;
e.godHelpTxt = null;
return e;
}
e.prototype.onLoad = function() {
var t = this;
u.MessageCenter.on(f.EvName.WB_GOD_HELP_BOUGHT, function() {
t.updateGodHelpBuff();
}, this);
this.numChances.string = s.getText(901) + (l.WorldBossModel.numAtkAvail - 1);
this.doubledRwd.string = l.WorldBossModel.doubled ? s.getText(3131) : "";
this.updateGodHelpBuff();
};
e.prototype.start = function() {
this.getComponent(g.BattlePanelMediator).battleDisplay.hpBar2.showPercentage = !0;
};
e.prototype.onDestroy = function() {
u.MessageCenter.removeAll(this);
};
e.prototype.onInfoClick = function() {
a.default.show(s.getText(869));
};
e.prototype.onRankBtnClick = function() {
c.default.prefabs.load("worldBoss/DamageRank", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
});
};
e.prototype.onPowerBtnClick = function() {
c.default.prefabs.load("battle/PayForBuff", cc.Prefab, function(t, e) {
var o = cc.instantiate(e), i = o.getComponent(h.WBBuyGodHelpUI);
i.numAtkBonus = l.WorldBossModel.getAtkBonus();
i.totalBuyChances = l.WorldBossModel.buyNum;
p.PopUpMgr.addPopUp(o, d.LayerMgr.topLayer, p.Modal.Translucent, !0);
});
};
e.prototype.updateGodHelpBuff = function() {
var t = l.WorldBossModel.getAtkBonus();
if (t > 0) {
this.bonusTxt.string = "+" + 20 * t + "%";
this.godHelpTxt.string = "【" + s.getText(873) + "】x" + t;
} else {
this.bonusTxt.string = "";
this.godHelpTxt.string = "";
}
};
r([ v(cc.Label) ], e.prototype, "numChances", void 0);
r([ v(cc.Label) ], e.prototype, "bonusTxt", void 0);
r([ v(cc.Label) ], e.prototype, "doubledRwd", void 0);
r([ v(cc.Label) ], e.prototype, "godHelpTxt", void 0);
return r([ y ], e);
}(cc.Component);
o.WBossUIMediator = _;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/WorldBossModel": "WorldBossModel",
"../../utils/EvName": "EvName",
"../uicomponents/Alert": "Alert",
"./BattlePanelMediator": "BattlePanelMediator",
"./WBBuyGodHelpUI": "WBBuyGodHelpUI"
} ],