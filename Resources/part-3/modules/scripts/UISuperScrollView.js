UISuperScrollView: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4ec8cdCIgNDBbkG3JjNORFa", "UISuperScrollView");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var a = t("./UISuperLayout"), s = cc._decorator, l = s.ccclass, c = s.property, p = s.menu, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.headerOutOffset = 200;
e.headerMultiple = 2;
e.footerOutOffset = 200;
e.footerMultiple = 2;
e.pullDownEvents = [];
e.pullUpEvents = [];
e.isMoveHeader = !1;
e.isMoveFooter = !1;
e.isLockHeader = !1;
e.isLockFooter = !1;
e.headerProgress = 0;
e.footerProgress = 0;
e._layout = null;
return e;
}
Object.defineProperty(e.prototype, "view", {
get: function() {
return this._view;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "autoScrolling", {
get: function() {
return this._autoScrolling;
},
set: function(t) {
this._autoScrolling = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "layout", {
get: function() {
null == this._layout && (this._layout = this.content.getComponent(a.default));
return this._layout;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isHeader", {
get: function() {
var t, e, o, i;
if (this.layout.headerToFooter) {
if (null === (t = this.layout) || void 0 === t ? void 0 : t.header) return 0 == (null === (e = this.layout) || void 0 === e ? void 0 : e.header.index);
} else if (null === (o = this.layout) || void 0 === o ? void 0 : o.footer) return (null === (i = this.layout) || void 0 === i ? void 0 : i.footer.index) == this.layout.maxItemTotal - 1;
return !0;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isFooter", {
get: function() {
var t, e, o;
if (this.layout.headerToFooter) {
if (null === (t = this.layout) || void 0 === t ? void 0 : t.footer) return this.layout.footer.index == this.layout.maxItemTotal - 1;
} else if (null === (e = this.layout) || void 0 === e ? void 0 : e.header) return 0 == (null === (o = this.layout) || void 0 === o ? void 0 : o.header.index);
return !0;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isCalculPull", {
get: function() {
return this.pullDownEvents.length > 0 || this.pullUpEvents.length > 0;
},
enumerable: !1,
configurable: !0
});
e.prototype.calculateBoundary = function() {
this._calculateBoundary();
};
e.prototype.getHowMuchOutOfBoundary = function(t) {
return this._getHowMuchOutOfBoundary(t);
};
e.prototype.onLoad = function() {
this.node.on(cc.Node.EventType.SIZE_CHANGED, this.onChangeSize, this);
};
e.prototype.onDestroy = function() {
this.node.off(cc.Node.EventType.SIZE_CHANGED, this.onChangeSize, this);
};
e.prototype.onChangeSize = function() {
var t = this.view.getComponent(cc.Widget);
t && t.updateAlignment();
};
e.prototype.release = function() {
this.isMoveHeader = !1;
this.isMoveFooter = !1;
if (this.isLockHeader || this.isLockFooter) {
var t = this.getHowMuchOutOfBoundary(), e = this.vertical ? t.y : -t.x, o = !0;
if (0 == e || this.isLockHeader && e < 0 || this.isLockFooter && e > 0) {
this.clearProgress();
o = !1;
}
this.isLockHeader = !1;
this.isLockFooter = !1;
if (o) {
this._outOfBoundaryAmountDirty = !0;
this._processInertiaScroll();
}
} else this.clearProgress();
};
e.prototype.reset = function() {
this._outOfBoundaryAmountDirty = !0;
this.getHowMuchOutOfBoundary().fuzzyEquals(cc.v2(0, 0), 1e-4) || this._processInertiaScroll();
};
e.prototype._onTouchMoved = function(e, o) {
t.prototype._onTouchMoved.call(this, e, o);
if (this.isCalculPull) {
var i = this.getHowMuchOutOfBoundary(), n = this.vertical ? i.y : -i.x;
if (n > 0 && this.isHeader && !this.isLockHeader && !this.isLockFooter) {
this.headerProgress = n < 1e-4 ? 0 : n / this.headerOutOffset;
this.isMoveHeader = this.headerProgress >= this.headerMultiple;
this.emitPullDownEvent({
action: !1,
progress: this.headerProgress,
progressStage: this.isMoveHeader ? "wait" : "touch"
});
this.emitPullUpEvent({
action: !1,
progress: 0,
progressStage: "release"
});
} else if (n < 0 && this.isFooter && !this.isLockFooter && !this.isLockHeader) {
this.footerProgress = -n < 1e-4 ? 0 : -n / this.footerOutOffset;
this.isMoveFooter = this.footerProgress >= this.footerMultiple;
this.emitPullUpEvent({
action: !1,
progress: this.footerProgress,
progressStage: this.isMoveFooter ? "wait" : "touch"
});
this.emitPullDownEvent({
action: !1,
progress: 0,
progressStage: "release"
});
}
}
};
e.prototype.hasNestedViewGroup = function(t, e) {
if (t.eventPhase === cc.Event.CAPTURING_PHASE && t.touch) {
var o = t.touch.getDelta();
if (e) for (var i = 0; i < e.length; ++i) {
var n = e[i];
if (n) {
if (this.node === n && 0 === o.y) return !1;
if (n.getComponent(cc.ViewGroup)) return !1;
}
}
return !0;
}
};
e.prototype._dispatchEvent = function(e) {
t.prototype._dispatchEvent.call(this, e);
"scroll-ended" == e && (this.layout.scrollToHeaderOrFooter = !1);
};
e.prototype._getContentTopBoundary = function() {
var t, e = this.view.getContentSize(), o = 0;
o = (null === (t = this.layout) || void 0 === t ? void 0 : t.header) && this.layout.getReallySize().height > e.height ? this.layout.topBoundary : this._getContentBottomBoundary() + e.height;
this.isHeader && this.isLockHeader && (o += this.headerOutOffset);
return o;
};
e.prototype._getContentBottomBoundary = function() {
var t, e = this.view.getContentSize(), o = 0;
o = (null === (t = this.layout) || void 0 === t ? void 0 : t.footer) && this.layout.getReallySize().height > e.height ? this.layout.bottomBoundary : this.layout.node.y - this.layout.node.getAnchorPoint().y * e.height;
this.isFooter && this.isLockFooter && (o -= this.footerOutOffset);
return o;
};
e.prototype._getContentLeftBoundary = function() {
var t, e = this.view.getContentSize(), o = 0;
o = (null === (t = this.layout) || void 0 === t ? void 0 : t.header) && this.layout.getReallySize().width > e.width ? this.layout.leftBoundary : this.layout.node.x - this.layout.node.getAnchorPoint().x * e.width;
this.isHeader && this.isLockHeader && (o -= this.headerOutOffset);
return o;
};
e.prototype._getContentRightBoundary = function() {
var t, e = this.view.getContentSize(), o = 0;
o = (null === (t = this.layout) || void 0 === t ? void 0 : t.footer) && this.layout.getReallySize().width > e.width ? this.layout.rightBoundary : this._getContentLeftBoundary() + e.width;
this.isFooter && this.isLockFooter && (o += this.footerOutOffset);
return o;
};
e.prototype._startAutoScroll = function(e, o, i) {
if (this.isCalculPull) if (this.isMoveHeader && !this.isLockHeader) {
this.isLockHeader = !0;
this.vertical && (e.y -= this.headerOutOffset);
this.horizontal && (e.x += this.headerOutOffset);
this.emitPullDownEvent({
action: !0,
progress: this.headerProgress,
progressStage: "lock"
});
} else if (this.isMoveFooter && !this.isLockFooter) {
this.isLockFooter = !0;
this.vertical && (e.y += this.footerOutOffset);
this.horizontal && (e.x -= this.footerOutOffset);
this.emitPullUpEvent({
action: !0,
progress: this.footerProgress,
progressStage: "lock"
});
}
t.prototype._startAutoScroll.call(this, e, o, i);
};
e.prototype._updateScrollBar = function(e) {
t.prototype._updateScrollBar.call(this, e);
if (this.isCalculPull && !this._autoScrollBraking && this.autoScrolling) {
var o = this.vertical ? e.y : -e.x;
if (o > 0) {
var i = o < 1e-4 ? 0 : o / this.headerOutOffset, n = void 0;
if (this.isLockHeader) {
this.headerProgress = 1 == this.headerProgress ? this.headerProgress : Math.max(i, 1);
n = "lock";
} else {
this.headerProgress = i < this.headerProgress ? i : this.headerProgress;
n = "release";
}
this.emitPullDownEvent({
action: !1,
progress: this.headerProgress,
progressStage: n
});
} else if (o < 0) {
i = -o < 1e-4 ? 0 : -o / this.footerOutOffset, n = void 0;
if (this.isLockFooter) {
this.footerProgress = 1 == this.footerProgress ? this.footerProgress : Math.max(i, 1);
n = "lock";
} else {
this.footerProgress = i < this.footerProgress ? i : this.footerProgress;
n = "release";
}
this.emitPullUpEvent({
action: !1,
progress: this.footerProgress,
progressStage: n
});
} else 0 == o && (this.isLockHeader || this.isLockFooter || this.clearProgress());
}
};
e.prototype.clearProgress = function() {
this.headerProgress = 0;
this.footerProgress = 0;
this.emitPullDownEvent({
action: !1,
progress: 0,
progressStage: "release"
});
this.emitPullUpEvent({
action: !1,
progress: 0,
progressStage: "release"
});
};
e.prototype.emitPullDownEvent = function(t) {
cc.Component.EventHandler.emitEvents(this.pullDownEvents, this, t);
};
e.prototype.emitPullUpEvent = function(t) {
cc.Component.EventHandler.emitEvents(this.pullUpEvents, this, t);
};
r([ c({
displayName: "顶部偏移量",
tooltip: "下拉时超过此偏移会发送下拉事件"
}) ], e.prototype, "headerOutOffset", void 0);
r([ c({
displayName: "满足触发Header的倍数"
}) ], e.prototype, "headerMultiple", void 0);
r([ c({
displayName: "底部偏移量",
tooltip: "上拉时超过此偏移会发送上拉事件"
}) ], e.prototype, "footerOutOffset", void 0);
r([ c({
displayName: "满足触发Footer的倍数"
}) ], e.prototype, "footerMultiple", void 0);
r([ c({
type: cc.Component.EventHandler,
displayName: "下拉事件"
}) ], e.prototype, "pullDownEvents", void 0);
r([ c({
type: cc.Component.EventHandler,
displayName: "上拉事件"
}) ], e.prototype, "pullUpEvents", void 0);
return r([ l, p("UISpuerScrollView") ], e);
}(cc.ScrollView);
o.default = h;
cc._RF.pop();
}, {
"./UISuperLayout": "UISuperLayout"
} ],