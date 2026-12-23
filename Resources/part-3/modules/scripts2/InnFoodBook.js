InnFoodBook: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "22c71TZtm9HypqSfAdhH3IS", "InnFoodBook");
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
}, r = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InnFoodBook = void 0;
var a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/models/InnManageModel"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../../scripts/gui/uicomponents/Alert"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tabBtns = [];
e.scrollview = null;
e.content = null;
e.itemTemplate = null;
e.curIndex = 0;
e.takeFrames = 0;
e.unlockData = [];
e.cookBooks = [];
e.containers = [];
e.datas = [];
e.newUnlockD = [];
e.prefabName = "homeSim/InnManage/InnFoodBook";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.unlockData = p.InnManageModel.unlockDishData;
this.cookBooks = p.InnManageModel.bookBag;
this.scrollview = this.getPathByNode("bg/scrollview");
this.content = this.scrollview.getComponent(cc.ScrollView).content;
this.itemTemplate = this.getPathByNode("bg/item");
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("bg/btn_" + e);
this.addButtonListen(o, this, this.onSelectPage, e);
this.tabBtns.push(o);
}
this.addButtonListen(this.getPathByNode("back"), this, this.onBackBtn);
var i = l.getTable("dishconfig");
for (e = 0; e < 3; e++) {
var s = [];
for (var n in i) i[n].type == e + 1 && s.push(i[n]);
this.datas.push(s);
}
this.updatePage(!0);
};
e.prototype.updatePage = function() {
for (var t = [], e = [ 202201036, 202201037, 202201038 ], o = 0; o < 3; o++) {
for (var i = 0, s = this.datas[o].length, n = 0; n < s; n++) this.unlockData.indexOf(parseInt(this.datas[o][n].id)) >= 0 && i++;
t.push([ i, s ]);
}
for (o = 0; o < 3; o++) {
var r = this.getPathByNode("bg/btn_" + o);
r.getChildByName("title").getComponent(cc.Label).string = c.getText(e[o]) + t[o][0] + "/" + t[o][1];
var a = r.getChildByName("checkmark");
a && (a.active = o == this.curIndex);
}
this.onTabView();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.INN_UPDATE_BOOK, this.onPageUpdate, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.INN_UPDATE_BOOK, this.onPageUpdate, this);
};
e.prototype.onPageUpdate = function() {
this.unlockData = p.InnManageModel.unlockDishData;
this.updatePage(!1);
};
e.prototype.onBackBtn = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onSelectPage = function(t) {
var e = t.node.tag1;
if (this.curIndex != e) {
this.curIndex = e;
for (var o = 0; o < this.tabBtns.length; o++) {
var i = this.tabBtns[o].getChildByName("checkmark");
i && (i.active = o == this.curIndex);
}
this.scrollview.getComponent(cc.ScrollView).scrollToTop();
this.onTabView();
}
};
e.prototype.onTabView = function() {
var t = this;
return new Promise(function(e) {
for (var o = t.datas[t.curIndex], i = 0; i < t.containers.length; i++) {
t.containers[i].active = !0;
if (o[2 * i]) for (var s = 0; s < 2; s++) {
var n = t.containers[i].getChildByName("item_" + s);
o[2 * i + s] ? t.itemChangeData(n, o[2 * i + s]) : n.active = !1;
} else t.containers[i].active = !1;
}
if (t.containers.length < Math.ceil(o.length / 2)) {
var r = t.loadItems(o, t.containers.length);
t.takeFrames = 0;
var a = function() {
t.takeFrames++;
for (var o = Date.now(), i = r.next(); ;i = r.next()) {
if (null == i || i.done) {
cc.log(t.takeFrames);
e();
return;
}
if (Date.now() - o > 2) {
t.scheduleOnce(function() {
a();
});
return;
}
}
};
a();
}
});
};
e.prototype.loadItems = function(t, e) {
var o;
return r(this, function(i) {
switch (i.label) {
case 0:
o = e;
i.label = 1;

case 1:
return o < Math.ceil(t.length / 2) ? [ 4, this.loadItem(t, o) ] : [ 3, 4 ];

case 2:
i.sent();
i.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadItem = function(t, e) {
var o = cc.instantiate(this.itemTemplate);
o.active = !0;
for (var i = 0; i < 2; i++) {
var s = o.getChildByName("item_" + i);
t[i + 2 * e] ? this.itemChangeData(s, t[i + 2 * e], !0) : this.itemChangeData(s, null, !0);
}
this.containers.push(o);
this.content.addChild(o);
};
e.prototype.itemChangeData = function(t, e, o) {
void 0 === o && (o = !1);
var i = this.unlockData, s = p.InnManageModel.hotVal, n = 0, r = t.getChildByName("cost"), a = t.getChildByName("learn"), h = t.getChildByName("lock"), d = t.getChildByName("lockbg"), u = a.getChildByName("learnprice"), g = t.getChildByName("name"), f = t.getChildByName("nameL"), m = 0;
if (e) {
n = parseInt(e.id);
var v = c.getText(e.name);
t.active = !0;
if (i.indexOf(parseInt(e.id)) >= 0) r.getComponent(cc.Label).string = e.price; else if (s >= e.unlock_pop && (0 == e.unlock_cookbook || this.cookBooks.indexOf(e.unlock_cookbook) >= 0)) m = 1; else {
m = 2;
var y = "";
if (0 != e.unlock_cookbook && 0 == e.unlock_pop) {
var I = l.getItem(e.unlock_cookbook, "cookbookconfig");
if (I) {
var b = c.getText(I.name);
y = c.getText(202201040).replace(/\[1\]/, b);
}
} else y = c.getText(202201012).replace(/\[1\]/, e.unlock_pop);
f.getComponent(cc.Label).string = y;
}
r.active = 0 == m;
a.active = 1 == m;
h.active = 2 == m;
d.active = 2 == m;
f.active = 2 == m;
1 == m && (u.getComponent(cc.Label).string = String(e.cost));
g.getComponent(cc.Label).string = v;
t.getChildByName("img").getComponent(cc.Sprite).spriteFrame = p.InnManageModel.getPlistImg(e.picture);
} else t.active = !1;
o ? this.addButtonListen(a, this, this.onLearnCook, n) : this.changButtonTag(a, n);
};
e.prototype.onLearnCook = function(t) {
var e = t.node.tag1, o = l.getItem(e, "dishconfig");
o ? g.RoleBaseInfo.getItemNum(8114) >= o.cost ? p.InnManageModel.reqFoodUnlock(e) : f.default.show(c.getText(202201181)) : cc.log("数据错误");
};
e.prototype.setInnDatas = function(t) {
this.data = t;
};
return n([ v ], e);
}(a.UIComponent));
o.InnFoodBook = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],