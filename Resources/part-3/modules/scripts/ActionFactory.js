ActionFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e3fb3qdUYJOEo+K0cPYZCt+", "ActionFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActionFactory = void 0;
var i = t("../../../gameconfigs/CFMgr"), n = t("./ActionBase"), r = t("./AOEActionBase"), a = t("./AOEColAction"), s = t("./AOEColActionB"), l = t("./AOERowAction"), c = t("./BreathAction"), p = t("./ChainAtkAction"), h = t("./EscAction"), u = t("./MovAction"), f = t("./MultiMeleeAction"), d = t("./MultiRangedAtkAction"), g = t("./STargetAtkAction"), m = t("./SuicideAction"), y = t("./SwitchAction"), v = t("./UseItemAction");
o.ActionFactory = {
createAction: function(t, e) {
var o = t[0], _ = e.actorDic;
switch (o) {
case 1:
var S = t[4], M = S[0], I = i.getItem(M, "skill"), E = S[1], T = i.getItem(E, "feat"), b = T && (2 == T.Move || 3 == T.Move || 5 == T.Move), C = t[4][4].length > 1 && I.Type1 >= 3;
switch (S[2].formation) {
case 2:
return new a.AOEColAction(t, _, e);

case 12:
case 14:
return new s.AOEColActionB(t, _, e);

case 3:
case 4:
case 13:
return new l.AOERowAction(t, _, e);

case 5:
case 6:
case 9:
case 11:
case 15:
case 17:
case 18:
case 19:
case 20:
case 21:
case 22:
case 23:
return new r.AOEActionBase(t, _, e);

case 7:
case 8:
return b ? new f.MultiMeleeAction(t, _, e) : new d.MultiRangedAtkAction(t, _, e);

case 10:
return new p.ChainAtkAction(t, _, e);

default:
return C ? new f.MultiMeleeAction(t, _, e) : new g.STargetAtkAction(t, _, e);
}

case 2:
return new c.BreathAction(t, _, e);

case 3:
return new v.UseItemAction(t, _, e);

case 5:
return new h.EscAction(t, _, e);

case 6:
return {
play: function() {
_[t[3]].updateStatus(t[4][0], t[4][1], t[4][2], t[4][3]);
return Promise.resolve();
}
};

case 7:
return new m.SuicideAction(t, _, e);

case 10:
return new u.MovAction(t, _, e);

case 11:
return new y.SwitchAction(t, _, e);

default:
return new n.ActionBase(t, _, e);
}
}
};
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"./AOEActionBase": "AOEActionBase",
"./AOEColAction": "AOEColAction",
"./AOEColActionB": "AOEColActionB",
"./AOERowAction": "AOERowAction",
"./ActionBase": "ActionBase",
"./BreathAction": "BreathAction",
"./ChainAtkAction": "ChainAtkAction",
"./EscAction": "EscAction",
"./MovAction": "MovAction",
"./MultiMeleeAction": "MultiMeleeAction",
"./MultiRangedAtkAction": "MultiRangedAtkAction",
"./STargetAtkAction": "STargetAtkAction",
"./SuicideAction": "SuicideAction",
"./SwitchAction": "SwitchAction",
"./UseItemAction": "UseItemAction"
} ],