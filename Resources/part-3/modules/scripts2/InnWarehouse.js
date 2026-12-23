InnWarehouse: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2a3a3Vi395GoLBqw7fHgckR", "InnWarehouse");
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
o.InnWarehouse = void 0;
var a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/models/InnManageModel"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.content = null;
e.btns = [];
e.curIndex = 0;
e.itemTemplate = null;
e.textures = [];
e.scrollView = null;
e.scrollH = 0;
e.itemH = 0;
e.fullNum = 0;
e.takeFrames = 0;
e.lastStart = 0;
e.lastEnd = 0;
e.items = [];
e.prefabName = "homeSim/InnManage/InnWarehouse";
e.dataMap = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title_0");
this.content = this.getPathByNode("bg/scrollview/view/content");
this.itemTemplate = this.getPathByNode("bg/item");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("bg/ToggleContainer/toggle" + Number(1 + e).toString());
this.addButtonListen(o, this, this.onSelectPage, e);
}
this.scrollView = this.getPathByNode("bg/scrollview");
this.scrollH = this.scrollView.height;
this.itemH = this.itemTemplate.height;
this.fullNum = Math.ceil(this.scrollH / this.itemH) + 6;
this.itemTemplate.active = !1;
var i = this.getPathByNode("bg/back");
this.addButtonListen(i, this, this.onBackCallBack);
};
e.prototype.onBackCallBack = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.setInnDatas = function(t) {
this.dataMap = t;
this.onTabView();
};
e.prototype.onSelectPage = function(t) {
var e = t.node.tag1;
if (e != this.curIndex) {
this.curIndex = e;
this.onTabView();
}
};
e.prototype.onTabView = function() {
var t = this;
this.title.getComponent(cc.Label).string = c.getText([ 202201043, 202201042 ][this.curIndex]);
this.content.removeAllChildren();
this.scrollView.getComponent(cc.ScrollView).scrollToTop();
this.items = [];
this.lastEnd = 0;
this.lastStart = 0;
var e;
e = 0 == this.curIndex ? this.dataMap.foodBag : this.dataMap.dishBag;
new Promise(function(o) {
var i = t.loadItems(e);
t.takeFrames = 0;
var s = function() {
t.takeFrames++;
for (var e = Date.now(), n = i.next(); ;n = i.next()) {
if (null == n || n.done) {
cc.log(t.takeFrames);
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
var e, o, i, s, n;
return r(this, function(r) {
switch (r.label) {
case 0:
e = 0;
o = [];
for (i in t) o.push(i);
s = 0;
r.label = 1;

case 1:
if (!(s < o.length)) return [ 3, 4 ];
n = o[s];
return [ 4, this.loadItem(e, n, t[n]) ];

case 2:
r.sent();
e += 1;
r.label = 3;

case 3:
s++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadItem = function(t, e, o) {
var i;
i = 0 == this.curIndex ? p.getItem(e, "foodconfig") : p.getItem(e, "dishconfig");
var s = cc.instantiate(this.itemTemplate);
s.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = h.InnManageModel.getPlistImg(i.picture);
s.getChildByName("icon").getChildByName("name").getComponent(cc.Label).string = c.getText(i.name);
s.getChildByName("num").getComponent(cc.Label).string = o.toString();
s.active = !0;
t < this.fullNum ? s.opacity = 255 : s.opacity = 0;
this.items.push(s);
this.content.addChild(s);
};
e.prototype.update = function() {
if (this.items.length > this.fullNum) {
var t = this.content.y, e = t + this.scrollH, o = Math.floor(t / this.itemH) - 3, i = Math.ceil(e / this.itemH) + 3;
if (this.items.length <= 0) return;
o < 0 && (o = 0);
i >= this.items.length && (i = this.items.length - 1);
if (o != this.lastStart) for (var s = this.lastStart; ;) {
if (!this.items[s]) {
cc.log(s + " hasn't been loaded.");
break;
}
if (this.lastStart < o) {
this.items[s].opacity = 0;
s++;
} else {
this.items[s].opacity = 255;
s--;
}
if (s == o) {
this.lastStart = o;
break;
}
}
if (i != this.lastEnd) for (s = this.lastEnd; ;) {
if (!this.items[s]) {
cc.log(s + " hasn't been loaded.");
break;
}
if (this.lastEnd < i) {
this.items[s].opacity = 255;
s++;
} else {
this.items[s].opacity = 0;
s--;
}
if (s == i) {
this.lastEnd = i;
break;
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
cc.assetManager.getBundle("store").release("precious", cc.SpriteAtlas);
};
return n([ u ], e);
}(a.UIComponent));
o.InnWarehouse = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InnManageModel": void 0
} ],