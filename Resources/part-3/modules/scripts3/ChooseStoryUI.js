ChooseStoryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b331edFHUdDpLfcOqJfAwb9", "ChooseStoryUI");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/models/RebirthModel"), g = t("../../../scripts/models/TaskSystemMgr"), m = t("../../../scripts/models/WeiXinQQModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/utils/EvName"), v = cc._decorator.ccclass, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "suicideUI/ChooseStoryUI";
e.type = 0;
e.bigTitle = null;
e.sTitle = null;
e.inPic = null;
e.outPic = null;
e.storyDes = null;
e.progDes = null;
e.checkBtn = null;
e.backBtn = null;
e.npcLayout = null;
e.content = null;
e.sItem = null;
e.npcPicItem = null;
e._unlockIds = [];
e._items = [];
e._curSelectIdx = -1;
e._t1 = null;
e._t2 = null;
e._desMaxW = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bigTitle = this.getPathByNode("title").getComponent(cc.Label);
this.sTitle = this.getPathByNode("UINode/mFrame/title").getComponent(cc.Label);
this.inPic = this.getPathByNode("UINode/in");
this.outPic = this.getPathByNode("UINode/out");
this.storyDes = this.getPathByNode("UINode/l_0/des").getComponent(cc.Label);
this.npcLayout = this.getPathByNode("UINode/l_0/l_1");
this.content = this.getPathByNode("UINode/sv/view/content");
this.sItem = this.getPathByNode("box/sItem");
this.npcPicItem = this.getPathByNode("box/npcIcon");
this.progDes = this.getPathByNode("UINode/l_2/des").getComponent(cc.Label);
this.checkBtn = this.getPathByNode("UINode/l_2/check");
this.addButtonListen(this.checkBtn, this, this.onClickCheck);
this.backBtn = this.getPathByNode("UINode/back");
this.addButtonListen(this.backBtn, this, this.onClickBack);
var e = this.getPathByNode("UINode/tip");
this.addButtonListen(e, this, this.onClickTip);
var o = this.getPathByNode("UINode/btn");
this.addButtonListen(o, this, this.onClickGo);
this._desMaxW = this.progDes.node.width;
};
e.prototype.setData = function(t) {
this.type = t;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(y.EvName.CYCLE_END, this.onCycleEnded, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(y.EvName.CYCLE_END, this.onCycleEnded, this);
};
e.prototype.start = function() {
var t = c.getTable("circle_branch");
for (var e in t) g.default.judgeTaskCondition(t[e].require1) && g.default.judgeTaskCondition(t[e].require2) && this._unlockIds.push(parseInt(e));
for (var o = 0; o < this._unlockIds.length; o++) {
var i = cc.instantiate(this.sItem);
this.content.addChild(i);
this._items.push(i);
this.addButtonListen(i, this, this.onSelect, o);
this.showItem(i, this._unlockIds[o]);
}
for (var e in t) if (this._unlockIds.indexOf(parseInt(e)) < 0) {
i = cc.instantiate(this.sItem);
this.content.addChild(i);
this._items.push(i);
this.showItem(i, parseInt(e));
}
this.select(this._unlockIds.indexOf(f.RoleBaseInfo.storyId));
var s = p.getText(0 == this.type ? 6013340 : 6013346);
this.bigTitle.string = s;
this.backBtn.active = 1 == this.type;
};
e.prototype.showItem = function(t, e) {
var o = c.getItem(e, "circle_branch");
t.getChildByName("title").getComponent(cc.Label).string = p.getText(o.title);
var i = this._unlockIds.indexOf(e) < 0;
t.getChildByName("lockLayer").active = i;
t.getChildByName("lock").active = i;
t.getChildByName("subDes").active = 1 == e;
t.getChildByName("NPC").active = f.RoleBaseInfo.storyId == e;
};
e.prototype.onSelect = function(t) {
var e = t.node.tag1;
e >= this._unlockIds.length || this.select(e);
};
e.prototype.select = function(t) {
var e = this._unlockIds[t];
if (t != this._curSelectIdx) {
this._t1 && this._t1.stop();
this._t2 && this._t2.stop();
if (this._curSelectIdx >= 0) {
var o = this._items[this._curSelectIdx];
this._t2 = cc.tween(o).to((o.scale - 1) / ((1.2 - 1) / .1), {
scale: 1
}).start();
}
this._curSelectIdx = t;
var i = this._items[t];
this._t1 = cc.tween(i).to((1.2 - i.scale) / ((1.2 - 1) / .1), {
scale: 1.2
}).start();
}
var s = c.getItem(e, "circle_branch");
this.storyDes.string = p.getText(s.des) + "\r\n" + p.getText(6013341);
this.sTitle.string = p.getText(s.title);
this.addNpcs(s.npc);
this.setSpriteFrame(this.inPic, "ui/Lunhui/" + s.pic);
var n = this.getProgress(e), r = "";
if (n > 0) {
var a = c.getItem(n, "StoryChapter");
r = p.getText(6013342).replace(/\[1\]/, p.getText(a.title));
}
this.progDes.string = r;
this.progDes.overflow = cc.Label.Overflow.NONE;
this.progDes._forceUpdateRenderData();
if (this.progDes.node.width > this._desMaxW) {
this.progDes.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.progDes.node.width = this._desMaxW;
}
this.checkBtn.active = n > 0;
};
e.prototype.getProgress = function(t) {
var e = c.getTable("StoryChapter"), o = f.RoleBaseInfo.finishTaskObj, i = 0, s = 0;
for (var n in e) {
var r = e[n];
if (r.branchid == t) {
var a = r.taskid.split("|"), p = parseInt(a[0]), l = a[1].split(",");
0 == p && (p = l.length);
for (var h = 0; h < l.length; h++) o.hasOwnProperty(l[h]) && p--;
if (p <= 0 && i < r.order) {
i = r.order;
s = parseInt(n);
}
}
}
return s;
};
e.prototype.addNpcs = function(t) {
this.npcLayout.destroyAllChildren();
for (var e = function(e) {
var i = cc.instantiate(o.npcPicItem);
o.npcLayout.addChild(i);
var s = c.getItem(t[e], "npc"), n = t[e];
s.hasOwnProperty("ModelID") && (n = s.ModelID);
m.WeiXinQQModel.isWeiXinGame() && (n = m.WeiXinQQModel.getSpecialNpcName(n));
o.setSpriteFrame(i, "npcs/" + n, !0, function() {
i.setScale(.4);
}, u.default.constCBd);
}, o = this, i = 0; i < t.length; i++) e(i);
};
e.prototype.onCycleEnded = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
l.default.show(p.getText(0 == this.type ? 6013338 : 6013339));
};
e.prototype.onClickCheck = function() {
var t = this._unlockIds[this._curSelectIdx];
t && u.default.prefabs.load("suicideUI/StoryDetailsUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("StoryDetailsUI");
a.PopUpMgr.addPopUp(i, void 0, 1, !0);
s.setData(t);
});
};
e.prototype.onClickGo = function() {
var t = this._unlockIds[this._curSelectIdx];
if (0 == this.type) {
var e = !1, o = function(o) {
for (var i in o) {
var s = c.getTask(i);
if (e = s.branchid == t) break;
}
};
o(f.RoleBaseInfo.requireTaskObj);
e || o(f.RoleBaseInfo.finishTaskObj);
e ? l.default.show(p.getText(6013477), [ {
name: p.getText(579),
flag: 1
}, {
name: p.getText(580),
flag: 0
} ], function(e) {
d.RebirthModel.reqEndCycle(void 0, t, e);
}) : d.RebirthModel.reqEndCycle(void 0, t);
} else d.RebirthModel.reqChooseExperience(t);
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
return n([ v ], e);
}(h.UIComponent);
o.default = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/RebirthModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],