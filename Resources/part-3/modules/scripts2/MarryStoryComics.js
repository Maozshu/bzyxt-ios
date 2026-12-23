MarryStoryComics: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8c6a3s786JCTqJd9WmZZnZl", "MarryStoryComics");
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
o.MarryStoryComics = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.currentIndex = 0;
e.sp = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = cc.view.getVisibleSize(), o = new cc.Node(), i = o.addComponent(cc.Graphics);
i.lineWidth = 0;
i.fillColor = cc.color(0, 0, 0);
i.rect(.5 * -e.width, .5 * -e.height, e.width, e.height);
i.fill();
this.node.addChild(o);
this.sp = new cc.Node("sp");
this.sp.setAnchorPoint(cc.v2(.5, .5));
this.sp.addComponent(cc.Sprite);
this.node.addChild(this.sp);
};
e.prototype.start = function() {
this.setSpriteFrame(this.sp, this.data.pnaAy[this.currentIndex]);
cc.tween(this.sp).delay(1).call(this.nextComics.bind(this)).start();
cc.tween(this.sp).delay(1).to(1, {
opacity: 0
}, {
easing: "fade"
}).start();
};
e.prototype.nextComics = function() {
this.currentIndex++;
if (this.currentIndex < this.data.pnaAy.length) {
this.setSpriteFrame(this.sp, this.data.pnaAy[this.currentIndex]);
this.sp.opacity = 255;
cc.tween(this.sp).delay(1).call(this.nextComics.bind(this)).start();
cc.tween(this.sp).delay(1).to(1, {
opacity: 0
}, {
easing: "fade"
}).start();
} else this.endActionCallBack();
};
e.prototype.endActionCallBack = function() {
this.data.callBack && this.data.callBack();
r.PopUpMgr.removePopUp(this.node);
};
return n([ c ], e);
}(a.UIComponent);
o.MarryStoryComics = l;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],