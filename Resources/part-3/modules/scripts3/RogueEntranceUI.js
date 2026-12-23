RogueEntranceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "be897O0bZtKFr0Wj80Sy/dq", "RogueEntranceUI");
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
o.RogueEntranceUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/RogueModel"), u = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/gameconfigs/CFMgr"), g = t("../../../utils3/RogueUtil"), m = t("../../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../../scripts/mgrs/BundleMgr"), y = t("../../../../scripts/mgrs/LayerMgr"), v = t("../../../../scripts/mgrs/TimeMgr"), _ = t("../../../../scripts/models/RumorModel"), M = cc._decorator, C = M.ccclass, I = M.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/entrance/RogueEntranceUI";
e.bg = null;
e.skeleton = null;
e.btnBack = null;
e.btnTip = null;
e.btnDifficulty = null;
e.difficultyLabel = null;
e.effect1 = null;
e.effect2 = null;
e.btnTalent = null;
e.tipIcon = null;
e.btnEnter = null;
e.passPrevious = null;
e.remainTime = null;
e.addNode = null;
e.addIcon = null;
e.addNum = null;
e.seasonEnd = null;
e.talentTip = null;
e.tianxiangDes = null;
e.tianxiangIcon = null;
e.difficulty = 0;
e.addItemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addItemId = d.getConstByID(546);
this.difficultyLabel = this.getPathByNode("bg/btnDifficulty/difficulty").getComponent(cc.Label);
this.effect1 = this.getPathByNode("bg/effect1").getComponent(cc.Label);
this.effect2 = this.getPathByNode("bg/effect2").getComponent(cc.Label);
this.passPrevious = this.getPathByNode("bg/passPrevious").getComponent(cc.Label);
this.remainTime = this.getPathByNode("bg/remainTime").getComponent(cc.Label);
this.addNum = this.getPathByNode("bg/addNode/addNum").getComponent(cc.Label);
this.seasonEnd = this.getPathByNode("bg/seasonEnd").getComponent(cc.Label);
this.tianxiangDes = this.getPathByNode("bg/tianxiangIcon/tianxiangDes").getComponent(cc.Label);
this.tianxiangIcon = this.getPathByNode("bg/tianxiangIcon");
this.tianxiangIcon.active = !1;
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnDifficulty, this, this.onClickDifficulty);
this.addButtonListen(this.btnTalent, this, this.onClickTalent);
this.addButtonListen(this.btnEnter, this, this.onClickEnter);
this.addButtonListen(this.addIcon, this, this.onClickAdd);
this.addButtonListen(this.addNum.node, this, this.onClickAdd);
this.talentTip = this.getPathByNode("bg/btnTalent/tipIcon");
this.talentTip.active = h.RogueModel.showTalentTip;
this.difficulty = h.RogueModel.difficulty;
this.refresh();
this.setItemSprite(this.addIcon, this.addItemId);
this.tianxiangDes.string = "";
var e = d.getItem(h.RogueModel.tiaoxiangId, "rogue_buff");
if (e) {
var o = new cc.Node(), i = o.addComponent(cc.Label), s = u.getText(e.des);
i.fontSize = 25;
i.lineHeight = 32;
i.string = s;
i._forceUpdateRenderData();
var n = this.tianxiangIcon.width - 50;
if (o.width > 480) {
n += 480;
this.tianxiangDes.node.width = 480;
this.tianxiangDes.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.tianxiangDes.string = s;
this.tianxiangDes._forceUpdateRenderData();
} else {
this.tianxiangDes.string = s;
this.tianxiangDes._forceUpdateRenderData();
n += this.tianxiangDes.node.width;
}
this.tianxiangIcon.active = !0;
this.tianxiangIcon.x = -n / 2;
}
};
e.prototype.update = function() {
var t = Math.floor(Math.max(h.RogueModel.seasonEnd - v.TimeMgr.getSTimestamp(), 0) / 1e3);
this.seasonEnd.string = u.getText(6013049).replace(/\[1\]/g, _.RumorModel.showSecond2DayTime(t));
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickAdd = function() {
var t = this, e = d.getItem(this.addItemId, "item");
f.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(e, t.addIcon.getComponent(cc.Sprite).spriteFrame);
a.PopUpMgr.addPopUp(s, y.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onClickEnter = function() {
var t = this;
if (this.difficulty > 1 && h.RogueModel.remainEnterTime <= 0) {
if (m.RoleBaseInfo.getItemNum(this.addItemId) > 0) {
c.default.show(u.getText(6003997), [ {
flag: 0,
name: u.getText("332")
}, {
flag: 1,
name: u.getText("333")
} ], function(e) {
if (0 == e) {
h.RogueModel.enter(t.difficulty);
a.PopUpMgr.removePopUp(t.node);
}
});
return;
}
c.default.show(u.getText(6003459));
} else {
h.RogueModel.enter(this.difficulty);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickTalent = function() {
h.RogueModel.reqGetTalentData();
};
e.prototype.setEffect = function() {
var t = d.getItem(this.difficulty, "rogue_level");
this.effect1.node.active = !1;
this.effect2.node.active = !1;
this.effect1.string = u.getText(t.level_txt);
this.effect2.string = u.getText(t.level_txt);
this.effect1._forceUpdateRenderData();
this.effect1.node.width < this.effect2.node.width ? this.effect1.node.active = !0 : this.effect2.node.active = !0;
};
e.prototype.refresh = function() {
var t = this, e = d.getItem(this.difficulty, "rogue_level"), o = "entrance" + e.pic.toString();
if (!this.bg.getComponent(cc.Sprite).spriteFrame || this.bg.getComponent(cc.Sprite).spriteFrame.name != o) {
this.bg.opacity = 0;
this.setSpriteFrame(this.bg, "ui/rogue/" + o, !0, function() {
cc.tween(t.bg).to(.2, {
opacity: 255
}).start();
});
}
var i = "ui/uiSpine/rogue/entrance" + e.pic;
if (f.default.common.getInfoWithPath(i)) {
this.setSkeletonData(this.skeleton, i, "atk01");
this.skeleton.active = !0;
} else this.skeleton.active = !1;
this.difficultyLabel.string = u.getText(e.chapter);
this.setEffect();
var s = h.RogueModel.isUnlockDifficulty(this.difficulty);
this.btnEnter.active = s;
this.passPrevious.node.active = !s;
if (this.passPrevious.node.active) {
var n = d.getItem(this.difficulty - 1, "rogue_level");
this.passPrevious.string = u.getText(6001902).replace(/\[1\]/g, u.getText(n.chapter));
}
this.setRemainTime();
this.addNode.active = m.RoleBaseInfo.getItemNum(this.addItemId) > 0;
this.addNode.active && (this.addNum.string = m.RoleBaseInfo.getItemNum(this.addItemId).toString());
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.ROGUE_CHOOSE_DIFFICULTY, this.onChooseDifficulty, this);
r.MessageCenter.on(l.EvName.ROGUE_BUY_TIME, this.onBuyTime, this);
r.MessageCenter.on(l.EvName.ROGUE_SHOW_TALENT_TIP, this.onHideTalentUpTip, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.ROGUE_CHOOSE_DIFFICULTY, this.onChooseDifficulty, this);
r.MessageCenter.off(l.EvName.ROGUE_BUY_TIME, this.onBuyTime, this);
r.MessageCenter.off(l.EvName.ROGUE_SHOW_TALENT_TIP, this.onHideTalentUpTip, this);
};
e.prototype.onHideTalentUpTip = function(t, e) {
this.talentTip.active = e;
};
e.prototype.setRemainTime = function() {
this.remainTime.string = u.getText(6001892).replace(/\[1\]/g, h.RogueModel.remainEnterTime.toString());
};
e.prototype.onBuyTime = function() {
this.setRemainTime();
};
e.prototype.onChooseDifficulty = function(t, e) {
this.difficulty = e;
this.refresh();
};
e.prototype.onClickDifficulty = function() {
g.RogueUtil.showDifficulty();
};
e.prototype.onClickTip = function() {
c.default.show(u.getText(6001963));
};
n([ I(cc.Node) ], e.prototype, "bg", void 0);
n([ I(cc.Node) ], e.prototype, "skeleton", void 0);
n([ I(cc.Node) ], e.prototype, "btnBack", void 0);
n([ I(cc.Node) ], e.prototype, "btnTip", void 0);
n([ I(cc.Node) ], e.prototype, "btnDifficulty", void 0);
n([ I(cc.Node) ], e.prototype, "btnTalent", void 0);
n([ I(cc.Node) ], e.prototype, "tipIcon", void 0);
n([ I(cc.Node) ], e.prototype, "btnEnter", void 0);
n([ I(cc.Node) ], e.prototype, "addNode", void 0);
n([ I(cc.Node) ], e.prototype, "addIcon", void 0);
return n([ C ], e);
}(p.UIComponent);
o.RogueEntranceUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],