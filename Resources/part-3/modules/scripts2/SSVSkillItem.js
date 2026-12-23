SSVSkillItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9013aHu7JJEP49Shm2JBwUx", "SSVSkillItem");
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
o.SSVSkillItem = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/GlobalData"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/CopyTeamModel"), h = t("../../../scripts/models/CrossServiceModel"), d = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/models/SkillUpgradeModel"), m = t("../../../scripts/models/InventoryModel"), v = cc._decorator.ccclass, y = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.bg = null;
t.btn = null;
t.titleLabel = null;
t.lvLabel = null;
t.lvNameLabel = null;
t.uniqueSkillLabel = null;
t.selectTag = !1;
t.tag = 0;
t.selectTableIndex = 0;
t.upBtn = null;
t.knackBtn = null;
t.index = 0;
t.mark = null;
t.btnSkinChange = null;
t.topUpBtn = null;
t.lbx = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.selectTag = !1;
this.tag = 0;
this.selectTableIndex = 0;
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Toggle");
this.btn.getChildByName("checkmark").active = !1;
this.titleLabel = this.getPathByNode("Bg1/TitleLabel");
this.lvLabel = this.getPathByNode("Bg1/LvLabel");
this.lvNameLabel = this.getPathByNode("Bg1/LvNameLabel");
this.uniqueSkillLabel = this.getPathByNode("Bg1/UniqueSkillLabel");
this.mark = this.getPathByNode("tip");
this.addButtonListen(this.node, this, this.selectItemEvent, null, 150);
this.upBtn = this.getPathByNode("Bg/ButtonUp");
this.upBtn.setSiblingIndex(1e3);
this.knackBtn = this.getPathByNode("Bg/knackbutton");
this.knackBtn.setSiblingIndex(999);
this.btnSkinChange = this.getPathByNode("btnSkinChange");
this.addButtonListen(this.knackBtn, this, this.onClickKnackBtn);
this.addButtonListen(this.upBtn, this, this.onUpSkill);
this.addButtonListen(this.btn, this, this.selectToggleEvent, null, 150);
this.addButtonListen(this.btnSkinChange, this, this.onClickSkinChange);
this.topUpBtn = this.getPathByNode("Bg1/TopUp");
if (this.topUpBtn) {
this.topUpBtn.active = !1;
this.addButtonListen(this.topUpBtn, this, this.onClickTopUp, 0);
}
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !1;
this.btnSkinChange.active = !1;
this.mark.active = !1;
this.lbx = this.titleLabel.x;
};
o.prototype.start = function() {
this.btn.active = !1;
this.bg.active = this.selectTag;
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !1;
this.btnSkinChange.active = !1;
this.setToggleInteractable(!1);
this.updateData();
};
o.prototype.setData = function(t, e, o, i, s) {
this.data = t;
this.tag = o;
this.index = i;
this.selectTableIndex = e;
this.selectTag = s;
};
o.prototype.updateData = function() {
var e = this;
this.upBtn.active = !1;
var o, i = r.getItem(this.data.id, "skill");
this.titleLabel.active = !0;
this.titleLabel.getComponent(cc.Label).string = a.getText(i.Name);
this.titleLabel.getComponent(cc.Label)._forceUpdateRenderData();
o = this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 40 + (this.lbx - this.titleLabel.x);
if (3 != i.Type1) {
this.lvLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv + (this.data.plus ? "+" + this.data.plus : "");
var s = r.getItem(this.data.lv, "level");
this.lvNameLabel.getComponent(cc.Label).string = a.getText(s.SkillEvaluate);
this.lvLabel.active = !0;
this.lvNameLabel.active = !0;
} else {
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
}
if (1 == i.Type || 3 == i.Type1) this.setCheckOn(!1); else {
this.setCheckOn(this.data.on);
this.setToggleInteractable(this.data.on);
}
this.lvNameLabel.active = !(9 == this.data.id);
if (8 == this.selectTableIndex || 9 == this.selectTableIndex) this.btn.active = !1; else {
this.btn.active = !0;
if (this.topUpBtn) {
this.topUpBtn.active = !0;
this.topUpBtn.setPosition(o - 5, 0);
var n = "up2";
1 == this.data.topup && (n = "up1");
this.changButtonTag(this.topUpBtn, this.data.topup);
this.setSpriteFrame(this.topUpBtn.getChildByName("bg"), n, !1, function() {
if (1 == e.data.topup) {
e.topUpBtn.active = !0;
e.topUpBtn.getChildByName("bg").active = !0;
} else if (0 == e.data.topup && e.bg.active) {
e.topUpBtn.active = !0;
e.topUpBtn.getChildByName("bg").active = !0;
} else e.topUpBtn.active = !1;
}, cc.assetManager.getBundle("item"));
}
}
if (9 == this.selectTableIndex) {
this.lvLabel.active = !1;
this.lvNameLabel.active = !1;
this.titleLabel.active = !1;
this.uniqueSkillLabel.active = !0;
this.uniqueSkillLabel.getComponent(cc.Label).string = a.getText(i.Name);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/SkinModel");
}).then(function(t) {
e.btnSkinChange.active = t.SkinModel.isSkillHaveSkin(parseInt(e.data.id));
});
}
this.mark.active = !m.InventoryModel.getSkillSettingCheck(this.data.id) && m.InventoryModel.isSkillShowTip(this.data.id);
};
o.prototype.onClickSkinChange = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/SkinModel");
}).then(function(t) {
t.SkinModel.showView(parseInt(e.data.id));
});
};
o.prototype.onUpSkill = function() {
this.upBtn.active = !1;
f.SkillUpgradeModel.onSelectSkill(this.checkData(this.data.id));
};
o.prototype.selectEvent = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
this.selectKnackBtn();
};
o.prototype.selectToggleEvent = function() {
l.MessageCenter.dispatch(u.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !0,
target: this
});
};
o.prototype.selectItemEvent = function() {
l.MessageCenter.dispatch(u.EvName.SELECT_SKILL, {
tag: this.tag,
index: this.index,
id: this.data.id,
isToggle: !1,
target: this
});
};
o.prototype.onClickKnackBtn = function() {
this.knackBtn.getChildByName("tip").active = !1;
l.MessageCenter.dispatch(u.EvName.SHOW_SKILL_KNACK, {
tag: this.tag
});
};
o.prototype.hideTip = function() {
this.mark && (this.mark.active = !1);
};
o.prototype.setCheckOn = function(t) {
this.btn.getChildByName("checkmark").active = t;
this.btn.getChildByName("Background").active = !t;
};
o.prototype.setToggleInteractable = function(t) {
this.btn.getComponent(cc.Button).interactable = !t;
};
o.prototype.selectKnackBtn = function() {
var t = this.tag >= 0 && d.SkillTable.isOpenKnack(this.data.id, 1) && this.selectTag;
this.knackBtn.active = t;
this.knackBtn.getChildByName("tip").active = t && m.InventoryModel.isSkillShowTip(this.data.id);
if (0 == this.data.topup && this.topUpBtn && 8 != this.selectTableIndex && 9 != this.selectTableIndex) {
this.topUpBtn.active = this.selectTag;
this.topUpBtn.getChildByName("bg").active = this.selectTag;
}
};
o.prototype.selectUpBtn = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
var e = r.getItem(this.data.id, "skill");
1 == e.Type || 3 == e.Type1 ? this.upBtn.active = !1 : this.upBtn.active = t;
1 != e.Type1 && 3 != e.Type || (this.upBtn.active = !1);
h.CrossServiceModel.isEnterCrossServer(!1) && (this.upBtn.active = !1);
p.CopyTeamModel.judgeReadyState(!1) && (this.upBtn.active = !1);
d.SkillTable.getSkillLevel(this.data.id) >= c.maxSkillLevel && (this.upBtn.active = !1);
};
o.prototype.checkData = function(t) {
var e = r.getItem(t, "skill"), o = {};
o.id = t;
o.lv = d.SkillTable.getSkillLevel(t);
var i = r.getItem(o.lv, "level"), s = d.SkillTable.getQualitySkillCoefficient(e, t);
o.pgr = Math.floor(d.SkillTable.dic[t].pgr / (i.SkillPotential * s) * 100);
o.n2b = 1 == i.NeedBreak && d.SkillTable.dic[t].brlv < o.lv || o.lv >= 99 && o.lv > d.SkillTable.dic[t].brlv + 10;
o.full = o.lv >= f.SkillUpgradeModel.getSkillTopLevel(o.id);
return o;
};
o.prototype.onClickTopUp = function(t) {
0 == t.node.tag1 ? m.InventoryModel.reqSetPlayerSkillSort(this.data.id, 1) : m.InventoryModel.reqSetPlayerSkillSort(this.data.id, 0);
};
return n([ v ], o);
}(g.UIComponent);
o.SSVSkillItem = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/GlobalData": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/SkinModel": void 0
} ],