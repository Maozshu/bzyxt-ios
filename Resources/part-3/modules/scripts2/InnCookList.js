InnCookList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1c371IQyEVEpqaRiKjqKqa7", "InnCookList");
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
o.InnCookList = void 0;
var a = t("../../../../scripts/models/InnManageModel"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("./InnCookItem"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.prefabName = "homeSim/InnManage/InnCookList";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("BG/scrollview/view/content");
this.itemTemplate = this.getPathByNode("BG/itemcell");
var e = this.getPathByNode("BG/close");
this.addButtonListen(e, this, this.onBackBtn);
this.showCookList();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.UPDATE_BENCHES_DATA, this.onQuitEvent, this);
d.MessageCenter.on(u.EvName.ON_SELECT_COOK_MANAGE, this.onQuitEvent, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.UPDATE_BENCHES_DATA, this.onQuitEvent, this);
d.MessageCenter.off(u.EvName.ON_SELECT_COOK_MANAGE, this.onQuitEvent, this);
};
e.prototype.onQuitEvent = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBackBtn = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.showCookList = function() {
var t = this, e = a.InnManageModel.unlockDishData;
return new Promise(function(o) {
var i = t.loadItems(e), s = function() {
for (var e = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
o();
return;
}
if (Date.now() - e > 2) {
t.scheduleOnce(function() {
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
var e;
return r(this, function(o) {
switch (o.label) {
case 0:
e = 0;
o.label = 1;

case 1:
return e < t.length ? [ 4, this.loadItem(t[e]) ] : [ 3, 4 ];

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
e.prototype.loadItem = function(t) {
var e = cc.instantiate(this.itemTemplate);
e.active = !0;
var o = e.addComponent(p.InnCookItem), i = l.getItem(t, "dishconfig");
i.id = t;
o.initCookData(i);
this.content.addChild(e);
};
return n([ f ], e);
}(c.UIComponent));
o.InnCookList = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"./InnCookItem": "InnCookItem"
} ],