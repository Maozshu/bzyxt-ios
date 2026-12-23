RogueSelectInitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "49378VU/rRMj4exDM9M9ehL", "RogueSelectInitUI");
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
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../model3/vos/RogueRoleInfo"), g = t("../../../../scripts/mgrs/TimeMgr"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueSelectInitUI";
e.content_0 = null;
e.idx = 0;
e._list = [];
e.suitItem = null;
e.newIdItem = null;
e.suitPage = null;
e.idPage = null;
e.content_1 = null;
e.selectIdx = -1;
e.bottomBox = null;
e.idName = null;
e.idDes = null;
e.idIcon = null;
e.chBtn = null;
e.box = null;
e._scList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("UINode/back"), o = this.getPathByNode("IdentityPage/bottom/btn");
this.addButtonListen(e, this, this.onClickBack);
this.addButtonListen(o, this, this.onClickOkBtn);
this.content_0 = this.getPathByNode("SuitPage/scrollview/view/content");
this.box = this.getPathByNode("box");
this.suitItem = this.getPathByNode("box/SuitItem");
this.newIdItem = this.getPathByNode("box/NewIdItem");
this.suitPage = this.getPathByNode("SuitPage");
this.idPage = this.getPathByNode("IdentityPage");
this.content_1 = this.getPathByNode("IdentityPage/scrollview/view/content");
this.bottomBox = this.getPathByNode("IdentityPage/bottom");
this.idName = this.getPathByNode("IdentityPage/bottom/name");
this.idDes = this.getPathByNode("IdentityPage/bottom/des");
this.idIcon = this.getPathByNode("IdentityPage/bottom/icon");
this.chBtn = this.getPathByNode("SuitPage/btnChange");
this.addButtonListen(this.chBtn, this, this.onClickChange);
this.bottomBox.active = !1;
this.box.active = !1;
};
e.prototype.start = function() {
this._list = p.RogueModel.initData;
this.change2Page(p.RogueModel.initState - 1);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.SELECT_NEXT_INIT, this.onNextChoice, this);
l.MessageCenter.on(h.EvName.ROGUE_REFRESH_START, this.onRefreshSkills, this);
l.MessageCenter.on(h.EvName.ROGUE_SYNC_END, this.onSyncOver, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.SELECT_NEXT_INIT, this.onNextChoice, this);
l.MessageCenter.off(h.EvName.ROGUE_REFRESH_START, this.onRefreshSkills, this);
l.MessageCenter.off(h.EvName.ROGUE_SYNC_END, this.onSyncOver, this);
};
e.prototype.onNextChoice = function() {
this.selectIdx = -1;
this._list = p.RogueModel.initData;
this.changeAfter();
};
e.prototype.onRefreshSkills = function() {
this._list = p.RogueModel.initData;
this.change2Page(this.idx);
};
e.prototype.onSyncOver = function() {
r.PopUpMgr.removePopUp(this.node);
p.RogueModel.checkInitRewards();
};
e.prototype.changeAfter = function() {
this.change2Page(++this.idx);
};
e.prototype.change2Page = function(t) {
if (t < 0) r.PopUpMgr.removePopUp(this.node); else if (t <= 1) {
this.idx = t;
this.loadPage(t);
} else this.selectEnd();
};
e.prototype.loadPage = function(t) {
var e, o, i = "RogueInitItem", s = this._list.concat();
switch (t) {
case 0:
o = this.content_0;
e = this.suitItem;
i = "RogueInitItem";
this.checkSecretSkill(s);
var n = d.RogueRoleInfo.gettalentGainData("startBookNum") > 0;
this.chBtn.active = n;
if (n) {
this.chBtn.getComponent(cc.Button).interactable = p.RogueModel.startBookNum > 0;
this.chBtn.getChildByName("num").getComponent(cc.Label).string = c.getText(1411).replace(/\[1\]/, "" + p.RogueModel.startBookNum);
}
break;

case 1:
o = this.content_1;
e = this.newIdItem;
i = "RogueInitIdentity";
s = this.getIDList();
break;

default:
cc.log("Error, no such page!");
return;
}
this.idPage.active = 1 == t;
this.suitPage.active = 0 == t;
o.destroyAllChildren();
this._scList.length = 0;
for (var r = 0; r < s.length; r++) {
var a = cc.instantiate(e), l = a.addComponent(i);
o.addChild(a);
l.setData(s[r], this.onSelectItem.bind(this), r);
this._scList.push(l);
}
o.getComponent(cc.Layout).updateLayout();
};
e.prototype.checkSecretSkill = function(t) {
d.RogueRoleInfo.gettalentGainData("secretNum") <= 0 && t.push(0);
};
e.prototype.getIDList = function() {
for (var t = u.getTable("rogue_career"), e = [], o = 0, i = 0; i < this._list.length; i++) {
var s = this._list[i];
if (t[s]) {
e.push({
id: s,
s: 0
});
for (var n = t[s].season, r = 0; r < n.length; r++) n[r] > o && (o = n[r]);
}
}
o > p.RogueModel.season && (o = p.RogueModel.season);
for (var a in t) t[a].season.includes(o) && (this._list.includes(parseInt(a)) || e.push({
id: a,
s: t[a].warm > 0 && g.TimeMgr.getSTimestamp() < t[a].warm ? 2 : 1
}));
return e;
};
e.prototype.onSelectItem = function(t, e) {
if (1 == e) {
if (t == this.selectIdx) return;
this.selectIdx >= 0 && this._scList[this.selectIdx].unSelect();
this.selectIdx = t;
if (1 == this.idx) {
var o = this._list[t], i = u.getItem(o, "rogue_career");
this.bottomBox.active = !0;
this.idName.getComponent(cc.Label).string = c.getText(i.name);
this.idDes.getComponent(cc.RichText).string = "<color=#000000>" + c.getText(i.advantage) + "\n\n" + c.getText(i.inferiority) + "</color>";
this.setSpriteFrame(this.idIcon, "ui/rogue/" + i.pic);
}
} else {
if (t >= this._list.length) return;
o = 1 == this.idx ? this._list[t] : t;
p.RogueModel.reqChooseOption(this.idx + 1, o);
}
};
e.prototype.onClickChange = function() {
p.RogueModel.startBookNum > 0 && p.RogueModel.reqRefreshInitOptions();
};
e.prototype.onClickOkBtn = function() {
p.RogueModel.reqChooseOption(this.idx + 1, this._list[this.selectIdx]);
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.selectEnd = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ f ], e);
}(a.UIComponent));
o.default = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],