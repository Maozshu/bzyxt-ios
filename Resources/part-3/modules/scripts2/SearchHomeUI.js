SearchHomeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1d16cDQzS9AoqRfe+n8QZMq", "SearchHomeUI");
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
o.SearchHomeUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/HomePlantModel"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/SearchHomeUI";
e.backBtn = null;
e.toggle1 = null;
e.toggle2 = null;
e.labelDes = null;
e.search = null;
e.editbox = null;
e.searchBtn = null;
e.content = null;
e.SearchHomeRender = null;
e.curIndex = 0;
e._itemDataList = [];
e.typeNum = 0;
e.toggArry = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("UINode/button1");
this.addButtonListen(this.backBtn, this, this.onClick);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("choosebut/toggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onToggle, e, 0);
this.toggArry.push(o);
}
this.labelDes = this.getPathByNode("label7");
this.labelDes.active = !1;
this.search = this.getPathByNode("searchf");
this.editbox = this.getPathByNode("searchf/EditBox");
this.searchBtn = this.getPathByNode("searchf/button3");
this.addButtonListen(this.searchBtn, this, this.onSearch);
this.content = this.getPathByNode("steal/scrollview/view/content");
this.SearchHomeRender = this.getPathByNode("SearchHomeRender");
this.SearchHomeRender.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.RECOMMEND_LIST_EVENT, this.onShowListData, this);
a.MessageCenter.on(p.EvName.GET_FRIEND_LIST_EVENT, this.onGetListData, this);
a.MessageCenter.on(p.EvName.REMOVE_SEARCH_HOME_UI, this.onCloseSelf, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.RECOMMEND_LIST_EVENT, this.onShowListData, this);
a.MessageCenter.off(p.EvName.GET_FRIEND_LIST_EVENT, this.onGetListData, this);
a.MessageCenter.off(p.EvName.REMOVE_SEARCH_HOME_UI, this.onCloseSelf, this);
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
this.toggArry[this.curIndex].getChildByName("checkmark").active = !1;
this.curIndex = t;
this.setShowUI(this.curIndex);
this.toggArry[t].getChildByName("checkmark").active = !0;
};
e.prototype.onClick = function() {
l.HomePlantModel.buildHomeTip();
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
this.toggArry[this.curIndex].getChildByName("checkmark").active = !1;
this.toggArry[e].getChildByName("checkmark").active = !0;
if (this.curIndex != e) {
this.curIndex = e;
this.setShowUI(e);
}
};
e.prototype.setShowUI = function(t) {
if (0 == t) {
this.labelDes.active = !1;
this.search.active = !0;
l.HomePlantModel.reqRecommenList();
} else if (1 == t) {
this.labelDes.active = !0;
this.search.active = !1;
l.HomePlantModel.reqHomeFriendList();
}
};
e.prototype.onGetListData = function() {
0 == this.curIndex ? l.HomePlantModel.reqRecommenList() : 1 == this.curIndex && l.HomePlantModel.reqHomeFriendList();
};
e.prototype.onShowListData = function(t, e) {
this.addItem(e);
};
e.prototype.onSearch = function() {
var t = this.editbox.getComponent(cc.EditBox).string;
"" == t ? h.default.show(r.getText(426)) : l.HomePlantModel.reqFindPlayerHome(t);
};
e.prototype.onCloseSelf = function() {
c.PopUpMgr.removePopUp(this.node);
l.HomePlantModel.searchHomeUI = null;
};
e.prototype.addItem = function(t) {
this._itemDataList = t;
this.load_recode();
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("SearchHomeRender");
if (o) {
o.setData(this._itemDataList[e]);
o.start();
} else (o = t.addComponent("SearchHomeRender")).setData(this._itemDataList[e]);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.SearchHomeRender.destroy();
};
return n([ u ], e);
}(d.UIComponent);
o.SearchHomeUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],