PartnerItemCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "371b5cwUO1H3IGNEte1KIXp", "PartnerItemCell");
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
o.PartnerItemCell = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/PartnerNewModel"), l = t("../../../scripts/models/PartnerModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.btn = null;
e.btnLablel = null;
e.curStateLabel = null;
e._skillCfg = null;
e._skillId = 0;
e._friendId = 0;
e._clickEvent = null;
e._firendSkillId = 0;
e.friendSkillData = {};
e.selectSpr = null;
e.selectValue = !1;
e.lockNode = null;
e.tipLabel = null;
e.lockState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("NameLabel");
this.curStateLabel = this.getPathByNode("CurLabel");
this.btn = this.getPathByNode("ChooseButton");
this.btnLablel = this.getPathByNode("ChooseButton/Background/Label");
this.addButtonListen(this.btn, this, this.changeEvent);
this.selectSpr = this.getPathByNode("bgSprite");
this.lockNode = this.getPathByNode("lockSpr");
this.tipLabel = this.getPathByNode("lockSpr/Label");
};
e.prototype.setData = function(t) {
var e, o;
this._firendSkillId = t.skillId;
var i = a.getItem(this._firendSkillId, "Friend_skill");
this._skillId = i.skill;
this._friendId = null !== (e = t.friendId) && void 0 !== e ? e : 0;
this._skillCfg = a.getItem(this._skillId, "skill");
this._clickEvent = null !== (o = t.clickEvent) && void 0 !== o ? o : null;
this.friendSkillData = i;
this.selectValue = t.isSelect;
this.lockState = t.state;
};
e.prototype.updateData = function() {
if (this._skillCfg) {
this.nameLabel.getComponent(cc.Label).string = c.getText(this._skillCfg.Name);
var t = l.PartnerModel.partnetDatas[this._friendId].ws[0] == this._firendSkillId;
this.curStateLabel.active = t;
this.nameLabel.color = cc.color().fromHEX(p.PartnerNewModel.getSkillQuality(this.friendSkillData.quality));
this.showBgState(this.selectValue);
this.lockNode.active = this.lockState;
this.lockState && this.friendSkillData.hasOwnProperty("quality_des") && this.friendSkillData.quality_des > 0 ? this.tipLabel.getComponent(cc.Label).string = c.getText(this.friendSkillData.quality_des) : this.tipLabel.getComponent(cc.Label).string = "";
}
};
e.prototype.changeEvent = function() {
if (l.PartnerModel.partnetDatas[this._friendId].ws[0] != this._firendSkillId) {
this._clickEvent(this._firendSkillId);
p.PartnerNewModel.reqUpFriendPartnerSkill(this._friendId, 1, this._firendSkillId);
}
};
e.prototype.start = function() {
this.updateData();
this.node.addComponent(cc.Button);
this.addButtonListen(this.node, this, this.onSelectCallBack);
};
e.prototype.onSelectCallBack = function() {
this._clickEvent(this._firendSkillId);
};
e.prototype.showBgState = function(t) {
this.selectSpr.active = t;
l.PartnerModel.partnetDatas[this._friendId].ws[0] == this._firendSkillId ? this.btn.active = !1 : this.lockState ? this.btn.active = !1 : this.btn.active = t;
};
return n([ h ], e);
}(r.UIComponent);
o.PartnerItemCell = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../model3/PartnerNewModel": "PartnerNewModel"
} ],