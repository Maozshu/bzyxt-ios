AchieveUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "378b7GIEcNO2L5gCbqSHQck", "AchieveUI");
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
o.AchieveUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/AchieveModel"), h = t("../../../scripts/utils/EvName"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "achieveUI/AchieveUI";
e.desLabel = null;
e.content = null;
e.selectImg = null;
e.btns = [];
e.titleItem = null;
e.leftNode = null;
e.scrollView = null;
e.scrollView2 = null;
e.content2 = null;
e.rightNode = null;
e.titleItemData = [];
e.playertitleData = [];
e.curLastIndex = 0;
e.curTableIndex = 0;
e.svList = [];
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.titleLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleItemData = [];
this.playertitleData = [];
this.curLastIndex = 0;
this.curTableIndex = 0;
this.currentScrollIndex = -1;
this._currentSelectItem = null;
this.titleLabel = this.getPathByNode("titleLabel");
this.desLabel = this.getPathByNode("Bg/TopBg/TitleScrollView/view/content/item");
this.content = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.leftNode = this.getPathByNode("Bg/LeftNode");
this.rightNode = this.getPathByNode("Bg/RightNode");
this.scrollView2 = this.getPathByNode("Bg/ScrollView2");
this.content2 = this.getPathByNode("Bg/ScrollView2/view/content");
this.selectImg = this.getPathByNode("Bg/LeftNode/title_bg");
for (var e = 0; e < 11; e++) {
var o = this.getPathByNode("Bg/LeftNode/Button" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
this.btns.push(o);
}
this.titleItem = this.getPathByNode("titleItem");
this.titleItem.removeFromParent(!1);
this.selectImg.setPosition(this.btns[this.data.tage].getPosition());
this.onChangerPage(null, {
tage: this.data.tage
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.titleItem.destroy();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.EvName.ACHIEVE_CHANGE_PAGE, this.onChangerPage, this);
r.MessageCenter.on(h.EvName.ACHIEVE_SELECT_ITEM, this.onSelectItemEvent, this);
r.MessageCenter.on(h.EvName.SELECT_ACHIEVE_EVENT, this.changeSelectOption, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.EvName.ACHIEVE_CHANGE_PAGE, this.onChangerPage, this);
r.MessageCenter.off(h.EvName.ACHIEVE_SELECT_ITEM, this.onSelectItemEvent, this);
r.MessageCenter.off(h.EvName.SELECT_ACHIEVE_EVENT, this.changeSelectOption, this);
};
e.prototype.start = function() {};
e.prototype.onChangerPage = function(t, e) {
this.desLabel.getComponent(cc.Label).string = "";
this.curTableIndex = 0;
if (0 == e.tage) {
this.titleLabel.getComponent(cc.Label).string = c.getText("1448");
this.leftNode.active = !0;
this.rightNode.active = !0;
this.scrollView2.active = !1;
this.playertitleData = this.getPayerTitleData(1);
this.content.removeAllChildren();
this.content2.removeAllChildren();
this.currentScrollIndex = 0;
this._currentSelectItem = null;
this.divisionTitle(this.playertitleData, this.curTableIndex + 1);
this.addItem(this.titleItemData, this.content);
if (this.titleItemData.length > 0) {
this.desLabel.getComponent(cc.Label).string = c.getText(this.titleItemData[0].description);
this._currentSelectItem = this.svList[0].getComponent("AchieveRender");
}
} else if (1 == e.tage) {
this.titleLabel.getComponent(cc.Label).string = c.getText("1450");
this.leftNode.active = !1;
this.rightNode.active = !1;
this.scrollView2.active = !0;
this.content.removeAllChildren();
this.content2.removeAllChildren();
this.titleItemData = [];
this.currentScrollIndex = 0;
this._currentSelectItem = null;
this.titleItemData = this.getPayerTitleData(3);
this.addItem(this.titleItemData, this.content2);
if (this.titleItemData.length > 0) {
this.desLabel.getComponent(cc.Label).string = c.getText(this.titleItemData[0].description);
this._currentSelectItem = this.svList[0].getComponent("AchieveRender");
}
}
};
e.prototype.onSelectItemEvent = function(t, e) {
if (this.currentScrollIndex != e.tage) {
if (null != this._currentSelectItem) {
this.titleItemData[this.currentScrollIndex].on = !1;
this._currentSelectItem.setData(this.titleItemData[this.currentScrollIndex], this.currentScrollIndex);
this._currentSelectItem.dataChanged();
}
this.titleItemData[e.tage].on = !0;
this._currentSelectItem = this.svList[e.tage].getComponent("AchieveRender");
this._currentSelectItem.setData(this.titleItemData[e.tage], e.tage);
this._currentSelectItem.dataChanged();
this.currentScrollIndex = e.tage;
}
this.desLabel.getComponent(cc.Label).string = c.getText(this.titleItemData[e.tage].description);
};
e.prototype.changeSelectOption = function(t, e) {
if (this.currentScrollIndex == e) {
this.titleItemData[e].on = !0;
this._currentSelectItem = this.svList[e].getComponent("AchieveRender");
if (null != this._currentSelectItem) {
this._currentSelectItem.setData(this.titleItemData[e], e);
this._currentSelectItem.dataChanged();
}
}
};
e.prototype.getPayerTitleData = function(t) {
var e = [], o = a.getTable("player_title"), i = p.AchieveModel.getAchieveData();
for (var s in o) if (Object.hasOwnProperty.call(o, s)) {
var n = o[s];
if (n.page == t) {
n.on = !1;
3 != t ? e.push(n) : 3 == t && i.hasOwnProperty(n.id) && e.push(n);
}
}
e.length > 0 && (e[0].on = !0);
return e;
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (this.curTableIndex != e) {
null != this._currentSelectItem && (this.titleItemData[this.currentScrollIndex].on = !1);
this.curTableIndex = +e;
this.currentScrollIndex = 0;
this._currentSelectItem = null;
this.content.removeAllChildren();
this.divisionTitle(this.playertitleData, this.curTableIndex + 1);
this.addItem(this.titleItemData, this.content);
this.selectImg.setPosition(this.btns[e].getPosition());
this.titleItemData.length > 0 && (this.desLabel.getComponent(cc.Label).string = c.getText(this.titleItemData[0].description));
this._currentSelectItem = this.svList[0].getComponent("AchieveRender");
}
};
e.prototype.divisionTitle = function(t, e) {
this.titleItemData = [];
for (var o = 0; o < t.length; o++) {
var i = t[o];
i.school == e && this.titleItemData.push(i);
}
this.titleItemData.length > 0 && (this.titleItemData[0].on = !0);
};
e.prototype.addItem = function(t, e) {
this.svList = [];
for (var o = 0; o < t.length; o++) {
var i = cc.instantiate(this.titleItem);
e.addChild(i);
i.active = !0;
i.addComponent("AchieveRender").setData(t[o], o);
this.svList.push(i);
this.curLastIndex++;
}
};
return n([ d ], e);
}(l.UIComponent);
o.AchieveUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/AchieveModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],