GoodEvilNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "05f05lIzmFAgZouakhbVzyk", "GoodEvilNpc");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GoodEvilNpc = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/mgrs/LayerMgr"), c = t("../../../scripts/utils/MadUtilsTS"), p = t("../../model3/GoodEvilModel"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gamescenes/objects/Npc"), u = t("../maputils3/GoodEvilUtil"), d = t("../../../scripts/mgrs/GSceneMgr"), g = t("../../../scripts/mgrs/BundleMgr"), m = t("../../../scripts/utils/LayerMask"), f = t("../../../scripts/models/ActiveModel"), y = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/gameconfigs/LangMgr"), _ = cc._decorator, M = _.ccclass, C = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curDialogueUI = null;
e.stopTaunt = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.schedule(this.showTaunt, 7);
};
e.prototype.updateSkillData = function() {
this._npcData.skillID2Level = c.MadUtilsTS.getNpcSkLvDic(this._npcData);
for (var t in this._npcData.skillID2Level) 3 != l.getItem(t, "skill").Type1 && (this._npcData.skillID2Level[t] += 0);
this._npcData.jineng[1] += 0;
this._npcData.jineng[1] > 999 && (this._npcData.jineng[1] = 999);
this._npcData.qinggong[1] += 0;
this._npcData.qinggong[1] > 999 && (this._npcData.qinggong[1] = 999);
this._npcData.neigong[1] += 0;
this._npcData.neigong[1] > 999 && (this._npcData.neigong[1] = 999);
this._npcData.fistSkill[1] += 0;
this._npcData.fistSkill[1] > 999 && (this._npcData.fistSkill[1] = 999);
this._npcData.exp *= 1;
this._npcData.exp = Math.floor(this._npcData.exp);
this._npcData.bili += 0;
this._npcData.shenfa += 0;
this._npcData.gengu += 0;
this._npcData.wuxing += 0;
};
e.prototype.updateNpcData = function(t) {
this._npcData = t;
this.updateSkillData();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.showTaunt);
};
e.prototype.removBubbleUI = function() {
if (this.curDialogueUI) {
this.curDialogueUI.removeFromParent();
this.curDialogueUI = null;
}
};
e.prototype.onBubbleUI = function(t, e) {
var o = this;
if (this.spriteNode && this.node.active && e.fightData && e.fightData.npcID == this._npcID) {
var i = this.node.convertToWorldSpaceAR(cc.v3(0, 0, 0)), s = a.LayerMgr.popUpLayer.convertToNodeSpaceAR(i);
s.x -= a.LayerMgr.camera.node.position.x;
s.y -= a.LayerMgr.camera.node.position.y;
this.curDialogueUI = null;
g.default.prefabs.load("FightDialogueUI", cc.Prefab, function(t, i) {
if (cc.isValid(o.node, !0) && cc.isValid(o.spriteNode, !0)) {
var n = cc.instantiate(i);
c.MadUtilsTS.changeLayerFor(n, m.LayerMask.map);
o.curDialogueUI = n;
o.node.addChild(n);
var r = n.addComponent("FightDialogueUI");
r.setData(e);
var a = r.getWidth() + 20, p = cc.view.getVisibleSize(), l = 0;
s.x = s.x % 360;
if (s.x > 0) a / 2 > (h = p.width / 2 - s.x) && (l = -(a / 2 - h)); else {
var h;
a / 2 > (h = p.width / 2 + s.x) && (l = a / 2 - h);
}
Math.abs(l) > 360 && (l = 0);
n.setPosition(cc.v3(l, 150, 0));
n.setSiblingIndex(10);
}
});
}
};
e.prototype.showTaunt = function() {
this.stopTaunt || this.onBubbleUI(null, {
str: u.GoodEvilUtil.getTalkStr(),
type: 1,
time: 2,
fightData: {
npcID: p.GoodEvilModel.npcInfo.npcId
}
});
};
e.prototype.showFightTalk = function(t) {
this.stopTaunt = !0;
this.removBubbleUI();
this.onBubbleUI(null, {
str: u.GoodEvilUtil.getFightTalkStr(),
type: 99,
time: 2,
fightData: {
npcID: this._npcID
},
cb: t
});
};
e.prototype.reaction = function() {
1008 == d.GSceneMgr.curSceneID && f.ActiveModel.getSaveVillageState() ? y.default.show(v.getText("1013")) : cc.assetManager.getBundle("prefabs").load("goodEvil/goodEvilTask/GoodEvilAlertUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.getComponent("GoodEvilAlertUI").setData(1);
r.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer, r.Modal.Transparent, !0);
});
};
return n([ M ], e);
}(h.Npc));
o.GoodEvilNpc = C;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/GoodEvilModel": "GoodEvilModel",
"../maputils3/GoodEvilUtil": "GoodEvilUtil"
} ],