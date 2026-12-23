ChatOrCheckNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9fdcpARBhC8LUnC2JidNA/", "ChatOrCheckNpc");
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
o.ChatOrCheckNpc = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/GlobalData"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/IntimacyModel"), h = t("../../../scripts/models/SkillTable"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/MarryModel"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/gui/uicomponents/Alert"), v = t("../../../scripts/models/GameSaveModel"), y = t("../../../scripts/core/events/MessageCenter"), I = t("../../../scripts/mgrs/SaveDataMgr"), b = t("../../../scripts/mgrs/BundleMgr"), C = t("../../../scripts/models/InventoryModel"), _ = t("../../../scripts/utils/EvName"), M = t("../../../scripts/models/UserModel"), B = t("../../../scripts/models/ChildrenModel"), N = t("../../../scripts/models/TaskModel"), S = t("../../../scripts/mgrs/LayerMgr"), T = t("../../../scripts/mgrs/GSceneMgr"), L = t("../../../scripts/models/TowerModel"), P = cc._decorator.ccclass, U = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.flag = 0;
t.desStr = "";
t.taskObj = [];
t.npcData = {};
t.currentType = 0;
t.sprite_labelName = null;
t.nameLabel = null;
t.enterBtn = null;
t.cancleBtn = null;
t.detailLabel = null;
t.sprite_button = null;
t.sprite_NextNode = null;
t.cirRole = null;
t.taskCircleObj = {};
t.isRogueBoss = !1;
return t;
}
o.prototype.initBaseData = function() {
this.flag = 0;
this.desStr = "";
};
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.sprite_labelName = this.getPathByNode("sprite/labelName");
this.sprite_labelName.active = !1;
this.nameLabel = this.getPathByNode("sprite/label");
this.enterBtn = this.getPathByNode("sprite/NextNode/Button_0");
this.cancleBtn = this.getPathByNode("sprite/NextNode/Button_1");
this.detailLabel = this.getPathByNode("sprite/NextNode/Label");
this.sprite_NextNode = this.getPathByNode("sprite/NextNode");
this.sprite_button = this.getPathByNode("sprite/button");
this.cirRole = this.getPathByNode("sprite/circleRole");
this.addButtonListen(this.sprite_button, this, this.onClickEvent);
this.addButtonListen(this.enterBtn, this, this.showSecondConfirm);
this.addButtonListen(this.cancleBtn, this, this.onCancleBtn);
};
o.prototype.addEventListeners = function() {
y.MessageCenter.on(_.EvName.KILL_SELF, this.killOneselfCallBack, this);
this.node.on(cc.Node.EventType.TOUCH_END, this.closeEvent, this, !1);
};
o.prototype.removeEventListeners = function() {
y.MessageCenter.off(_.EvName.KILL_SELF, this.killOneselfCallBack, this);
this.node.off(cc.Node.EventType.TOUCH_END, function() {}, this, !1);
};
o.prototype.start = function() {
if (87 == this.flag) this.npcTalkShowUI(); else if (88 == this.flag) {
this.sprite_labelName.active = !0;
this.sprite_labelName.getComponent(cc.Label).string = r.getText(this.npcData.NpcName);
this.isRogueBoss ? this.nameLabel.getComponent(cc.Label).string = this.setRogueBossNpcData(this.npcData) : this.nameLabel.getComponent(cc.Label).string = this.setNpcData(this.npcData);
} else 1 == this.flag ? this.nameLabel.getComponent(cc.Label).string = this.setNpcSpecialData() : this.desStr && (this.nameLabel.getComponent(cc.Label).string = this.desStr);
if (this.taskCircleObj.hasOwnProperty("taskId") && 1000010 == Math.floor(this.taskCircleObj.taskId)) {
var t = a.getItem(this.taskCircleObj.circleTaskObj.visitNpc, "npc");
this.setColorSpriteFrame(this.cirRole, "npcs/" + t.ModelID);
}
};
o.prototype.onClickEvent = function() {
f.PopUpMgr.removePopUp(this.node);
y.MessageCenter.dispatch(_.EvName.CHECK_NPC_CLOSE_EVENT);
};
o.prototype.setNpcID = function(t, e, o) {
void 0 === o && (o = !1);
this.npcData = t;
this.flag = e;
this.isRogueBoss = o;
};
o.prototype.setShowStringFun = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = {});
this.desStr = t;
this.npcData = o;
this.currentType = e;
this.sprite_button.active = 85 == e;
};
o.prototype.onSuicide = function(t, e) {
this.taskObj = e;
this.sprite_button.active = !1;
this.nameLabel.getComponent(cc.Label).string = t;
};
o.prototype.setNotFinishTask = function(t, e) {
this.desStr = t;
this.currentType = 0;
this.taskCircleObj = e;
};
o.prototype.changeToNext = function() {
this.taskObj && this.taskObj.splice(0, 1);
if (null != this.taskObj && this.taskObj.length) {
this.sprite_labelName.active = !1;
this.nameLabel.active = !1;
this.sprite_button.active = !1;
this.sprite_NextNode.active = !0;
this.detailLabel.getComponent(cc.Label).string = this.taskObj[0];
} else f.PopUpMgr.removePopUp(this.node);
};
o.prototype.closeEvent = function() {
switch (this.currentType) {
case -1:
y.MessageCenter.dispatch(_.EvName.CHECK_NPC_CLOSE_EVENT);
f.PopUpMgr.removePopUp(this.node);
break;

case 5:
if (this.npcData.hasOwnProperty("taskObj")) {
y.MessageCenter.dispatch(_.EvName.CHECK_NPC_CLOSE_EVENT);
N.TaskModel.reqFinishTaskMsg(this.npcData, 0);
f.PopUpMgr.removePopUp(this.node);
}
break;

case 6:
var t = a.getDropRewards(this.npcData.Drop);
t.length && C.InventoryModel.addItem(t[0].id, t[0].n);
y.MessageCenter.dispatch(_.EvName.CHECK_NPC_CLOSE_EVENT);
f.PopUpMgr.removePopUp(this.node);
break;

case 10:
y.MessageCenter.dispatch(_.EvName.CHECK_NPC_CLOSE_EVENT);
v.GameSaveModel.reqOpenBoxReward();
f.PopUpMgr.removePopUp(this.node);
break;

default:
this.changeToNext();
}
};
o.prototype.showSecondConfirm = function() {
var e = h.SkillTable.getMyRoleArtLv(), o = a.getConstByID(286);
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/DelegateMgr");
}).then(function(t) {
t.DelegateMgr.isWorking ? m.default.show(r.getText(6000320)) : o && e > o ? m.default.show(r.getText(7277)) : v.GameSaveModel.sendKilloneselfMsg();
});
};
o.prototype.onCancleBtn = function() {
f.PopUpMgr.removePopUp(this.node);
m.default.show(r.getText(512));
};
o.prototype.npcTalkShowUI = function() {
var t = this.npcData.Dialog, e = Math.floor(Math.random() * t.length);
this.nameLabel.getComponent(cc.Label).string = r.getText(t[e]);
};
o.prototype.getSkillName = function(t) {
var e = a.getItem(t, "skill");
return r.getText(e.Name);
};
o.prototype.getSkillNameS = function() {
return this.getSkillName(this.npcData.jineng[0]) + "," + this.getSkillName(this.npcData.qinggong[0]) + "," + this.getSkillName(this.npcData.neigong[0]);
};
o.prototype.setRogueBossNpcData = function(t) {
for (var e, o = 0 == parseInt(t.Age) ? r.getText(69226) : r.getText("96"), i = p.default.getIntimacy(t.NpcID), s = a.likenessArr, n = 0; n < s.length; ++n) if (i < (v = s[n]).Likability[1]) {
e = v.Description;
break;
}
o = (o = (o = (o = o.replace(/\[30\]/, r.getText(e) + "(" + p.default.getIntimacy(t.NpcID) + ")")).replace(/\[16\]/g, "")).replace(/\[11\]/g, r.getText(t.NpcName))).replace(/\[12\]/g, r.getText(t.Age));
var l = h.SkillTable.getSkillLevel(M.UserModel.entity.attackSkillEquipped), u = a.getConstByID("1") + a.getConstByID("47") * Math.pow(l, a.getConstByID("48")), g = (t.exp - M.UserModel.entity.exp) / u;
g > 50 && (g = 50);
g < -50 && (g = -50);
for (var f = 0, m = 1; a.getTable("experience").hasOwnProperty(m); ++m) {
var v;
if (g <= (v = a.getItem(m, "experience")).TopLimit) {
f = v.Description;
break;
}
}
f && (o = o.replace(/\[1\]/, r.getText(f)));
var y = t.jineng[1];
t.qinggong[1] > y && (y = t.qinggong[1]);
t.neigong[1] > y && (y = t.neigong[1]);
(y += d.RoleOtherInfo.reBirthTime * a.getConstByID("88")) > c.maxSkillLevel && (y = c.maxSkillLevel);
0 == y && (y = 1);
var I = a.getItem(parseInt(y), "level");
o = o.replace(/\[13\]/g, r.getText(I.SkillEvaluate));
var b, C = a.getItem(t.Weapon, "item"), _ = 0;
if (C) for (m = 1; ;++m) {
var B = "Property" + m;
if (!C.hasOwnProperty(B) || 0 == C[B]) break;
if (9 == C[B]) {
_ = C["Data" + m];
break;
}
}
b = 0 == _ ? r.getText(431) : _ < 14 ? r.getText(432) : _ < 20 ? r.getText(433) : _ < 40 ? r.getText(434) : r.getText(435);
return (o = o.replace(/\[14\]/g, b)).replace(/\[15\]/g, this.getSkillNameS());
};
o.prototype.setNpcData = function(t) {
for (var e, o = 0 == parseInt(t.Age) ? r.getText(69226) : r.getText("96"), i = p.default.getIntimacy(t.NpcID), s = a.likenessArr, n = 0; n < s.length; ++n) if (i < (I = s[n]).Likability[1]) {
e = I.Description;
break;
}
o = (o = (o = (o = o.replace(/\[30\]/, r.getText(e) + "(" + p.default.getIntimacy(t.NpcID) + ")")).replace(/\[16\]/g, "")).replace(/\[11\]/g, r.getText(t.NpcName))).replace(/\[12\]/g, r.getText(t.Age));
var l = h.SkillTable.getSkillLevel(M.UserModel.entity.attackSkillEquipped), u = a.getConstByID("1") + a.getConstByID("47") * Math.pow(l, a.getConstByID("48")), g = t.exp;
if (2 == T.GSceneMgr.mode) {
var f = a.getItem(L.TowerModel.curFloorNum, "lh_level");
f && (g = a.getItem(f.bosslevel, "level").exp);
}
var m = (g - M.UserModel.entity.exp) / u;
m > 50 && (m = 50);
m < -50 && (m = -50);
for (var v = 0, y = 1; a.getTable("experience").hasOwnProperty(y); ++y) {
var I;
if (m <= (I = a.getItem(y, "experience")).TopLimit) {
v = I.Description;
break;
}
}
v && (o = o.replace(/\[1\]/, r.getText(v)));
var b = t.jineng[1];
t.qinggong[1] > b && (b = t.qinggong[1]);
t.neigong[1] > b && (b = t.neigong[1]);
(b += d.RoleOtherInfo.reBirthTime * a.getConstByID("88")) > c.maxSkillLevel && (b = c.maxSkillLevel);
0 == b && (b = 1);
var C = a.getItem(parseInt(b), "level");
o = o.replace(/\[13\]/g, r.getText(C.SkillEvaluate));
var _ = "";
if (0 == t.Weapon && t.Equip.length <= 0) _ = r.getText(363); else {
var B = 0 == t.Weapon ? "" : r.getText(a.getItem(t.Weapon, "item").Name), N = "";
for (y = 0; y < t.Equip.length; ++y) {
0 != y && (N += " ");
N += r.getText(a.getItem(t.Equip[y], "item").Name);
}
"" != B && (_ += B);
"" != N && (_ += "" == _ ? N : " " + N);
}
var S, P = a.getItem(t.Weapon, "item"), U = 0;
if (P) for (y = 1; ;++y) {
var k = "Property" + y;
if (!P.hasOwnProperty(k) || 0 == P[k]) break;
if (9 == P[k]) {
U = P["Data" + y];
break;
}
}
S = 0 == U ? r.getText(431) : U < 14 ? r.getText(432) : U < 20 ? r.getText(433) : U < 40 ? r.getText(434) : r.getText(435);
return (o = o.replace(/\[14\]/g, S)).replace(/\[15\]/g, _);
};
o.prototype.setNpcSpecialData = function() {
var t = r.getText("jh40"), e = u.MarryModel.getWifeNpcId(), o = a.getItem(e, "npc"), i = parseInt(u.MarryModel.wifeUpdateData.lv), s = a.getItem(i, "level");
t = t.replace(/\[1\]/g, r.getText(s.SkillEvaluate));
var n = h.SkillTable.getSkillLevel(M.UserModel.entity.attackSkillEquipped), c = a.getConstByID("1") + a.getConstByID("47") * Math.pow(n, a.getConstByID("48")), l = (o.exp - M.UserModel.entity.exp) / c;
l > 50 && (l = 50);
l < -50 && (l = -50);
for (var p = 0, f = 1; a.getTable("experience").hasOwnProperty(f); ++f) if (l <= (v = a.getItem([ f ], "experience")).TopLimit) {
p = v.Description;
break;
}
p && (t = t.replace(/\[2\]/, r.getText(p)));
var m, v = a.getTable("baseface")[o.face];
m = 0 == parseInt(o.sex) ? o.Age < 106 ? v.Man : v.OldMan : o.Age < 106 ? v.Women : v.OldWomen;
t = (t = (t = t.replace(/\[3\]/, r.getText(m))).replace(/\[4\]/, d.RoleOtherInfo.changeInputWordStr(g.RoleBaseInfo.userName))).replace(/\[5\]/, u.MarryModel.happinessNum);
0 == g.RoleBaseInfo.sexId && 2 == u.MarryModel.loveState && (t = t + "\n\n" + B.ChildrenModel.getChildrenAgeDes());
return t;
};
o.prototype.killOneselfCallBack = function(t, e) {
if (1 == e.eRet) {
f.PopUpMgr.removePopUp(this.node);
I.SaveDataMgr.killRoleClear();
b.default.prefabs.load("suicideUI/SuicideResultUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, S.LayerMgr.popUpLayer);
});
} else m.default.show(r.getText("572"));
};
return n([ P ], o);
}(l.UIComponent);
o.ChatOrCheckNpc = U;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/GlobalData": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SaveDataMgr": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/GameSaveModel": void 0,
"../../../scripts/models/IntimacyModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/mgrs3/DelegateMgr": void 0
} ],