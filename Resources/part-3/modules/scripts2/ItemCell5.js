ItemCell5: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de03dJJBHpMib8ldBABESjb", "ItemCell5");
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
o.ItemCell5 = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/RumorModel"), p = t("../../../scripts/models/SkillUpgradeModel"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.indexSp = null;
e.indexLabel = null;
e.btn = null;
e.titleLabel = null;
e.numLabel = null;
e.timeLabel = null;
e.selectTag = !1;
e.numValue = 0;
e.tag = 0;
e.upSpr = null;
e.tLabelPx = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.indexSp = this.getPathByNode("IndexSprite");
this.indexSp.active = !1;
this.indexLabel = this.getPathByNode("IndexSprite/IndexLabel");
this.btn = this.getPathByNode("Button");
this.btn.active = !1;
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.timeLabel = this.getPathByNode("TimeLabel");
this.upSpr = this.getPathByNode("upSprite");
this.tLabelPx = this.titleLabel.x;
};
e.prototype.start = function() {
this.updateData();
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag = e;
};
e.prototype.updateData = function() {
this.indexSp.active = !1;
var t, e = r.getItem(this.data.id, "skill");
this.titleLabel.getComponent(cc.Label).string = a.getText(e.Name);
t = this.data.n2b ? a.getText(251) : this.data.full ? a.getText(424) : this.data.pgr + "%";
this.numLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv + "[" + t + "]";
if (p.SkillUpgradeModel.skillQueue.indexOf(this.data.id) >= 0) {
this.btn.getComponentInChildren(cc.Label).string = a.getText(3949);
var o = parseInt(p.SkillUpgradeModel.skillQueue.indexOf(this.data.id));
this.indexSp.active = !0;
this.indexLabel.getComponent(cc.Label).string = (o + 1).toString();
var i = p.SkillUpgradeModel.estimateTime(p.SkillUpgradeModel.skillQueue);
this.timeLabel.getComponent(cc.Label).string = l.RumorModel.showSecondTime(i[o]);
if (o > 0) {
this.addButtonListen(this.btn, this, this.selectUseEvent);
this.addButtonListen(this.node, this, this.selectedItemEvent);
}
} else {
this.timeLabel.getComponent(cc.Label).string = p.SkillUpgradeModel.getOtherEestimateTime(this.data.id);
this.btn.getComponentInChildren(cc.Label).string = a.getText(3950);
this.addButtonListen(this.btn, this, this.selectUseEvent);
this.addButtonListen(this.node, this, this.selectedItemEvent);
}
if (this.data.hasOwnProperty("topup") && 1 == this.data.topup) {
this.upSpr.active = !0;
this.titleLabel.getComponent(cc.Label)._forceUpdateRenderData();
var s;
s = this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 7 + (this.tLabelPx - this.titleLabel.x);
this.upSpr.x = s;
} else this.upSpr.active = !1;
};
e.prototype.selectEvent = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
this.btn.active = this.selectTag;
};
e.prototype.selectUseEvent = function() {
p.SkillUpgradeModel.skillQueue.indexOf(this.data.id) >= 0 ? p.SkillUpgradeModel.reqRemoveList(this.data.id) : p.SkillUpgradeModel.reqJoinQueue(this.data.id);
};
e.prototype.selectedItemEvent = function() {
c.MessageCenter.dispatch(h.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, {
tag: this.tag,
target: this
});
};
return n([ u ], e);
}(d.UIComponent);
o.ItemCell5 = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],