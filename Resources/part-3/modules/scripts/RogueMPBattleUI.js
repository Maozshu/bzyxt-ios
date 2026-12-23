RogueMPBattleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b3f6468AhROPZW8n3mnu0BJ", "RogueMPBattleUI");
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
}, a = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueMPBattleUI = void 0;
var l = t("./SPMPBattleUI"), c = t("../../gameconfigs/CFMgr"), p = t("../../gameconfigs/LangMgr"), h = t("../../battlesystem/SkillTypes"), u = t("../../battlesystem//utils/WeaponTypes"), f = t("../../utils/EvName"), d = t("../../core/events/CustomEvent"), g = t("../../mgrs/BattlePlayMgr"), m = t("../battle/btcomps/Juggler"), y = t("./MPUIMediator"), v = t("../../mgrs/GSceneMgr"), _ = t("../../models/wSocket/WebSocketModel"), S = t("../../mgrs/BundleMgr"), M = t("../../core/ui/mgrs/PopUpMgr"), I = t("../../mgrs/LayerMgr"), E = t("../uicomponents/Alert"), T = t("../battle/btcomps/ItemSelectView"), b = t("../battle/btcomps/QuickUseView"), C = t("../../core/events/MessageCenter"), A = t("./SelectionMark"), k = t("./mpactors/MpActor"), N = t("./MpPlayerInfo"), R = t("../battle/btcomps/UltSkSelectionPane"), D = cc._decorator.ccclass, P = function(e) {
n(o, e);
function o() {
return null !== e && e.apply(this, arguments) || this;
}
o.prototype.onLoad = function() {
var e = this;
g.BattlePlayMgr.juggler = new m.Juggler();
this.mediator = this.getComponent(y.MPUIMediator);
this.mediator.mask.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.mediator.mask.active = !1;
e.reqAction(1, 0, e.myTarget ? e.myTarget.id : 0);
}, this);
this.playerContainer = this.mediator.playerContainer;
this.selectIcon = this.mediator.selectIcon;
this.effectLayer = this.mediator.effectLayer;
this.touchLayer = this.mediator.touchLayer;
this.gridLayer = this.mediator.gridLayer;
var o = v.GSceneMgr.mode;
this.node.on(f.EvName.BATTLE_BTN_CLICK, function(i) {
return a(e, void 0, void 0, function() {
var e, n, r, a, l, d, g, m, y = this;
return s(this, function(s) {
switch (s.label) {
case 0:
this.touchLayer.active = !0;
this.gridLayer.active = !1;
switch (Number(i)) {
case 0:
return [ 3, 1 ];

case 1:
return [ 3, 5 ];

case 2:
return [ 3, 6 ];

case 3:
return [ 3, 7 ];

case 4:
return [ 3, 8 ];

case 5:
return [ 3, 9 ];

case 6:
return [ 3, 10 ];

case 7:
return [ 3, 11 ];

case 8:
return [ 3, 12 ];

case 9:
return [ 3, 13 ];
}
return [ 3, 14 ];

case 1:
if (0 != o && 2 != o) return [ 3, 2 ];
v.GSceneMgr.chatState = 1;
_.WebSocketModel.openSocketNet("chat");
return [ 3, 4 ];

case 2:
return [ 4, S.default.loadFrom(S.default.prefabs, "fuben/chat", cc.Prefab) ];

case 3:
e = s.sent();
n = cc.instantiate(e);
M.PopUpMgr.addPopUp(n, I.LayerMgr.topLayer);
n.getComponent("TeamChatUI").setData(2);
s.label = 4;

case 4:
return [ 3, 15 ];

case 5:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
var e = t.RogueRoleInfo.entity, o = c.getItem(y.myActor.weaponID, "item"), i = !0;
o && o.WeaponType != u.HIDDEN_WEAPON && (i = !1);
var n = y.myActor.unarmed && !i ? y.fistSkill : y.atkSkill, r = c.getItem(n, "skill"), a = e.getSkill(n);
if (a) {
var s = a.mpCost;
if (y.mediator.attackMpCost >= 0) {
s = y.mediator.attackMpCost;
y.mediator.attackMpCost = -1;
}
if (r && r.Cost > 0 && y.myActor.mp >= s) {
y.mediator.mask.active = !0;
y.mediator.nlLabel.string = p.getText(3) + "(" + s + ")";
return;
}
}
y.reqAction(1, 0, y.myTarget ? y.myTarget.id : 0);
});
return [ 3, 15 ];

case 6:
this.ultBtnClick();
return [ 3, 15 ];

case 7:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
t.RogueRoleInfo.getSkillsByType(h.NEIGONG).length <= 1 ? E.default.show(p.getText(437)) : y.myActor.hp == y.myActor.hpLmt ? E.default.show(p.getText(81)) : y.myActor.mp <= 0 ? E.default.show(p.getText(82)) : y.reqAction(3);
});
return [ 3, 15 ];

case 8:
(r = this.createItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
a = S.default.prefabs.get("battle/ItemSelect", cc.Prefab);
(l = cc.instantiate(a)).getComponent(T.ItemSelectView).setData(r);
l.on(f.EvName.USED_ITEM_EVENT, function(t) {
l.targetOff(y);
M.PopUpMgr.removePopUp(l);
var e = t.data;
y.reqAction(2, e, y.myTarget ? y.myTarget.id : 0);
}, this);
M.PopUpMgr.addPopUp(l, I.LayerMgr.topLayer, M.Modal.Translucent, !0);
return [ 3, 15 ];

case 9:
this.reqAction(0);
return [ 3, 15 ];

case 10:
this.reqAction(7);
return [ 3, 15 ];

case 11:
(d = this.getQuickItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
g = S.default.prefabs.get("battle/QuickUse", cc.Prefab);
(m = cc.instantiate(g)).getComponent(b.QuickUseView).setData(d);
m.on(f.EvName.USED_ITEM_EVENT, function(t) {
m.targetOff(y);
M.PopUpMgr.removePopUp(m);
var e = t.data;
y.reqAction(2, e, y.myTarget ? y.myTarget.id : 0);
}, this);
M.PopUpMgr.addPopUp(m, I.LayerMgr.topLayer, M.Modal.Translucent, !0);
return [ 3, 15 ];

case 12:
this.moveBtnClick();
return [ 3, 15 ];

case 13:
this.mediator.mask.active = !1;
this.reqAction(1, 1, this.myTarget ? this.myTarget.id : 0);
return [ 3, 15 ];

case 14:
return [ 3, 15 ];

case 15:
return [ 2 ];
}
});
});
}, this);
this.node.on(f.EvName.ON_GET_MP_ULTSKILLS, function(o) {
var i = o;
if (i && i.length > 0) {
var n = e, r = S.default.prefabs.get("ultskillpane/UltSkillSelectionPane", cc.Prefab), a = cc.instantiate(r);
M.PopUpMgr.addPopUp(a, I.LayerMgr.topLayer, 1, !0);
var s = a.getComponent(R.UltSkSelectionPane);
s.setSkillData(i);
s.callback = function(e) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
M.PopUpMgr.removePopUp(a);
var o = t.RogueRoleInfo.entity, i = !0, r = e.id;
if (!e.copied) {
var s = c.getItem(r, "skill_condition");
if (s.usecondition.length > 0) {
s.usecondition[0];
o.getSkillLv(s.usecondition[1]) < s.usecondition[2] && (i = !1);
}
}
if (i) n.reqAction(6, r, n.myTarget ? n.myTarget.id : 0); else {
var l = c.getItem(s.usecondition[1], "skill");
E.default.show(p.getText(1391).replace(/\[1\]/, p.getText(l.Name)).replace(/\[2\]/, s.usecondition[2]));
}
});
};
} else E.default.show(p.getText(468));
}, this);
C.MessageCenter.on(f.EvName.ON_MPPVE_TARGET_CHANGE, function(t, o) {
var i = o;
if (i) {
var n = e.actorDic[i];
if (n) {
e.myTarget = n;
var r = e.selectIcon.getComponent(A.SelectionMark), a = n.node.getPosition();
a.y += 50;
e.selectIcon.setPosition(a);
r.setState(e.myTarget.team == e.myActor.team ? 1 : 0);
}
}
}, this);
this.node.on(f.EvName.PLAY_WITH_MPBATTLEINFO, function(t) {
e.rDataList.push(t);
e.isPlaying || e.startPlay();
}, this);
this.node.on(f.EvName.SHAKE_SCREEN, function() {
(0, cc.tween)(e.mediator.outerContainer).by(.1, {
position: cc.v3(-10, -10)
}).by(.1, {
position: cc.v3(20, 20)
}).by(.1, {
position: cc.v3(-20, -20)
}).by(.1, {
position: cc.v3(20, 20)
}).by(.1, {
position: cc.v3(-20, -20)
}).by(.1, {
position: cc.v3(10, 10)
}).start();
}, this);
this.node.on(f.EvName.FULLSCREEN_EFFECT, function(t) {
var o = t.data[0], i = t.data[1], n = t.data[2];
if (void 0 === e.fullscreenEffects[o]) {
var r = cc.assetManager.getBundle("btstefs"), a = new cc.Node();
if ([ 3530, 3532, 3534 ].indexOf(n) >= 0) {
e.mediator.bottomfullscreenEffectLayer.addChild(a);
a.y = cc.winSize.height / 8;
a.setScale(cc.v3(.5, .5, 1));
} else if ("2264_eff" == o) {
e.mediator.bottomfullscreenEffectLayer.addChild(a);
a.y = -cc.winSize.height / 4;
a.setScale(cc.v3(.8, .8, 1));
} else e.mediator.fullscreenEffectLayer.addChild(a);
e.fullscreenEffects[o] = a;
var s = a.addComponent(sp.Skeleton);
s.skeletonData = r.get(o + "/" + o, sp.SkeletonData);
s.premultipliedAlpha = !1;
s.setAnimation(0, i, !0);
}
}, this);
this.node.on(f.EvName.FULLSCREEN_EFFECT_REMOVE, function(t) {
var o = t.data;
if (e.fullscreenEffects[o]) {
e.fullscreenEffects[o].removeFromParent(!0);
delete e.fullscreenEffects[o];
}
}, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagation();
e.touchBeginTs = Date.now();
e.touchDown = !0;
for (var o = null, i = t.getLocation(), n = cc.find("Canvas/Main Camera"), r = null == n ? void 0 : n.getComponent(cc.Camera), a = null == r ? void 0 : r.getScreenToWorldPoint(cc.v3(i.x, i.y, 0)), s = e.displayList.length - 1; s >= 0; --s) {
var l = e.displayList[s].getComponent(k.MpActor);
if (l && l.hitTest(a)) {
o = l;
break;
}
}
e.touchTarget = o;
}, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.touchDown = !1;
e.mediator.interactable && e.touchTarget && Date.now() - e.touchBeginTs <= 600 && C.MessageCenter.dispatch(f.EvName.ON_MPPVE_TARGET_CHANGE, e.touchTarget.id);
}, this);
this.node.on(f.EvName.SHOW_MP_PLAYER_INFO, function(t) {
var o = S.default.prefabs.get("mpbattleui/mpPlayerInfo", cc.Prefab), i = cc.instantiate(o);
M.PopUpMgr.addPopUp(i, e.node, M.Modal.Translucent, !0);
var n = i.getComponent(N.MpPlayerInfo), r = t.id, a = e.actorDic[r];
null == n || n.setStatus(a.actorName, a.hp, a.hpLmt, a.hpMax, a.mp, a.mpMax, t.info);
a.isHuman ? null == n || n.setPlayer(a.playerInfo) : null == n || n.setNpcFigure(a.npcID);
});
this.node.on(f.EvName.DOUBLE_PLAY_SPEED_BUBBLE, function() {
e.unscheduleAllCallbacks();
e.ReadText(e.curBubbleIndex);
e.txtIndex <= e.txtArr.length && 0 != e.txtIndex && e.schedule(function() {
e.ReadText(e.curBubbleIndex);
}, 1, e.txtArr.length - e.txtIndex);
});
this.mediator.btnArr[8].node.active = !1;
this.mediator.addDisabledBtn(8);
this.mediator.addDisabledBtn(5);
};
o.prototype.createItemList = function() {
var e = this, o = [], i = {};
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
i = t.RogueRoleInfo.type2Items[2];
for (var n in i) {
var r = Number(n);
if (e.isItemAvailable(r)) {
var a = c.getItem(n, "item");
2 != a.Effect && 3 != a.Effect && 6 != a.Effect && 25 != a.Effect && 23 != a.Effect && 24 != a.Effect && 33 != a.Effect || i[n] > 0 && o.push(e.createListItem(r, i[r]));
}
}
return o;
});
return o;
};
o.prototype.getQuickItemList = function() {
var e = this, o = [], i = {};
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(n) {
i = n.RogueRoleInfo.type2Items[2];
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
for (var n = t.RogueRoleModel.getCurQuickUseItems(), r = 0; r < n.length; r++) {
var a = n[r];
e.isItemAvailable(a) && i[a] > 0 && o.push(e.createListItem(a, i[a]));
}
return o;
});
});
return o;
};
o.prototype.addItem2Cd = function(e) {
var o = c.getItem(e, "item");
this.itemID2R[o.cd_public] = {
r: this.turn,
cd: o.fightcold
};
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
t.RogueRoleInfo.getItemNum(e) > 0 && t.RogueRoleInfo.removeItem(e, 1);
});
};
o.prototype.processOver = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var o = t.RogueModel.entity, i = e.myActor;
o.hp.limit = i.hpLmt;
o.hp.remaining = i.hp;
o.mp.remaining = i.mp;
var n = c.getItem(e.state.mainNpc, "npc"), r = 0, a = 0, s = 2 == e.state.winID ? 2 : 1;
for (var l in e.data[s]) {
var h = e.data[s][l];
for (var u in h) {
r += h[u][0];
(i = e.actorDic[u]) && (a += i.dmgReceived);
}
}
var g = a / r, m = [ 2 == e.state.winID, (100 * g).toFixed(2), e.turn, p.getText(n.NpcName) ], y = {
esc: 0 == e.state.winID,
data: m,
npcID: e.state.mainNpc
}, v = new d.CustomEvent(f.EvName.GAME_COMPLETE, !0);
v.data = y;
e.node.dispatchEvent(v);
});
};
return r([ D ], o);
}(l.SPMPBattleUI);
o.RogueMPBattleUI = P;
cc._RF.pop();
}, {
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/RogueRoleModel": void 0,
"../../../scripts3/model3/vos/RogueRoleInfo": void 0,
"../../battlesystem//utils/WeaponTypes": "WeaponTypes",
"../../battlesystem/SkillTypes": "SkillTypes",
"../../core/events/CustomEvent": "CustomEvent",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/wSocket/WebSocketModel": "WebSocketModel",
"../../utils/EvName": "EvName",
"../battle/btcomps/ItemSelectView": "ItemSelectView",
"../battle/btcomps/Juggler": "Juggler",
"../battle/btcomps/QuickUseView": "QuickUseView",
"../battle/btcomps/UltSkSelectionPane": "UltSkSelectionPane",
"../uicomponents/Alert": "Alert",
"./MPUIMediator": "MPUIMediator",
"./MpPlayerInfo": "MpPlayerInfo",
"./SPMPBattleUI": "SPMPBattleUI",
"./SelectionMark": "SelectionMark",
"./mpactors/MpActor": "MpActor"
} ],