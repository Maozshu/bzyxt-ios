MultiPlantUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f92bHWjVVGQ4KG4iF0+nr3", "MultiPlantUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/HomePlantModel"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.numLabel = null;
e.sId = 0;
e._tCtrl = null;
e._curTag = 0;
e._num = 1;
e._max = 0;
e._startT = 0;
e.prefabName = "cultivationUI/MultiPlantUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
var e = this.getPathByNode("upBtn");
this.addClickEvent(e, 1);
e = this.getPathByNode("downBtn");
this.addClickEvent(e, 2);
e = this.getPathByNode("tenBtn");
this.addButtonListen(e, this, this.onClickTen);
e = this.getPathByNode("maxBtn");
this.addButtonListen(e, this, this.onClickMax);
e = this.getPathByNode("yesBtn");
this.addButtonListen(e, this, this.onClickChoice, 0);
e = this.getPathByNode("noBtn");
this.addButtonListen(e, this, this.onClickChoice, 1);
};
e.prototype.start = function() {
this.numLabel.string = "" + this._num;
var t = l.getItem(this.sId, "item");
this.getPathByNode("des").getComponent(cc.Label).string = p.getText(6011433).replace(/\[1\]/, "" + this._max).replace(/\[2\]/, p.getText(t.Name));
};
e.prototype.setData = function(t) {
this.sId = t;
this._max = c.HomePlantModel.getEmptyLand();
var e = h.RoleBaseInfo.getItemNum(Number(this.sId));
e < this._max && (this._max = e);
};
e.prototype.addClickEvent = function(t, e) {
var o = this;
t.tag1 = e;
t.on(cc.Node.EventType.TOUCH_START, function(t) {
o._startT = Date.now();
o._curTag = t.currentTarget.tag1;
o._tCtrl = cc.tween(o.numLabel).delay(.1).call(o.numCh.bind(o)).union().repeatForever().start();
}, this);
t.on(cc.Node.EventType.TOUCH_CANCEL, function() {
o._curTag = 0;
o._tCtrl && o._tCtrl.stop();
o._tCtrl = null;
}, this);
t.on(cc.Node.EventType.TOUCH_END, function() {
Date.now() - o._startT < 100 && o.numCh();
o._curTag = 0;
o._tCtrl && o._tCtrl.stop();
o._tCtrl = null;
}, this);
};
e.prototype.numCh = function() {
var t = Date.now() - this._startT;
if (!(t > 100 && t < 500)) {
var e = this._num;
switch (this._curTag) {
case 1:
e++;
break;

case 2:
e--;
break;

case 3:
e += 10;
}
e > this._max ? e = this._max : e < 0 && (e = 0);
this._num = e;
this.numLabel.string = "" + this._num;
}
};
e.prototype.numMax = function() {
this._num = this._max;
this.numLabel.string = "" + this._num;
};
e.prototype.onClickTen = function() {
this._curTag = 3;
this.numCh();
};
e.prototype.onClickMax = function() {
this.numMax();
};
e.prototype.onClickChoice = function(t) {
0 == t.node.tag1 && c.HomePlantModel.reqMultiPlanting(this.sId, this._num);
r.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(a.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],