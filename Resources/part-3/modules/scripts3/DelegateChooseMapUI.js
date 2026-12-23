DelegateChooseMapUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6fed7x7Uj9Gb5/0Iid3+RdB", "DelegateChooseMapUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../utils3/EvName3"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.numLabel = null;
e.content = null;
e.itemTemplate = null;
e.type = 3;
e.taskId = 5;
e.groupId = 0;
e.max = 0;
e.max1 = 0;
e.curNum = 0;
e._num = 0;
e._multiType = 1;
e._counter = 0;
e._tweenCtrl = null;
e._addTween = null;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/DelegateChooseMapUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("title").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
this.content = this.getPathByNode("sv/view/content");
this.itemTemplate = this.getPathByNode("sv/view/content/item");
this.itemTemplate.removeFromParent(!1);
var e = this.getPathByNode("subBtn"), o = this.getPathByNode("addBtn"), i = this.getPathByNode("maxBtn"), s = this.getPathByNode("okBtn");
this.addButtonListen(i, this, this.onClickNumCh, 2);
this.addButtonListen(s, this, this.onClickConfirm);
var n = this;
this.addTouchEvent(o, function() {
n.changeNum(1);
});
this.addTouchEvent(e, function() {
n.changeNum(-1);
});
};
e.prototype.setData = function(t, e, o, i, s) {
this.type = t;
this.taskId = e;
this.groupId = o;
this.max1 = i;
this.curNum = s;
var n = 0;
this.title.string = c.getText("trname" + o);
var r = a.getTable("treasure_map");
for (var l in r) if (r[l].itemgroup == o) {
var h = p.RoleBaseInfo.getItemNum(r[l].item), u = cc.instantiate(this.itemTemplate);
this.content.addChild(u);
var d = a.getItem(r[l].item, "item");
u.getChildByName("name").getComponent(cc.Label).string = c.getText(d.Name);
u.getChildByName("num").getComponent(cc.Label).string = "" + h;
(n <= 0 || h < n) && (n = h);
}
this.max = n;
this.numCh(this.curNum);
};
e.prototype.addTouchEvent = function(t, e) {
var o = this;
t.on(cc.Node.EventType.TOUCH_START, function() {
o._resetCounter();
e();
o._addTween = cc.tween(o.node).delay(.6).call(function() {
var t = cc.tween().call(e).delay(.1);
o._tweenCtrl = cc.tween(o.node).repeatForever(t).start();
}).start();
}, this);
t.on(cc.Node.EventType.TOUCH_CANCEL, function() {
o._resetCounter();
}, this);
t.on(cc.Node.EventType.TOUCH_END, function() {
o._resetCounter();
}, this);
};
e.prototype.changeNum = function(t) {
var e = this._num;
e += t * (1 == this._multiType ? 1 : 10);
if (1 == this._multiType) {
this._counter++;
if (this._counter >= 10) {
this._counter = 0;
this._multiType = 2;
}
} else e = 10 * (t > 0 ? Math.floor(e / 10) : Math.ceil(e / 10));
var o = !1;
if (e < 1) {
e = 1;
o = !0;
} else if (e > this.max1) {
e = this.max1;
o = !0;
this._tweenCtrl || u.default.show(c.getText(6000388));
} else if (e > this.max) {
e = this.max;
o = !0;
}
this.numCh(e);
o && this._resetCounter();
};
e.prototype._clearTween = function() {
if (this._tweenCtrl) {
this._tweenCtrl.stop();
this._tweenCtrl = null;
}
if (this._addTween) {
this._addTween.stop();
this._addTween = null;
}
};
e.prototype._resetCounter = function() {
this._multiType = 1;
this._counter = 0;
this._clearTween();
};
e.prototype.numCh = function(t) {
if (this._num != t) {
this._num = t;
this.numLabel.string = "" + this._num;
}
};
e.prototype.onClickNumCh = function(t) {
var e = t.node.tag1, o = this._num, i = Math.min(this.max, this.max1);
switch (e) {
case 0:
o--;
break;

case 1:
o++;
break;

case 2:
o = i;
}
o < 1 ? o = 1 : o > i && (o = i);
this.numCh(o);
};
e.prototype.onClickConfirm = function() {
if (this._num > this.max1) u.default.show(c.getText(6000388)); else {
l.MessageCenter.dispatch(d.EvName3.DELEGATE_SET_TASK, {
data: [ this.type, this.taskId, this.groupId ],
itemNum: this._num
});
h.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
return n([ g ], e);
}(r.UIComponent);
o.default = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../utils3/EvName3": "EvName3"
} ],