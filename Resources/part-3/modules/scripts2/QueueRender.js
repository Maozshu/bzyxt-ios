QueueRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "411aeYI/NBHVrSTCluTTAqq", "QueueRender");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/SkillTable"), p = t("../../../../scripts/models/SkillUpgradeModel"), h = t("../../../../scripts/models/MarryModel"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pelletBtn = null;
e.selectedBtn = null;
e.selectedTitle = null;
e.bgSprite = null;
e.skillName = null;
e.lvAndPrg = null;
e.timeTxt = null;
e.rankName = null;
e.bgRankImg = null;
e.callback = null;
e.index = -1;
e.breakNum = 0;
e.upSpr = null;
e.tLabelPx = 0;
e.titleLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.pelletBtn = this.getPathByNode("useItemButton");
this.addButtonListen(this.pelletBtn, this, this.addBreakRate);
this.selectedBtn = this.getPathByNode("Button");
this.addButtonListen(this.selectedBtn, this, this.onChangeSkillState);
this.selectedTitle = this.selectedBtn.getChildByName("Label").getComponent(cc.Label);
this.bgSprite = this.getPathByNode("choosenBg");
this.bgRankImg = this.getPathByNode("IndexSprite");
this.skillName = this.getPathByNode("TitleLabel").getComponent(cc.Label);
this.lvAndPrg = this.getPathByNode("NumLabel").getComponent(cc.Label);
this.timeTxt = this.getPathByNode("TimeLabel").getComponent(cc.Label);
this.rankName = this.bgRankImg.getComponentInChildren(cc.Label);
this.addButtonListen(this.node, this, this.onTouched);
this.titleLabel = this.getPathByNode("TitleLabel");
this.upSpr = this.getPathByNode("upSprite");
this.tLabelPx = this.titleLabel.x;
};
e.prototype.start = function() {
try {
this.updateItem(this.data);
} catch (t) {
this.node.active = !1;
d.default.show(t.stack);
}
};
e.prototype.onChangeSkillState = function() {
this.breakNum < 100 ? d.default.show(a.getText(7389)) : p.SkillUpgradeModel.breaking ? p.SkillUpgradeModel.breakQueue.indexOf(this.data.id) >= 0 ? p.SkillUpgradeModel.reqRemoveQueue(this.data.id) : p.SkillUpgradeModel.reqJoinBreakQueue(this.data.id) : p.SkillUpgradeModel.breakQueue.indexOf(this.data.id) >= 0 ? p.SkillUpgradeModel.locRemoveQueue(this.data.id) : p.SkillUpgradeModel.locJoinQueue(this.data.id);
};
e.prototype.addBreakRate = function() {
p.SkillUpgradeModel.showAddBreakRateUI(this.data.id, this.breakNum);
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.index = e;
this.callback = o;
};
e.prototype.updateItem = function() {
var t = c.getItem(this.data.id, "skill");
this.titleLabel.getComponent(cc.Label).string = a.getText(t.Name);
var e = c.getSkillLvData(this.data.lv);
this.lvAndPrg.string = a.getText(e.SkillEvaluate);
var o = 0;
if (p.SkillUpgradeModel.checkDoneList(this.data.id) >= 0) o = 100; else {
var i = 0;
if (2 == p.SkillUpgradeModel.breakType) {
var s = h.MarryModel.getWifeNpcId(), n = c.getItem(s, "propose"), r = h.MarryModel.wifeUpdateData.lv;
i = n["sexsuccess" + Math.floor(r / 100 + 1)];
}
var d = l.SkillTable.dic[this.data.id].brlv;
d = d < 99 ? 99 : d + 10;
var u = c.getSkillLvData(d), g = p.SkillUpgradeModel.costArr, f = g[this.data.id] ? 10 * g[this.data.id] : 0;
(o = u.Success + i + f) > 100 && (o = 100);
}
this.breakNum = o;
this.timeTxt.string = String(this.breakNum) + "%";
if (p.SkillUpgradeModel.breakQueue.indexOf(this.data.id) >= 0) {
this.bgRankImg.active = !0;
this.selectedTitle.string = a.getText(3949);
var m = p.SkillUpgradeModel.breakQueue.indexOf(this.data.id);
this.rankName.string = (m + 1).toString();
} else {
this.bgRankImg.active = !1;
this.selectedTitle.string = a.getText(3950);
}
this.onSelected(this.data.on);
if (this.data.hasOwnProperty("topup") && 1 == this.data.topup) {
this.upSpr.active = !0;
this.titleLabel.getComponent(cc.Label)._forceUpdateRenderData();
var v;
v = this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 10 + (this.tLabelPx - this.titleLabel.x);
cc.log("new x = " + v);
this.upSpr.x = v;
} else this.upSpr.active = !1;
};
e.prototype.onTouched = function() {
this.callback && this.callback(this.index);
};
e.prototype.onSelected = function(t) {
this.bgSprite.active = t;
this.pelletBtn.active = t && 100 != this.breakNum;
this.selectedBtn.active = t;
};
return n([ g ], e);
}(r.UIComponent));
o.default = f;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/MarryModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0
} ],