DailyTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b7e2eLDjldABqoRICHKWBRd", "DailyTaskUI");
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
o.DailyTaskUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/models/ActiveModel"), h = t("../../../net3/HttpConst3"), u = t("../../../../scripts/mgrs/StoryDialogMgr"), d = t("../../../../scripts/models/StoreModel"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../../scripts/mgrs/BundleMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), y = t("../../../../scripts/models/RoleOtherInfo"), v = t("../../../../scripts/utils/EvName"), _ = cc._decorator, M = _.ccclass, C = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/DailyTaskUI";
e.content = null;
e.itemTemplate = null;
e.nodeList = [];
e.taskIds = [];
e._submitTaskId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("Bg/sv/view/content");
this.itemTemplate = this.getPathByNode("Bg/sv/view/content/item");
this.itemTemplate.removeFromParent(!1);
var e = p.getTable("digcell_task");
this.taskIds = Object.keys(e).map(function(t) {
return parseInt(t);
});
this.taskIds.sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
for (var o = 0; o < this.taskIds.length; o++) {
var i = e[this.taskIds[o]], s = cc.instantiate(this.itemTemplate);
this.content.addChild(s);
this.nodeList.push(s);
s.getChildByName("label").getComponent(cc.Label).string = c.getText(i.des);
var n = s.getChildByName("ItemSprite");
if (i.reward && "0" != i.reward) {
n.active = !0;
var r = i.reward.split(",");
this.setItemSprite(n.getChildByName("Icon"), r[0]);
n.getComponentInChildren(cc.Label).string = r[1];
this.addButtonListen(n, this, this.onItemClick, r[0]);
} else n.active = !1;
this.addButtonListen(s.getChildByName("button"), this, this.onClick, i.id);
this.updateItem(s, this.taskIds[o], 0, 0);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.HttpConst3.GET_DAILY_TASKS_RECEIVE, this.onDailyTaskReceive, this);
r.MessageCenter.on(h.HttpConst3.DIGCELL_TASK_SUBMIT_ITEM, this.onReceiveSubmitReward, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.HttpConst3.GET_DAILY_TASKS_RECEIVE, this.onDailyTaskReceive, this);
r.MessageCenter.off(h.HttpConst3.DIGCELL_TASK_SUBMIT_ITEM, this.onReceiveSubmitReward, this);
};
e.prototype.start = function() {
for (var t in this.data) {
var e = this.taskIds.indexOf(parseInt(t)), o = this.data[t], i = this.nodeList[e];
this.updateItem(i, t, o[0], o[1]);
}
y.RoleOtherInfo.setActivityData(79, 0);
r.MessageCenter.dispatch(v.EvName.REFRESH_ACTIVE_TIP);
};
e.prototype.onClick = function(t) {
var e = this, o = t.node.tag1, i = p.getItem(o, "digcell_task");
if (2 == i.type) {
d.StoreModel.reqStoreList({
type: 9,
back: 1
});
g.PopUpMgr.removePopUp(this.node);
} else if (4 == i.type) {
var s = i.param.split("|"), n = parseInt(s[0]), r = s[1].split(",");
this._submitTaskId = o;
m.default.prefabs.load("activeUI/warmUp/WarmUpSubmitUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.removeComponent("WarmUpSubmitUI");
var s = i.addComponent("SubmitItemUI");
g.PopUpMgr.addPopUp(i);
s.setSubmitData(n, r, e.submitItems.bind(e));
});
} else l.ActiveModel.reqGetDailyTaskReceive(o);
};
e.prototype.onItemClick = function(t) {
var e = t.node.tag1, o = p.getItem(e, "item");
o && m.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame);
g.PopUpMgr.addPopUp(s, f.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onDailyTaskReceive = function(t, e) {
if (1 == e.eRet) {
u.default.addShowRewardUI1(e.rewardArray, 0, {});
for (var o in e.digData.ts) {
var i = e.digData.ts[o], s = this.taskIds.indexOf(parseInt(o)), n = this.nodeList[s];
this.updateItem(n, o, i[0], i[1]);
}
y.RoleOtherInfo.setActivityData(79, 0);
r.MessageCenter.dispatch(v.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.onReceiveSubmitReward = function(t, e) {
if (1 == e.eRet) {
for (var o in e.digData.ts) {
var i = e.digData.ts[o], s = this.taskIds.indexOf(parseInt(o)), n = this.nodeList[s];
this.updateItem(n, o, i[0], i[1]);
}
y.RoleOtherInfo.setActivityData(79, 0);
e.hasOwnProperty("rewardArray") && u.default.addShowRewardUI1(e.rewardArray);
}
};
e.prototype.updateItem = function(t, e, o, i) {
var s = p.getItem(e, "digcell_task"), n = t.getChildByName("label1"), r = "";
s.num > 0 ? s.num - i > 0 && (r = c.getText(6016382).replace(/\[1\]/, s.num - i)) : 0 == s.num && (r = c.getText(6016383));
n.getComponent(cc.Label).string = r;
var a = t.getChildByName("button");
if (s.reward && "0" != s.reward) if (0 == s.num || s.num - i > 0) {
var l = 593;
switch (s.type) {
case 2:
l = o > 0 ? 593 : 4424;
break;

case 4:
l = 1416;
}
a.getComponentInChildren(cc.Label).string = c.getText(l);
a.active = !0;
} else {
a.getComponentInChildren(cc.Label).string = c.getText(791);
a.getComponent(cc.Button).interactable = !1;
a.active = !0;
} else {
a.active = !1;
n.active = !1;
}
};
e.prototype.submitItems = function(t, e) {
this._submitTaskId <= 0 || cc.js.isEmptyObject(t) && cc.js.isEmptyObject(e) || l.ActiveModel.reqDiggingSubmitItem(this._submitTaskId, t);
};
return n([ M ], e);
}(a.UIComponent));
o.DailyTaskUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],