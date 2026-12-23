SchoolFirstTryUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eb837y5yNFM/4obo1k+uc4y", "SchoolFirstTryUI");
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
o.SchoolFirstTryUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gamescenes/helpers/NpcFactory"), l = t("../../../scripts/mgrs/BattleMgr"), p = t("../../../scripts/models/SchoolModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/utils/MadUtilsTS"), y = t("../../../scripts/utils/LayerMask"), I = t("../../../scripts/core/ui/mgrs/PopUpMgr"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/chushi";
e.pageView = null;
e.leftBtn = null;
e.rightBtn = null;
e.icon = null;
e.page = null;
e.challengeBtn = null;
e.isFirst = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.pageView = this.getPathByNode("frame1/PageView");
this.pageView.on("scroll-ended", this.scrollEndedEvent, this);
this.leftBtn = this.getPathByNode("frame1/Left");
this.addButtonListen(this.leftBtn, this, this.onPageClick, 1);
this.rightBtn = this.getPathByNode("frame1/Right");
this.addButtonListen(this.rightBtn, this, this.onPageClick, 2);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Button" + (e + 1));
0 == e && (this.challengeBtn = o);
this.addButtonListen(o, this, this.onClick, e + 1);
}
this.icon = this.getPathByNode("frame1/title/icon");
this.page = this.getPathByNode("frame1/PageView/page");
this.page.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.CLOSE_SCHOOL_FIRST_BG_UI, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.CLOSE_SCHOOL_FIRST_BG_UI, this.closeSelf, this);
};
e.prototype.start = function() {
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + this.data.school);
this.getNpcDatas();
};
e.prototype.addPageView = function() {
for (var t = this.pageView.getComponent(cc.PageView), e = p.SchoolModel.npcData.length, o = 0; o < e; o++) {
var i = cc.instantiate(this.page);
i.active = !0;
i.x = 0;
t.addPage(i);
this.setPageInfo(i, p.SchoolModel.npcData[o], o);
}
};
e.prototype.setPageInfo = function(t, e, o) {
var i = t.getChildByName("icon");
this.setSpriteFrame(i, "ui/menpai/sect_" + this.data.school);
var s = t.getChildByName("Label"), n = a.getText(6135), r = o + 1 + p.SchoolModel.firstTryLevel;
n = (n = n.replace(/\[1\]/, r)).replace(/\[2\]/, 5 - r);
s.getComponent(cc.Label).string = n;
var l = c.NpcFactory.createSceneObj({
id: e.NpcID
});
l.setPosition(cc.v3(t.getChildByName("Node").getPosition()));
t.addChild(l);
l.getComponent("NormalNpc").setNpcScale(cc.v3(1.2, 1.2, 1));
v.MadUtilsTS.changeLayerFor(l, y.LayerMask.default);
};
e.prototype.getNpcDatas = function() {
p.SchoolModel.npcData = [];
for (var t = r.getNpcByTypeData(88, this.data.school), e = !0, o = 0; o < t.length; o++) {
e = !0;
for (var i = t[o], s = 0; s < this.data.npcList.length; s++) if (i.NpcID == this.data.npcList[s]) {
e = !1;
break;
}
e && p.SchoolModel.npcData.push(i);
}
if (1 == p.SchoolModel.npcData.length) {
this.rightBtn.active = !1;
this.leftBtn.active = !1;
}
p.SchoolModel.firstTryLevel = this.data.npcList.length;
this.isFirst = 0 == this.data.npcList.length;
this.addPageView();
};
e.prototype.onPageClick = function(t) {
var e = this.pageView.getComponent(cc.PageView), o = e.getCurrentPageIndex(), i = t.node.tag1;
if (2 == i) if (o + 1 < e.getPages().length) {
e.setCurrentPageIndex(o + 1);
this.leftBtn.active = !0;
} else this.rightBtn.active = !1; else if (1 == i) if (o - 1 >= 0) {
e.setCurrentPageIndex(o - 1);
this.rightBtn.active = !0;
} else this.leftBtn.active = !1;
o = e.getCurrentPageIndex();
if (e.getPages().length == o + 1) {
this.rightBtn.active = !1;
this.leftBtn.active = !0;
}
if (0 == o) {
this.challengeBtn.active = !0;
if (1 == e.getPages().length) {
this.rightBtn.active = !1;
this.leftBtn.active = !1;
} else {
this.rightBtn.active = !0;
this.leftBtn.active = !1;
}
} else this.challengeBtn.active = !1;
};
e.prototype.scrollEndedEvent = function() {
var t = this.pageView.getComponent(cc.PageView), e = t.getCurrentPageIndex();
if (e + 1 < t.getPages().length) {
this.leftBtn.active = !0;
this.rightBtn.active = !0;
} else if (e + 1 > t.getPages().length) {
this.leftBtn.active = !1;
this.rightBtn.active = !0;
} else if (0 == e) {
this.leftBtn.active = !0;
this.rightBtn.active = !1;
}
e = t.getCurrentPageIndex();
if (t.getPages().length == e + 1) {
this.rightBtn.active = !1;
this.leftBtn.active = !0;
} else {
this.leftBtn.active = !0;
this.rightBtn.active = !0;
}
if (0 == e) {
this.challengeBtn.active = !0;
if (1 == t.getPages().length) {
this.rightBtn.active = !1;
this.leftBtn.active = !1;
} else {
this.rightBtn.active = !0;
this.leftBtn.active = !1;
}
} else this.challengeBtn.active = !1;
};
e.prototype.onClick = function(t) {
var e = t.node.tag1, o = this.pageView.getComponent(cc.PageView).getCurrentPageIndex(), i = this;
if (1 == parseInt(e)) {
if (0 != o) {
this.challengeBtn.active = !1;
return;
}
this.challengeBtn.active = !0;
if (i.isFirst) {
var s = a.getText(6132);
s = (s = s.replace(/\[1\]/, a.getSchool(this.data.school))).replace(/\[2\]/, a.getText(9 == h.RoleBaseInfo.school ? 6077 : 6074));
d.default.show(s, [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(t) {
if (0 == t) {
i.isFirst = !1;
i.starFirstTry(o);
}
}, "", !1);
} else i.starFirstTry(o);
} else d.default.show(a.getText(6157), [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(t) {
if (0 == t) {
p.SchoolModel.npcData = [];
p.SchoolModel.firstTryIndex = 0;
g.MessageCenter.dispatch(f.EvName.CLOSE_SCHOOL_FIRST_BG_UI);
}
}, "", !1);
};
e.prototype.starFirstTry = function(t) {
var e = this;
p.SchoolModel.firstTryIndex = t;
var o = p.SchoolModel.npcData[t];
this.challengeBtn.active = !1;
var i = {
npcSceneID: 1e5,
npcID: o.NpcID,
npcData: h.RoleBaseInfo.setCurrentNpcData(o.NpcID),
showbubble: !1
};
l.BattleMgr.startNpcFight(i).then(function(t) {
if (t.win) {
p.SchoolModel.npcData.splice(p.SchoolModel.firstTryIndex, 1);
p.SchoolModel.firstTryLevel += 1;
m.RoleOtherInfo.isUntie = !0;
if (5 == p.SchoolModel.firstTryLevel) {
g.MessageCenter.dispatch(f.EvName.CLOSE_SCHOOL_FIRST_BG_UI);
d.default.show(a.getText(6137));
} else {
e.challengeBtn.active = !0;
var o = e.pageView.getComponent(cc.PageView);
o.removePageAtIndex(0);
if (1 == o.getPages().length) {
e.rightBtn.active = !1;
e.leftBtn.active = !1;
}
}
} else {
d.default.show(a.getText(6158));
g.MessageCenter.dispatch(f.EvName.CLOSE_SCHOOL_FIRST_BG_UI);
}
});
};
e.prototype.closeSelf = function() {
I.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.SchoolModel.firstTryIndex = 0;
p.SchoolModel.npcData = [];
this.page.destroy();
};
return n([ b ], e);
}(u.UIComponent);
o.SchoolFirstTryUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/helpers/NpcFactory": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],