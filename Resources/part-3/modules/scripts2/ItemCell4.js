ItemCell4: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "76e7emiu9FCt7i6Va/gdjJi", "ItemCell4");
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
o.ItemCell4 = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/models/HangUpModel"), d = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/mgrs/LayerMgr"), v = t("../../../scripts/models/SkillUpgradeModel"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.numLabel = null;
e.lvNameLabel = null;
e.tag = 0;
e.isPractType = 0;
e.toggle = null;
e.checkMark = null;
e.touchable = !0;
e.toggleEvent = null;
e.checked = !1;
e.upSpr = null;
e.tLabelPx = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.lvNameLabel = this.getPathByNode("LvNameLabel");
this.toggle = this.getPathByNode("Toggle");
if (this.toggle) {
this.toggle.active = !1;
this.checkMark = this.toggle.getChildByName("checkmark");
this.checkMark.active = !1;
this.addButtonListen(this.toggle, this, this.onToggled);
}
this.addButtonListen(this.node, this, this.onSelectSkill);
this.upSpr = this.getPathByNode("upSprite");
this.tLabelPx = this.titleLabel.x;
};
e.prototype.start = function() {
this.updateData();
};
e.prototype.setData = function(t, e, o, i) {
void 0 === i && (i = null);
this.data = t;
this.tag = e;
this.isPractType = o;
this.touchable = !0;
this.toggleEvent = i;
};
e.prototype.updateData = function() {
if (3 == this.isPractType) this.data.name && (this.titleLabel.getComponent(cc.Label).string = this.data.name); else {
var t = r.getItem(this.data.id, "skill");
this.titleLabel.getComponent(cc.Label).string = a.getText(t.Name);
}
var e = r.getItem(this.data.lv, "level");
if (0 == this.isPractType) {
var o = "";
o = this.data.n2b ? a.getText(251) : this.data.full ? a.getText(424) : this.data.pgr + "%";
this.numLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv + "[" + o + "]";
this.lvNameLabel.getComponent(cc.Label).string = a.getText(e.SkillEvaluate);
} else if (1 == this.isPractType) if (3 != (t = r.getItem(this.data.id, "skill")).Type1) {
this.numLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv;
this.lvNameLabel.getComponent(cc.Label).string = a.getText(e.SkillEvaluate);
} else {
this.numLabel.getComponent(cc.Label).string = "";
this.lvNameLabel.getComponent(cc.Label).string = "";
} else if (2 == this.isPractType) {
o = "";
o = this.data.n2b ? a.getText(251) : this.data.full ? a.getText(424) : this.data.pgr + "%";
this.numLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv + "[" + o + "]";
this.lvNameLabel.getComponent(cc.Label).string = a.getText(e.SkillEvaluate);
} else if (3 == this.isPractType) {
this.numLabel.getComponent(cc.Label).string = a.getText(e.SkillEvaluate);
this.lvNameLabel.getComponent(cc.Label).string = Math.floor(this.data.bonus) + "%" + a.getText(513);
} else if (4 == this.isPractType) {
this.numLabel.getComponent(cc.Label).string = a.getText(471) + this.data.lv;
this.lvNameLabel.getComponent(cc.Label).string = a.getText(e.SkillEvaluate);
}
if (this.data.hasOwnProperty("topup") && 1 == this.data.topup) {
this.upSpr.active = !0;
this.titleLabel.getComponent(cc.Label)._forceUpdateRenderData();
var i;
i = this.toggle ? this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 5 + (this.tLabelPx - this.titleLabel.x) : this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 40 + (this.tLabelPx - this.titleLabel.x);
cc.log("new x = " + i);
this.upSpr.x = i;
} else this.upSpr.active = !1;
};
e.prototype.onSelectSkill = function() {
if (this.touchable) if (0 == this.isPractType) v.SkillUpgradeModel.onSelectSkill(this.data); else if (1 == this.isPractType) h.HangUpModel.requestBreak(this.data.id, this.data.lv); else if (2 == this.isPractType) if (this.data.n2b) {
var t = r.getItem(this.data.id, "skill");
g.default.show(a.getText(423).replace(/\[68\]/, a.getText(t.Name)));
} else if (this.data.full) {
var e = d.SkillTable.getBaseSkillID(this.data.id), o = r.getItem(e, "skill");
g.default.show(a.getText(265).replace(/\[\]/, a.getText(o.Name)));
} else {
var i = this.data.id, s = this.data.itemId;
p.default.prefabs.load("itemsUI/ItemForSkill", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
l.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 2);
o.addComponent("UpMedicinalUI").setData({
skId: i,
itemId: s
});
c.MessageCenter.dispatch(u.EvName.CLOSE_SKILL_CHOOSE_UI);
});
} else if (3 == this.isPractType) {
h.HangUpModel.requestDouble(this.data.id);
c.MessageCenter.dispatch(u.EvName.CLOSE_SKILL_CHOOSE_UI);
} else if (4 == this.isPractType) {
h.HangUpModel.reqWifeBreak(this.data.id, this.data.lv);
c.MessageCenter.dispatch(u.EvName.CLOSE_SKILL_CHOOSE_UI);
}
};
e.prototype.changeToToggle = function(t) {
this.toggle.active = t;
this.touchable = !t;
};
e.prototype.onToggled = function() {
if (this.toggleEvent) {
var t = this.toggleEvent(this.tag);
this.checked = !t && !this.checked;
this.checkMark.active = this.checked;
}
};
return n([ y ], e);
}(f.UIComponent);
o.ItemCell4 = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/HangUpModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SkillUpgradeModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],