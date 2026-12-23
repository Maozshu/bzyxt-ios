InnShop: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "057cfWsgnFPFby0hb99/RKj", "InnShop");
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
o.InnShop = void 0;
var a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/models/StoreModel"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/mgrs/StoryDialogMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/core/events/MessageCenter"), f = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/gui/uicomponents/Alert"), v = cc._decorator, y = v.ccclass, I = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.silverNum = null;
e.goldNum = null;
e.content = null;
e.itemTemplate = null;
e.toggles = [];
e.items = [];
e.loadOver = !1;
e.prefabName = "homeSim/InnManage/InnShop";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.silverNum = this.getPathByNode("bg/TopBg/topMenuNode/silver/Label");
this.silverNum.getComponent(cc.Label).string = String(u.RoleBaseInfo.getItemNum(8114));
this.goldNum = this.getPathByNode("bg/TopBg/topMenuNode/gold/Label");
this.goldNum.getComponent(cc.Label).string = String(u.RoleBaseInfo.gold);
this.content = this.getPathByNode("bg/ScrollView/view/content");
this.itemTemplate = this.getPathByNode("bg/item");
var e = this.getPathByNode("bg/TopBg/close");
this.addButtonListen(e, this, this.onBackBtn);
var o = this.getPathByNode("bg/TopBg/topMenuNode/gold/add");
this.addButtonListen(o, this, this.onOpenStore);
this.changeShow();
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.INN_BUY_SUCCESS, this.onBuySuccess, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.INN_BUY_SUCCESS, this.onBuySuccess, this);
};
e.prototype.onBuySuccess = function(t, e) {
this.silverNum.getComponent(cc.Label).string = String(u.RoleBaseInfo.getItemNum(8114));
this.goldNum.getComponent(cc.Label).string = String(u.RoleBaseInfo.gold);
for (var o in e) for (var i = 0; i < this.data.length; i++) if (this.data[i][0] == o) {
this.data[i][4] = e[o];
this.changeItem(this.items[i], this.data[i]);
}
};
e.prototype.onChangePage = function(t) {
parseInt(t.node.tag1);
this.changeShow();
};
e.prototype.changeShow = function() {
for (var t = this.data, e = 0; e < this.items.length; e++) this.changeItem(this.items[e], t[e]);
if (t.length > this.items.length) {
var o = [];
for (e = this.items.length; e < t.length; e++) o.push(t[e]);
this.loadShopList(o);
}
};
e.prototype.onOpenStore = function() {
c.StoreModel.openChargeList();
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadShopList = function(t) {
var e = this;
new Promise(function(o) {
var i = e.loadItems(t), s = function() {
for (var t = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
o();
return;
}
if (Date.now() - t > 2) {
e.scheduleOnce(function() {
s();
});
return;
}
}
};
s();
}).then(function() {
e.loadOver = !0;
});
};
e.prototype.loadItems = function(t) {
var e;
return r(this, function(o) {
switch (o.label) {
case 0:
e = 0;
o.label = 1;

case 1:
return e < t.length ? [ 4, this.loadItem(t[e], e) ] : [ 3, 4 ];

case 2:
o.sent();
o.label = 3;

case 3:
e++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadItem = function(t, e) {
var o = cc.instantiate(this.itemTemplate);
this.items.push(o);
this.addButtonListen(o, this, this.onSelectItem, e);
this.changeItem(o, t);
this.content.addChild(o);
};
e.prototype.changeItem = function(t, e) {
if (e) {
t.active = !0;
var o = h.getItem(e[0], "sim_shopconfig"), i = t.getChildByName("box"), s = 1 == e[1];
t.getChildByName("name").getComponent(cc.Label).string = p.getText(o.name);
i.getChildByName("gold").active = !s;
i.getChildByName("coin").active = s;
i.getChildByName("price").getComponent(cc.Label).string = String(e[2]);
t.getChildByName("num").getComponent(cc.Label).string = String(e[3] - e[4]);
} else t.active = !1;
};
e.prototype.onSelectItem = function(t) {
var e = t.node.tag1;
this.data[e][3] - this.data[e][4] <= 0 ? m.default.show(p.getText(998)) : 1 != this.data[e][5] ? d.default.addBuyItemUI(this.data[e], 26) : m.default.show(p.getText(202201280));
};
return n([ y ], e);
}(l.UIComponent));
o.InnShop = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],