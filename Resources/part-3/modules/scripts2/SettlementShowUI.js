SettlementShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fefe6M8YuBBwYZeNFXiL+jA", "SettlementShowUI");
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
}, a = this && this.__values || function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, o = e && t[e], i = 0;
if (o) return o.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && i >= t.length && (t = void 0);
return {
value: t && t[i++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SettlementShowUI = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/InventoryModel"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.itemCell = null;
e.content = null;
e.plist = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = this.getPathByNode("back");
this.addButtonListen(o, this, this.onBackBtn);
var i = this.getPathByNode("tip");
this.addButtonListen(i, this, this.onTipBtn);
this.content = this.getPathByNode("scrollview/view/content");
this.itemTemplate = this.getPathByNode("item");
this.itemCell = this.getPathByNode("cell");
var s = l.getTable("SettlementShow"), n = [];
for (var r in s) {
var a = s[r];
n.push(a);
}
cc.assetManager.getBundle("store").load("storeUI", cc.SpriteAtlas, function(t, o) {
e.plist = o;
e.startLoad(e.content, n);
});
};
e.prototype.startLoad = function(t, e) {
var o = this;
return new Promise(function(i) {
var s = o.loadItems(t, e), n = function() {
for (var t = Date.now(), e = s.next(); ;e = s.next()) {
if (null == e || e.done) {
i();
return;
}
if (Date.now() - t > 6) {
o.scheduleOnce(function() {
n();
});
return;
}
}
};
n();
});
};
e.prototype.loadItems = function(t, e) {
var o, i;
return r(this, function(s) {
switch (s.label) {
case 0:
o = 0;
s.label = 1;

case 1:
if (!(o < e.length)) return [ 3, 4 ];
(i = cc.instantiate(this.itemTemplate)).active = !0;
t.addChild(i);
i.getChildByName("title").getComponent(cc.Label).string = c.getText(e[o].name);
return [ 5, a(this.loadSprs(i.getChildByName("layout"), e[o].reward.split("|"))) ];

case 2:
s.sent();
s.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadSprs = function(t, e) {
var o, i, s, n, a;
return r(this, function(r) {
switch (r.label) {
case 0:
o = 0;
r.label = 1;

case 1:
if (!(o < e.length)) return [ 3, 4 ];
(i = cc.instantiate(this.itemCell)).active = !0;
s = i.getComponent(cc.Sprite);
n = e[o].split(",");
a = l.getItem(n[0], "item");
s.spriteFrame = this.plist.getSpriteFrame("shop" + a.Name);
i.getChildByName("label").getComponent(cc.Label).string = "X" + n[1];
i.addComponent(cc.Button);
this.addButtonListen(i, this, this.onClickItem, n[0]);
return [ 4, t.addChild(i) ];

case 2:
r.sent();
r.label = 3;

case 3:
o++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = l.getItem(e, "item"), i = c.getText(o.Description) + u.InventoryModel.getCycleNotRemainDes(o), s = c.getText(o.Name);
h.default.show(i, null, null, s);
};
e.prototype.onTipBtn = function() {
h.default.show(c.getText(7490));
};
e.prototype.onBackBtn = function() {
d.PopUpMgr.removePopUp(this.node);
};
return n([ f ], e);
}(p.UIComponent));
o.SettlementShowUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0
} ],