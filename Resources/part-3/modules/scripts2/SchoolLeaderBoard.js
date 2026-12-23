SchoolLeaderBoard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "21e6dRMvaFNnJjaaIdJU6mC", "SchoolLeaderBoard");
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
o.SchoolLeaderBoard = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/SchoolModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/models/RankModel"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/models/RoleOtherInfo"), y = cc._decorator, I = y.ccclass, b = y.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/SchoolLeaderBoard";
e.title = null;
e.titleIcon = null;
e.masterName = null;
e.desLabel = null;
e.skillLabel = null;
e.bottomTitle = null;
e.itemTemplate = null;
e.content = null;
e.listTitle = null;
e.nullTitle = null;
e.spFlag = null;
e.affschool = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Background/frame2/ListTitle/name");
this.popuLabel = this.getPathByNode("Background/frame2/ListTitle/popularity");
this.spFlag = this.getPathByNode("Background/frame1/button12/spFlag");
this.itemTemplate.removeFromParent(!1);
};
e.prototype.start = function() {
this.title.getComponent(cc.Label).string = r.getSchool(this.data.school);
this.desLabel.getComponent(cc.Label).string = r.getText(this.data.jianjie);
this.masterName.getComponent(cc.Label).string = r.getText(this.data.zhangmen);
this.skillLabel.getComponent(cc.Label).string = r.getText(this.data.wugong);
this.bottomTitle.getComponent(cc.Label).string = r.getText(this.data.chenghao);
this.listTitle.active = !0;
this.nullTitle.active = !1;
this.setSpriteFrame(this.titleIcon, "ui/menpai/sect_" + this.data.school);
l.SchoolModel.reqSchoolRank(this.data.school);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(g.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(g.EvName.GOT_RANK_LIST, this.onGetRankList, this);
};
e.prototype.onGetRankList = function(t, e) {
e.hasOwnProperty("affSchool") && (this.affschool = e.affSchool);
if (e.hasOwnProperty("isSchoolNotice") && 1 == e.isSchoolNotice) {
l.SchoolModel.isSchoolNotice = e.isSchoolNotice;
(m.RoleBaseInfo.school == this.data.school || 9 == m.RoleBaseInfo.school && this.data.school == this.affschool) && (this.spFlag.active = !0);
} else {
l.SchoolModel.isSchoolNotice = 0;
this.spFlag.active = !1;
}
this.content.removeAllChildren();
var o = e.rankList, i = e.maxLength, s = e.isExistSL;
this.bottomTitle.getComponent(cc.Label).string = r.getText(0 == s ? this.data.chenghao : this.data.chenghao2);
this.popuLabel.getComponent(cc.Label).string = r.getText(0 == s ? 6e3 : 7015);
1 == s ? this.addAppointItem(o, i) : this.addGoodItem(o, i);
};
e.prototype.addGoodItem = function(t, e) {
for (var o = t.length, i = 0, s = 0; s < o; ++s) {
var n = t[s];
i++;
this.addItemInfo(n.goodCount, i, n);
}
for (s = o + 1; s <= e; ++s) {
i++;
this.addItemEmpty("", i);
}
};
e.prototype.addAppointItem = function(t, e) {
for (var o = this.data.school, i = [], s = [], n = [], a = [], c = 0; c < t.length; c++) {
var l = t[c], p = !0;
if (9 == l.school) {
if (3 == l.level) {
s.push(l);
p = !1;
}
} else {
if (6 == l.level) {
i.push(l);
p = !1;
}
if (5 == l.level) {
n.push(l);
p = !1;
}
}
p && a.push(l);
}
var h = 0;
if (0 == i.length) {
h++;
this.addItemEmpty(r.getText(6074), h);
} else if (1 == i.length) for (c = 0; c < i.length; c++) {
h++;
this.addItemInfo(r.getText(6074), h, i[0]);
}
if (0 == s.length) for (c = 0; c < 2; c++) {
h++;
this.addItemEmpty(r.getText(6077), h);
} else if (1 == s.length) {
h++;
this.addItemInfo(r.getText(6077), h, s[0]);
h++;
this.addItemEmpty(r.getText(6077), h);
} else if (2 == s.length) for (c = 0; c < 2; c++) {
h++;
this.addItemInfo(r.getText(6077), h, s[c]);
}
if (0 == n.length) {
h++;
this.addItemEmpty(r.getText(6073), h);
} else if (1 == n.length) for (c = 0; c < n.length; c++) {
h++;
this.addItemInfo(r.getText(6073), h, n[0]);
}
for (var d = a.length, u = 0; u < d; ++u) {
var g = a[u], f = 0, m = [ 6070, 6071, 6072, 0 ];
if (4 == g.level) {
m = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ];
(v = g.school - 1) < m.length && (f = m[v]);
} else {
var v;
(v = g.level - 1) < m.length && (f = m[v]);
}
h++;
this.addItemInfo(r.getText(f), h, g);
}
for (var y = h + 1; y <= e; ++y) {
h++;
f = 0;
f = (m = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ])[o - 1];
this.addItemEmpty(r.getText(f), h);
}
};
e.prototype.addItemInfo = function(t, e, o) {
var i = cc.instantiate(this.itemTemplate);
i.active = !0;
this.content.addChild(i);
this.addButtonListen(i, this, this.onClick, o.roleID);
i.getChildByName("name").getComponent(cc.Label).string = e + "       " + v.RoleOtherInfo.changeInputWordStr(o.userName);
i.getChildByName("rank").getComponent(cc.Label).string = o.rankNum + "";
i.getChildByName("popularity").getComponent(cc.Label).string = t + "";
};
e.prototype.addItemEmpty = function(t, e) {
var o = cc.instantiate(this.itemTemplate);
o.active = !0;
this.content.addChild(o);
o.getChildByName("name").getComponent(cc.Label).string = e + "       " + r.getText(852);
o.getChildByName("rank").getComponent(cc.Label).string = "";
o.getChildByName("popularity").getComponent(cc.Label).string = t + "";
};
e.prototype.onForumBtn = function() {
var t = this;
d.default.prefabs.load("menpai/Forum", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("Forum").setSchool(t.data.school);
});
};
e.prototype.onSchoolBtn = function() {
var t = this;
if (m.RoleBaseInfo.school == this.data.school || 9 == m.RoleBaseInfo.school && this.data.school == this.affschool) {
this.spFlag.active = !1;
d.default.prefabs.load("menpai/SchoolApprentice", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("SchoolApprentice").setData({
school: t.data.school
});
});
} else h.default.show(r.getText(6262));
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
e && f.RankModel.reqRankLook(e, 1);
};
e.prototype.onAttendSchoolBtn = function() {};
e.prototype.onTipBtn = function() {
h.default.show(r.getText(6450));
};
e.prototype.onBackBtn = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
n([ b(cc.Node) ], e.prototype, "title", void 0);
n([ b(cc.Node) ], e.prototype, "titleIcon", void 0);
n([ b(cc.Node) ], e.prototype, "masterName", void 0);
n([ b(cc.Node) ], e.prototype, "desLabel", void 0);
n([ b(cc.Node) ], e.prototype, "skillLabel", void 0);
n([ b(cc.Node) ], e.prototype, "bottomTitle", void 0);
n([ b(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ b(cc.Node) ], e.prototype, "content", void 0);
n([ b(cc.Node) ], e.prototype, "listTitle", void 0);
n([ b(cc.Node) ], e.prototype, "nullTitle", void 0);
return n([ I ], e);
}(c.UIComponent);
o.SchoolLeaderBoard = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/RankModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],