AddRefiningNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "02b340OofJHrZQqZd6E9tQC", "AddRefiningNode");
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
o.AddRefiningNode = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemName = null;
e.itemNum = null;
e.subBtn = null;
e.addBtn = null;
e.tenSubBtn = null;
e.tenAddBtn = null;
e.iconNum = 0;
e.maxNum = 0;
e.itemMaxNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemName = this.getPathByNode("name");
this.itemNum = this.getPathByNode("num");
this.subBtn = this.getPathByNode("SubBtn");
this.addButtonListen(this.subBtn, this, this.onClickChangeNum, 0);
this.addBtn = this.getPathByNode("AddBtn");
this.addButtonListen(this.addBtn, this, this.onClickChangeNum, 1);
this.tenAddBtn = this.getPathByNode("tenAddBtn");
this.addButtonListen(this.tenAddBtn, this, this.onClickChangeNum, 2);
this.tenSubBtn = this.getPathByNode("tenSubBtn");
this.addButtonListen(this.tenSubBtn, this, this.onClickChangeNum, 3);
};
e.prototype.start = function() {
var t = p.getItem(this.data, "item");
this.itemName.getComponent(cc.Label).string = l.getText(t.Name);
this.updateNum();
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.iconNum = e;
this.maxNum = o;
};
e.prototype.updateNum = function() {
var t = h.RoleBaseInfo.getStorableItemObj()[this.data];
this.itemMaxNum = 0;
t && (this.itemMaxNum = t.numbers);
this.itemNum.getComponent(cc.Label).string = this.iconNum + "/" + this.itemMaxNum;
};
e.prototype.onClickChangeNum = function(t) {
var e = 0;
switch (t.node.tag1) {
case 0:
if (0 == this.iconNum) return;
e = -1;
this.iconNum -= 1;
break;

case 1:
if (this.iconNum >= this.maxNum + this.iconNum || this.iconNum >= this.itemMaxNum) return;
e = 1;
this.iconNum += 1;
break;

case 2:
if (this.iconNum >= this.itemMaxNum) return;
if (this.iconNum >= this.maxNum - 9) {
if (this.maxNum <= 10) {
e = this.maxNum;
this.iconNum += e;
} else {
e = 10;
this.iconNum += 10;
}
if (this.iconNum > this.itemMaxNum) {
e = this.itemMaxNum + 10 - this.iconNum;
this.iconNum = this.itemMaxNum;
}
} else if (this.iconNum >= this.itemMaxNum - 9) {
e = this.itemMaxNum - this.iconNum;
this.iconNum = this.itemMaxNum;
} else {
e = 10;
this.iconNum += 10;
}
break;

case 3:
if (this.iconNum - 10 < 0) {
e = -this.iconNum;
this.iconNum = 0;
} else {
e = -10;
this.iconNum -= 10;
}
}
this.updateNum();
r.MessageCenter.dispatch(c.EvName.CHANGE_FURNACE_FRAME_NUM, [ this.data, this.iconNum, e ]);
};
return n([ d ], e);
}(a.UIComponent));
o.AddRefiningNode = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],