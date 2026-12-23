FlipGrid: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "186c6wcaw5BFJG8w84aVpat", "FlipGrid");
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
o.FlipGrid = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sprite1 = null;
e.spriteIcon = null;
e.numLabel = null;
e.isFlip = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sprite1 = this.getPathByNode("Item");
this.sprite1.active = !0;
this.spriteIcon = this.getPathByNode("Icon");
this.numLabel = this.getPathByNode("Label");
this.numLabel.getComponent(cc.Label).string = "";
};
e.prototype.setCard = function(t) {
this.spriteIcon.active = !0;
this.setSpriteFrameName(this.spriteIcon, "icon_item", t, null, cc.assetManager.getBundle("item"));
};
e.prototype.closeCard = function() {
this.isFlip = !1;
this.sprite1.active = !0;
this.setSpriteFrameName(this.node, "cell/cell", "cell1", null, cc.assetManager.getBundle("active"));
};
e.prototype.changeSp = function(t) {
this.setSpriteFrameName(this.node, "cell/cell", t, null, cc.assetManager.getBundle("active"));
};
e.prototype.setNum = function(t) {
this.numLabel.getComponent(cc.Label).string = t;
};
e.prototype.changeFlip = function(t) {
this.node.getComponent(cc.Button).interactable = t;
};
e.prototype.showCard = function(t) {
this.isFlip = !0;
this.sprite1.active = !1;
this.spriteIcon.active = !0;
this.setCard(t);
};
e.prototype.flipCard = function(t, e) {
var o = this;
if (!this.isFlip) {
this.isFlip = !0;
cc.tween(this.node).to(.3, {
eulerAngles: cc.v3(0, -90, 0),
scaleX: 0
}).call(function() {
if (t) {
var e = a.getItem(parseInt(t[0]), "item");
o.showCard(e.icon_item);
o.setNum(t[1]);
}
}, this).to(.3, {
eulerAngles: cc.v3(0, 0, 0),
scaleX: 1
}).call(function() {
1 == e ? o.changeSp("cell2") : o.changeSp("cell1");
}, this).start();
}
};
e.prototype.moveAction = function(t, e) {
cc.tween(this.node).delay(.5).to(.3, {
position: cc.v3(0, 0, 0)
}).delay(.3).to(.3, {
position: cc.v3(t)
}).call(function() {
e && e();
}).start();
};
return n([ p ], e);
}(r.UIComponent));
o.FlipGrid = l;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],