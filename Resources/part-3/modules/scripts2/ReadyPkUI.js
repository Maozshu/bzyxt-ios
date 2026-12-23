ReadyPkUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a886eDY1ShN3IV0Z6k4eZg/", "ReadyPkUI");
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
o.ReadyPkUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), u = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/models/MultiPlayerModel"), m = t("../../../../scripts/models/ChatVSFightModel"), v = t("../../../../scripts/mgrs/GSceneMgr"), y = t("../../../../scripts/models/SchoolSquareModel"), I = t("../../../../scripts/models/ColorVerModel"), b = t("../../../../scripts/models/SkillTable"), C = t("../../../../scripts/models/vos/PlayerInfo"), _ = t("../../../../scripts/models/RumorModel"), M = t("../../../../scripts/mgrs/LoginMgr"), B = t("../../../../scripts/models/RoleOtherInfo"), N = cc._decorator.ccclass, S = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "chats/BattleMatch";
t.pkState = !1;
t.timeValue = 0;
t.setPower = !1;
t.timeNum = null;
t.flagstate = !1;
t.matchNpc = -1;
return t;
}
o.prototype.onLoad = function() {
var t;
e.prototype.onLoad.call(this);
this.startBtn = this.getPathByNode("Sprite/Button");
this.titleLabel = this.getPathByNode("Sprite/Button/Label").getComponent(cc.Label);
this.timeTxt = this.getPathByNode("Sprite/timeLabel").getComponent(cc.Label);
this.serverName = this.getPathByNode("Sprite/server").getComponent(cc.Label);
this.roleName = this.getPathByNode("Sprite/name").getComponent(cc.Label);
this.rewardBtn = this.getPathByNode("box");
this.actionNode = this.getPathByNode("Sprite");
this.endTimeText = this.getPathByNode("endTimeLabel").getComponent(cc.Label);
this.roleCoat_0 = this.getPathByNode("Sprite/showNode/RoleDressUI");
this.roleCoat_1 = this.getPathByNode("Sprite/showNode/NPCSprite");
this.desTxt = this.getPathByNode("Sprite/desLabel");
this.desTxt_1 = this.getPathByNode("Sprite/desLabel_1");
this.desTxt_2 = this.getPathByNode("Sprite/desLabel_2");
this.recBtn = this.getPathByNode("record");
this.addButtonListen(this.recBtn, this, this.onRecBtn);
this.addButtonListen(this.rewardBtn, this, this.onRewardBtn);
this.addButtonListen(this.startBtn, this, this.onTapCallBack);
null === (t = cc.find("intro", this.node)) || void 0 === t || t.on("click", function() {
l.default.show(r.getText(6044));
});
var o = this.getPathByNode("rec");
this.addButtonListen(o, this, this.onSetAICallBack);
this.addButtonListen(this.node, this, this.closeCallBack);
var i = this.getPathByNode("pkvideoBtn");
this.addButtonListen(i, this, this.onShowVideoCallBack);
(M.LoginMgr.checkMiniGame() || M.LoginMgr.checkMiniH5()) && (i.getComponent(cc.Widget).top += 80);
};
o.prototype.onShowVideoCallBack = function() {
p.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.flag = 1;
h.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
o.addComponent("ChatVideoBgUI");
});
};
o.prototype.addEventListeners = function() {
u.MessageCenter.on(g.EvName.CHATVS_FIGHT_EVENT, this.showPkRoleUI, this);
u.MessageCenter.on(g.EvName.CHAT_MATCH_NPC_EVENT, this.showMatchNpcUI, this);
u.MessageCenter.on(g.EvName.NET_WORK_CLOSED, this.onNetClosed, this);
};
o.prototype.removeEventListeners = function() {
u.MessageCenter.off(g.EvName.CHATVS_FIGHT_EVENT, this.showPkRoleUI, this);
u.MessageCenter.off(g.EvName.CHAT_MATCH_NPC_EVENT, this.showMatchNpcUI, this);
u.MessageCenter.off(g.EvName.NET_WORK_CLOSED, this.onNetClosed, this);
};
o.prototype.start = function() {
var t = this;
f.MultiPlayerModel.isCheckPKState = !0;
this.endTimeText.string = m.ChatVSFightModel.getPkEndTime();
p.default.prefabs.load("comUI/ChatVSBulletUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("ChatPKBarrageUI");
t.node.addChild(i);
t.bulLayer = i;
});
7 == v.GSceneMgr.mode && (y.SchoolSquareModel.isOpenPk = 1);
};
o.prototype.closeCallBack = function() {
h.PopUpMgr.removePopUp(this.node);
f.MultiPlayerModel.isCheckPKState = !1;
};
o.prototype.refresh = function() {
this.rewardBtn.active = !this.pkState;
this.endTimeText.node.active = !this.pkState;
this.node.getComponent(cc.Button).interactable = !this.pkState;
this.titleLabel.string = r.getText(this.pkState ? 4491 : 4490);
var e = this.actionNode.getComponent(sp.Skeleton);
this.timeTxt.node.active = this.pkState;
if (this.pkState) {
e.setAnimation(0, "atk01", !0);
e.setEventListener(function(e, o) {
"turn" == o.data.name && Promise.resolve().then(function() {
return t("../../../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playEffect("YJyuejia");
});
});
this.timeValue = 0;
} else e.setAnimation(0, "atk03", !0);
};
o.prototype.onTapCallBack = function() {
this.pkState = !this.pkState;
this.refresh();
this.pkState ? this.startMatchFight() : this.cancelMatchFight();
};
o.prototype.startMatchFight = function() {
var t = this;
this.timeNum = setTimeout(function() {
t.clearTimeFun();
m.ChatVSFightModel.reqMatchNpcOrRole();
}, 5e3);
};
o.prototype.clearTimeFun = function() {
if (this.timeNum) {
clearTimeout(this.timeNum);
this.timeNum = null;
}
};
o.prototype.cancelMatchFight = function() {
this.clearTimeFun();
if (this.flagstate) {
this.flagstate = !1;
0 == this.matchNpc && m.ChatVSFightModel.reqCancelCheckPKRole();
this.matchNpc = 0;
}
};
o.prototype.showSetPowerUI = function(t) {
if (m.ChatVSFightModel.scoreState && t >= 15 && !this.setPower) {
this.setPower = !0;
l.default.show(r.getText(4754), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t && m.ChatVSFightModel.reqCancelPk();
}, "", !1);
}
};
o.prototype.onNetClosed = function() {
this.cancelMatchFight();
};
o.prototype.showMatchNpcUI = function(t, e) {
this.matchNpc = e;
if (0 == e) {
this.flagstate = !0;
m.ChatVSFightModel.reqStartCheckRole();
} else {
var o = a.getItem(e, "npc"), i = this.actionNode.getComponent(sp.Skeleton);
i.setAnimation(0, "atk02", !1);
var s = this;
this.startBtn.active = !1;
this.timeTxt.node.active = !1;
i.setEndListener(function() {
var t = setTimeout(function() {
clearTimeout(t);
var i = I.ColorVerModel.getCurrentRes(), n = "npcs/" + o.ModelID;
i.load(n + "", cc.SpriteFrame, function(t, e) {
t || (s.roleCoat_1.getComponent(cc.Sprite).spriteFrame = e);
});
s.serverName.string = "";
s.roleName.string = r.getText(o.NpcName);
s.roleCoat_1.active = !0;
var a = {
exp: o.exp,
level: b.SkillTable.getMyRoleArtLv(),
qingID: o.qinggong[0],
neiID: o.neigong[0],
fistID: o.jineng[0]
};
s.showEnemyDes(a, {});
var c = r.getText(3914), l = r.getText(3904 + Math.ceil(10)), p = r.getText(4755).replace(/\[1\]/, c);
p = p.replace(/\[2\]/, l);
s.enterMatchNpcFight(e);
}, 1e3);
});
}
};
o.prototype.enterMatchNpcFight = function() {
var t = this, e = setTimeout(function() {
clearTimeout(e);
h.PopUpMgr.removePopUp(t.node);
}, 1e3);
};
o.prototype.showPkRoleUI = function(t, e) {
e.lookFace = JSON.parse(e.lookFace);
var o = this.actionNode.getComponent(sp.Skeleton);
o.setAnimation(0, "atk02", !1);
this.startBtn.active = !1;
this.timeTxt.node.active = !1;
this.pkState = !1;
var i = this, s = e.PowerLevel, n = e.roleName.split("_");
this.roleCoat_0.addComponent("CheckOtherDressUI").setDressData(e.lookFace);
i.roleCoat_0.active = !1;
o.setEndListener(function() {
var t = setTimeout(function() {
clearTimeout(t);
i.serverName.string = "【" + n[0] + "】";
var o = e.Offline ? "(" + r.getText(401) + ")" : "";
i.roleName.string = B.RoleOtherInfo.changeInputWordStr(n[1] + o);
i.roleCoat_0.active = !0;
i.showEnemyDes(e.lookFace, e);
var a = r.getText(3904 + m.ChatVSFightModel.powerNum), c = r.getText(3904 + parseInt(s)), l = r.getText(4755).replace(/\[1\]/, a);
l = l.replace(/\[2\]/, c);
}, 1e3);
});
};
o.prototype.showEnemyDes = function(t, e) {
var o = parseInt(t.exp), i = C.playerInfo.entity, s = b.SkillTable.getSkillLevel(i.attackSkillEquipped), n = a.getConstByID("1") + a.getConstByID("47") * Math.pow(s, a.getConstByID("48")), c = (o - i.exp) / n;
c > 50 && (c = 50);
c < -50 && (c = -50);
for (var l = 61083, p = 1; ;++p) if (a.getTable("experience").hasOwnProperty(p)) {
var h = a.getItem(p, "experience");
if (c <= h.TopLimit) {
l = h.Description;
break;
}
}
var d = "";
if (e.hasOwnProperty("Score")) {
var u = this.getChatPkScoreData(e.Score);
d = "【" + r.getText(u.name) + "】";
}
var g = a.getItem(t.level, "level"), f = r.getText(4498).replace(/\[45\]/, r.getText(g.SkillEvaluate));
f = f.replace(/\[1\]/, r.getText(l));
var m = "【" + r.getText(394) + "】", v = a.getItem(t.qingID, "skill"), y = a.getItem(t.neiID, "skill"), I = a.getItem(t.fistID, "skill");
m = m + "\n" + r.getText(v.Name) + "\n" + r.getText(y.Name) + "\n" + r.getText(I.Name);
this.desTxt.getComponent(cc.Label).string = d;
this.desTxt_1.getComponent(cc.Label).string = f;
this.desTxt_2.getComponent(cc.Label).string = m;
};
o.prototype.getChatPkScoreData = function(t) {
var e = 1, o = a.getTable("fight_part");
for (var i in o) {
var s = o[i];
if (t >= s.integral_down && t < s.integral_up) {
e = i;
break;
}
}
return o[e];
};
o.prototype.onRewardBtn = function() {
p.default.prefabs.load("chats/BattlePoint", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
});
};
o.prototype.onRecBtn = function() {
p.default.prefabs.load("chats/OfflineRecShowUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
});
};
o.prototype.onSetAICallBack = function() {
7 != v.GSceneMgr.mode ? p.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
o.addComponent("CustomAIMain").showCustomUI();
}) : l.default.show(r.getText(7649));
};
o.prototype.update = function(t) {
if (this.pkState) {
this.timeValue += t;
this.timeTxt.string = _.RumorModel.showMinuSecond(1e3 * this.timeValue);
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
if (this.bulLayer && cc.isValid(this.bulLayer)) {
this.bulLayer.removeFromParent();
p.default.prefabs.release("comUI/BulletUI", cc.Prefab);
}
d.LayerMgr.bulletTitleLayer.destroyAllChildren();
f.MultiPlayerModel.isCheckPKState = !1;
if (y.SchoolSquareModel.isOpenPk) {
y.SchoolSquareModel.isOpenPk = 0;
p.default.loadFrom(p.default.prefabs, "comUI/BulletUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
e.addComponent("BarrageModuleUI");
d.LayerMgr.bulletTitleLayer.addChild(e);
});
}
};
return n([ N ], o);
}(c.UIComponent);
o.ReadyPkUI = S;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/ChatVSFightModel": void 0,
"../../../../scripts/models/ColorVerModel": void 0,
"../../../../scripts/models/MultiPlayerModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/SchoolSquareModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/vos/PlayerInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],