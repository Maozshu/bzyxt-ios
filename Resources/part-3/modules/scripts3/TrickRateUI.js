TrickRateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9a9a1kjgnlOzYX6LOaPWgX0", "TrickRateUI");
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
o.TrickRateUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../model3/TrickLotteryModel"), h = t("../../../../scripts/mgrs/TimeMgr"), u = t("../../../../scripts/models/RumorModel"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnClose = null;
e.content = null;
e.item = null;
e.des = null;
e.nextDes = null;
e.btnReward = null;
e.tanHao = null;
e.sBtn = null;
e.sTimer = null;
e.skillId = 0;
e.upId = 0;
e.typeId = 0;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickRateUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
var e = c.getItem(l.TrickLotteryModel.lotteryId, "skill_Trick_Lotterymachine");
this.typeId = e.type;
this.des = this.getPathByNode("Bg/des").getComponent(cc.Label);
this.nextDes = this.getPathByNode("Bg/nextDes").getComponent(cc.Label);
this.sBtn = this.getPathByNode("Bg/switchBtn");
this.sTimer = this.getPathByNode("Bg/sTimer").getComponent(cc.Label);
this.sBtn.active = !1;
this.addButtonListen(this.btnClose, this, this.onClickBtnClose);
this.addButtonListen(this.btnReward, this, this.onClickReward);
this.addButtonListen(this.sBtn, this, this.onClickSwitch);
this.loadItems();
this.setDes();
this.setReward();
};
e.prototype.setData = function(t, e) {
this.skillId = t;
this.upId = e;
};
e.prototype.update = function() {
if (3 == this.typeId && this.sTimer && !this.sBtn.active) {
var t = l.TrickLotteryModel.optionalCd, e = l.TrickLotteryModel.getOptionalCDTime(this.skillId), o = "";
if (e > 0) {
var i = e - h.TimeMgr.getSTimestamp();
i > 0 && (o = p.getText(6016219).replace(/\[1\]/, u.RumorModel.showSecond2DayTime(Math.floor(i / 1e3))));
} else t >= 999 && (o = p.getText(6016218));
this.sTimer.string = o;
this.sBtn.active = o.length <= 0;
}
};
e.prototype.onClickReward = function() {
l.TrickLotteryModel.openAchievementUI([ "TrickRateUI", this.skillId ]);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickSwitch = function() {
l.TrickLotteryModel.openOptionalTrickPool(this.upId);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setReward = function() {
this.btnReward.active = l.TrickLotteryModel.hasAchievement(this.skillId);
this.tanHao.active = l.TrickLotteryModel.skillCanGetReward(this.skillId);
};
e.prototype.setDes = function() {
var t = c.getItem(this.skillId, "skill"), e = p.getText(6000426).replace(/\[1\]/, p.getText(t.Name));
this.des.string = e;
var o = "";
if (3 != this.typeId) {
var i = l.TrickLotteryModel.lotteryData.nextSkillArr;
i.length >= 3 && (o = (o = (o = (o = p.getText(6000581)).replace(/\[1\]/, p.getText(c.getItem(i[0], "skill").Name))).replace(/\[2\]/, p.getText(c.getItem(i[1], "skill").Name))).replace(/\[3\]/, p.getText(c.getItem(i[2], "skill").Name)));
}
this.nextDes.string = o;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.getTrickGroups = function() {
return l.TrickLotteryModel.lotteryData[this.skillId.toString()];
};
e.prototype.getGroupDes = function(t) {
var e = c.getTable("skill_Trick");
for (var o in e) {
var i = e[o];
if (i.Trick_des_group == t) return p.getText(i.nameID).split("-")[0];
}
return "";
};
e.prototype.loadItems = function() {
var t = this.getTrickGroups(), e = c.getItem(this.skillId, "skill");
for (var o in t) {
var i = cc.instantiate(this.item);
i.getChildByName("skill").getComponent(cc.Label).string = p.getText(e.Name);
i.getChildByName("trick").getComponent(cc.Label).string = this.getGroupDes(o);
i.getChildByName("rate").getComponent(cc.Label).string = (100 * t[o]).toString() + "%";
this.content.addChild(i);
}
};
e.prototype.onClickBtnClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btnClose", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "btnReward", void 0);
n([ m(cc.Node) ], e.prototype, "tanHao", void 0);
return n([ g ], e);
}(a.UIComponent);
o.TrickRateUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../model3/TrickLotteryModel": "TrickLotteryModel"
} ],