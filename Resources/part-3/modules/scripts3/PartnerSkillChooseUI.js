PartnerSkillChooseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "52705ba7yVEi4svfyYE6LZN", "PartnerSkillChooseUI");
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
o.PartnerSkillChooseUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../utils3/EvName3"), h = t("../../../scripts/models/PartnerModel"), u = t("../../../scripts/models/MarryModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "partnerUI/PartnerSkillChooseUI";
e.desLabel = null;
e.skillTrigger = null;
e.content = null;
e.dataList = {};
e._itemDataList = [];
e._curSkillId = 0;
e._friendId = 0;
e.skillItem = null;
e.skillList = {};
e.otherSkillList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("scrollview/view/content");
this.skillTrigger = this.getPathByNode("skillInfo/triggerChance/Label");
this.desLabel = this.getPathByNode("skillInfo/TopBg/ScrollView/view/content/item");
this.skillItem = this.getPathByNode("PartnerItemCell");
this.skillItem.active = !1;
};
e.prototype.start = function() {
var t = a.getItem(this._friendId, "Friend"), e = 1 == t.type ? t.type1 : 0, o = u.MarryModel.wifeUpdateData.lv, i = [], s = [];
for (var n in this.dataList) {
var r = this.dataList[n], c = r.scene, p = !1;
if (r.friendtype1.length > 0) {
if (0 == r.friendtype1[0]) {
s.push(parseInt(n));
continue;
}
r.friendtype1.indexOf(e) > -1 && (p = !0);
} else p = !0;
if (p && t.skill_type.indexOf(r.type) > -1 && c && (c.indexOf(1) > -1 || c.indexOf(2) > -1 || c.indexOf(3) > -1)) if (r.hasOwnProperty("unlock")) if (r.hasOwnProperty("unlock") && "0" == r.unlock) i.push(parseInt(n)); else if (r.hasOwnProperty("unlock") && "0" != r.unlock) {
var l = r.unlock.split(",");
o >= parseInt(l[1]) ? i.push(parseInt(n)) : s.push(parseInt(n));
} else s.push(parseInt(n)); else i.push(parseInt(n)); else s.push(parseInt(n));
}
if (t.specialskill.length > 0) for (var h = 0; h < t.specialskill.length; h++) {
var d = t.specialskill[h], g = !1;
i.indexOf(d) > -1 && (g = !0);
g || i.push(d);
}
this.otherSkillList = s;
this._itemDataList = i.concat(s);
this.sortList();
this.load_recode();
this.updateDes();
};
e.prototype.setData = function(t) {
var e, o;
this.dataList = a.getTable("Friend_skill");
this._curSkillId = null !== (e = t.curSkillId) && void 0 !== e ? e : 0;
this._friendId = null !== (o = t.friendId) && void 0 !== o ? o : 0;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName3.UPDATE_PARTNER_SKILL, this.refreshAll, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName3.UPDATE_PARTNER_SKILL, this.refreshAll, this);
};
e.prototype.updateDes = function() {
if (this._curSkillId > 0) {
var t = a.getItem(this._curSkillId, "Friend_skill");
if (t) {
var e = a.getItem(this._friendId, "Friend"), o = t.probability + e.ratio * u.MarryModel.happinessNum;
o >= 100 && (o = 100);
this.skillTrigger.getComponent(cc.Label).string = c.getText(6016358) + o + "%";
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + c.getText(t.description) + "</color>";
}
}
};
e.prototype.selectEvent = function(t) {
if (this._curSkillId != t) {
if (this.skillList.hasOwnProperty(this._curSkillId)) {
var e = this.skillList[this._curSkillId].getComponent("PartnerItemCell");
e && e.showBgState(!1);
}
this._curSkillId = t;
this.updateDes();
var o = this.skillList[this._curSkillId].getComponent("PartnerItemCell");
o && o.showBgState(!0);
}
};
e.prototype.refreshAll = function() {
this._curSkillId = h.PartnerModel.partnetDatas[this._friendId].ws[0];
this.sortList();
this.updateDes();
this.load_recode();
};
e.prototype.sortList = function() {
var t = this;
0 != this._curSkillId && (this._itemDataList.length < 1 || this._itemDataList.sort(function(e, o) {
return e == t._curSkillId ? -1 : o == t._curSkillId ? 1 : e - o;
}));
};
e.prototype.load_recode = function() {
var t = this.content.getComponent("UISuperLayout");
this.skillList = {};
t.total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("PartnerItemCell"), i = {
skillId: this._itemDataList[e],
isSelect: this._curSkillId == this._itemDataList[e],
friendId: this._friendId,
clickEvent: this.selectEvent.bind(this),
state: this.otherSkillList.indexOf(this._itemDataList[e]) > -1
};
if (o) {
o.setData(i);
o.start();
} else {
(o = t.addComponent("PartnerItemCell")).setData(i);
o.updateData();
}
this.skillList[this._itemDataList[e]] = o;
}
};
return n([ d ], e);
}(r.UIComponent);
o.PartnerSkillChooseUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../utils3/EvName3": "EvName3"
} ],