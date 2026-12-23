BatchConsumeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aba1d35ETZPzLR9Kd3mhUaj", "BatchConsumeUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
}, a = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(r(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/gameconfigs/LangMgr"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.desLabel = null;
e.numLabel = null;
e.content = null;
e.itemTemplate = null;
e.consumeMap = {};
e.itemMap = {};
e.callback = null;
e._num = 0;
e._max = 0;
e.prefabName = "comUI/tanchuang/BatchConsumeUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel = this.getPathByNode("title").getComponent(cc.Label);
this.desLabel = this.getPathByNode("desSv/view/des").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
this.content = this.getPathByNode("sv/view/content");
this.itemTemplate = this.getPathByNode("sv/view/content/item");
this.itemTemplate.removeFromParent(!1);
this.desLabel.string = "";
var e = this.getPathByNode("okBtn");
this.addButtonListen(e, this, this.onClickOk);
e = this.getPathByNode("noBtn");
this.addButtonListen(e, this, this.onClickNo);
e = this.getPathByNode("subBtn");
this.addButtonListen(e, this, this.onClickNumCh, 0);
e = this.getPathByNode("addBtn");
this.addButtonListen(e, this, this.onClickNumCh, 1);
e = this.getPathByNode("subTenBtn");
this.addButtonListen(e, this, this.onClickNumCh, 2);
e = this.getPathByNode("addTenBtn");
this.addButtonListen(e, this, this.onClickNumCh, 3);
};
e.prototype.changeConfirmBtnTitle = function(t) {
var e, o = null === (e = this.getPathByNode("okBtnTitle")) || void 0 === e ? void 0 : e.getComponent(cc.Label);
o && (o.string = t);
};
e.prototype.start = function() {
this._showNum(this._max > 0 ? 1 : 0);
};
e.prototype.setData = function(t, e, o) {
var i = h.getItem(t, "item");
this.titleLabel.string = u.getText(i.Name);
this.desLabel.string = u.getText(i.Description);
this.consumeMap = e;
this.callback = o;
var s = [];
for (var n in e) {
var r = l.RoleBaseInfo.getItemNotEquipNum(n) / e[n];
s.push(r);
}
this._max = Math.min.apply(Math, a(s));
for (var n in e) {
var c = cc.instantiate(this.itemTemplate), p = c.addComponent("BatchConsumeItem");
this.itemMap[n] = p;
this.content.addChild(c);
p.showItem(parseInt(n), e[n], this);
}
};
e.prototype.onClickNumCh = function(t) {
var e = this._num;
switch (t.node.tag1) {
case 0:
e--;
break;

case 1:
e++;
break;

case 2:
e -= 10;
break;

case 3:
e += 10;
}
e < 0 ? e = 0 : e > this._max && (e = this._max);
this._showNum(e);
};
e.prototype._showNum = function(t) {
this._num = t;
this.numLabel.string = "" + this._num;
for (var e in this.itemMap) this.itemMap[e].updateNum(this.getCost(e) * t);
};
e.prototype.onClickOk = function() {
this.callback && this.callback(this._num);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickNo = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.getCost = function(t) {
return this.consumeMap[t] ? this.consumeMap[t] : 0;
};
e.prototype.selectFunc = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
return n([ d ], e);
}(p.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],