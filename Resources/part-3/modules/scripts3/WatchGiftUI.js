WatchGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aded0KobdZDHZLqQa+NFFSs", "WatchGiftUI");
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
var a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/TimeMgr"), m = t("../../mgrs3/WuLinAssemblyMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.targets = [];
e.pageView = null;
e.pageTemplate = null;
e.giftTemplate = null;
e.nameA = null;
e.nameB = null;
e.goldNum = null;
e.tMask = null;
e.mask = null;
e._tables = [];
e.curPage = 0;
e.curIdx = -1;
e.loading = !1;
e.playerIDs = [];
e.names = [];
e.id = -1;
e.lastT = 0;
e.atlas = null;
e.maxNum = 8;
e.cd = c.getConstByID(410);
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = c.getTable("MatchGift");
for (var i in o) this._tables.push(parseInt(i));
this._tables.sort(function(t) {
return t > 0 ? 1 : t < 0 ? -1 : 0;
});
this.pageTemplate = this.getPathByNode("giftPage/page");
this.giftTemplate = this.getPathByNode("giftPage/giftItem");
this.pageView = this.getPathByNode("giftPage/pageView").getComponent(cc.PageView);
this.nameA = this.getPathByNode("giftPage/sprite/toggle_0/title");
this.nameB = this.getPathByNode("giftPage/sprite/toggle_1/title");
this.goldNum = this.getPathByNode("giftPage/MoneyBack/MoneyNum");
this.tMask = this.getPathByNode("giftPage/cdMask");
this.mask = this.getPathByNode("giftPage/cdMask/mask");
this.goldNum.getComponent(cc.Label).string = String(p.RoleBaseInfo.gold);
this.addButtonListen(this.getPathByNode("giftPage/back"), this, this.onBackBtn);
this.addButtonListen(this.getPathByNode("giftPage/MoneyBack/spriteAdd"), this, this.onGoldBtn);
var s = new cc.Component.EventHandler();
s.target = this.node;
s.component = "WatchGiftUI";
s.handler = "onChangePageEvent";
s.customEventData = "";
this.pageView.pageEvents.push(s);
for (var n = 0; n < 2; n++) {
var r = this.getPathByNode("giftPage/sprite/toggle_" + n);
this.addButtonListen(r, this, this.onSelectTarget, n + 1);
this.targets.push(r);
}
this.loading = !0;
d.default.wulinBundle.load("wulin/guanzhan", cc.SpriteAtlas, function(t, o) {
if (t) cc.log(t); else {
e.atlas = o;
e.loadPages();
}
});
};
e.prototype.start = function() {
this.changeTarget(1);
};
e.prototype.update = function() {
var t = this.cd + this.lastT - g.TimeMgr.getSTimestamp();
this.tMask.active = t > 0;
t > 0 && (this.mask.height = this.tMask.height * (t / this.cd));
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.WULIN_CHAT_MSG, this.onReceiveMsg, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.WULIN_CHAT_MSG, this.onReceiveMsg, this);
};
e.prototype.onReceiveMsg = function() {
this.goldNum.getComponent(cc.Label).string = String(p.RoleBaseInfo.gold);
};
e.prototype.setPlayers = function(t, e, o, i) {
this.playerIDs = [ t, e ];
this.names = [ o, i ];
this.nameA && this.nameB && this.showNames();
};
e.prototype.showNames = function() {
this.nameA.getComponent(cc.Label).string = this.names[0];
this.nameB.getComponent(cc.Label).string = this.names[1];
};
e.prototype.loadPages = function(t) {
var e = this;
void 0 === t && (t = 0);
this.loadPage(t).then(function() {
var o = Math.ceil(e._tables.length / e.maxNum);
t < o ? e.loadPages(t + 1) : e.onChangePage(0);
});
};
e.prototype.loadPage = function(t) {
var e = this;
return new Promise(function(o) {
var i = e.loadItems(t), s = function() {
for (var t = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
o();
return;
}
if (Date.now() - t > 100) {
e.scheduleOnce(function() {
s();
});
return;
}
}
};
s();
});
};
e.prototype.loadItems = function(t) {
var e, o, i, s, n, a, p, h, u, d, g;
return r(this, function(r) {
switch (r.label) {
case 0:
(e = cc.instantiate(this.pageTemplate)).active = !0;
this.pageView.addPage(e);
o = 0;
i = this._tables.length - t * this.maxNum;
s = i < this.maxNum ? i : this.maxNum;
n = 0;
r.label = 1;

case 1:
if (!(n < s)) return [ 3, 4 ];
a = this._tables[n + t * this.maxNum];
p = c.getItem(a, "MatchGift");
(h = cc.instantiate(this.giftTemplate)).active = !0;
u = p.Price + l.getText(1 == p.type ? 506 : 35);
h.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = this.atlas.getSpriteFrame(p.icon);
(d = h.getChildByName("btn")).active = !1;
h.setPosition(0, 0);
h.getChildByName("bg").active = !1;
h.getChildByName("cost").getComponent(cc.Label).string = u;
h.getChildByName("name").getComponent(cc.Label).string = l.getText(p.Name);
d.getChildByName("cost").getComponent(cc.Label).string = u;
g = e.getChildByName("layout_" + o);
this.addButtonListen(h, this, this.onSelectGift, n);
this.addButtonListen(d, this, this.onSendGift, n);
g.addChild(h);
return [ 4, o++ ];

case 2:
r.sent();
r.label = 3;

case 3:
n++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.onSelectTarget = function(t) {
var e = t.node.tag1;
this.changeTarget(e);
};
e.prototype.changeTarget = function(t) {
if (t != this.id) {
this.id >= 0 && (this.targets[this.id - 1].getChildByName("checkmark").active = !1);
this.id = t;
this.targets[t - 1].getChildByName("checkmark").active = !0;
}
};
e.prototype.onSelectGift = function(t) {
var e = t.node.tag1, o = this.curIdx;
this.curIdx >= 0 && this.cancleSelect();
if (o != e) {
this.curIdx = e;
var i = t.node;
i.getChildByName("bg").active = !0;
i.getChildByName("cost").active = !1;
i.getChildByName("name").active = !1;
i.getChildByName("btn").active = !0;
}
};
e.prototype.onChangePageEvent = function(t) {
var e = t.getCurrentPageIndex();
this.onChangePage(e);
};
e.prototype.onChangePage = function(t) {
this.cancleSelect();
this.curPage = t;
};
e.prototype.changePage = function(t, e) {
this.onChangePage(e);
var o = e;
this.pageView.scrollToPage(o, .2);
};
e.prototype.cancleSelect = function() {
var t = this.curPage;
if (!(this.curIdx < 0)) {
var e = this.pageView.getPages()[t].getChildByName("layout_" + this.curIdx);
if (!(e.children.length < 0 || e.children.length > 1)) {
var o = e.children[0];
o.getChildByName("bg").active = !1;
o.getChildByName("btn").active = !1;
o.getChildByName("cost").active = !0;
o.getChildByName("name").active = !0;
this.curIdx = -1;
}
}
};
e.prototype.onBackBtn = function() {
this.node.active = !1;
};
e.prototype.onGoldBtn = function() {};
e.prototype.onSendGift = function(t) {
var e = t.node.tag1, o = this._tables[this.curPage * this.maxNum + e];
if (this.id <= 0) cc.log("还没有选择对象"); else {
this.lastT = g.TimeMgr.getSTimestamp();
m.WuLinAssemblyMgr.useWatchingItem(o, this.playerIDs[this.id - 1]);
}
};
return n([ y ], e);
}(a.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],