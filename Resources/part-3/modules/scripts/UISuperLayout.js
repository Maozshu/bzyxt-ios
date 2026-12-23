UISuperLayout: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73e87CoOKVCRIApKPA35nGt", "UISuperLayout");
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
}, a = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
}, l = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
}, c = this && this.__spread || function() {
for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(l(arguments[e]));
return t;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UISuperDirection = o.UISuperAxis = o.UIChangeBrotherEvnet = void 0;
var p, h, u = t("./UISuperScrollView"), f = t("./UISuperItem"), d = cc._decorator, g = d.ccclass, m = d.property, y = d.menu;
o.UIChangeBrotherEvnet = "UIChangeBrotherEvnet";
(function(t) {
t[t.HORIZONTAL = 0] = "HORIZONTAL";
t[t.VERTICAL = 1] = "VERTICAL";
})(p = o.UISuperAxis || (o.UISuperAxis = {}));
(function(t) {
t[t.HEADER_TO_FOOTER = 0] = "HEADER_TO_FOOTER";
t[t.FOOTER_TO_HEADER = 1] = "FOOTER_TO_HEADER";
})(h = o.UISuperDirection || (o.UISuperDirection = {}));
var v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.startAxis = p.VERTICAL;
e.direction = h.HEADER_TO_FOOTER;
e.paddingTop = 0;
e.paddingBottom = 0;
e.paddingLeft = 0;
e.paddingRight = 0;
e.spacing = cc.Vec2.ZERO;
e.column = 2;
e.multiple = 2;
e.prefab = null;
e.headerLoop = !1;
e.footerLoop = !1;
e.affectedByScale = !0;
e.refreshItemEvents = [];
e.outFrameHide = !1;
e._isinited = !1;
e._maxPrefabTotal = 0;
e._children = [];
e._scrollView = null;
e._maxItemTotal = 0;
e._prevLayoutPosition = cc.Vec2.ZERO;
e.scrollToHeaderOrFooter = !1;
e._maxPrefabPageTotal = 0;
e.stopGenerator = !1;
e._checkedEndIdx = 0;
return e;
}
Object.defineProperty(e.prototype, "layoutDirection", {
get: function() {
var t = cc.Vec2.ZERO;
this.vertical ? t.y = this.node.y - this._prevLayoutPosition.y : t.x = this.node.x - this._prevLayoutPosition.x;
this._prevLayoutPosition = this.node.getPosition();
return t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isScrollToFooter", {
get: function() {
return this.vertical ? this.layoutDirection.y < 0 : this.layoutDirection.x > 0;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "checkedEndIdx", {
get: function() {
return this._checkedEndIdx <= 0 ? this._maxItemTotal - 1 : this._checkedEndIdx;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "children", {
get: function() {
return this._children;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "maxItemTotal", {
get: function() {
return this._maxItemTotal;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "maxPrefabTotal", {
get: function() {
return this._maxPrefabTotal;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "viewSize", {
get: function() {
return this.scrollView.view.getContentSize();
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "vertical", {
get: function() {
return this.startAxis == p.VERTICAL;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "horizontal", {
get: function() {
return this.startAxis == p.HORIZONTAL;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "headerToFooter", {
get: function() {
return this.direction == h.HEADER_TO_FOOTER;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "footerToHeader", {
get: function() {
return this.direction == h.FOOTER_TO_HEADER;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "spacingWidth", {
get: function() {
return this.spacing.x * (this.column - 1);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "spacingHeight", {
get: function() {
return this.spacing.y * (this.column - 1);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "accommodWidth", {
get: function() {
return this.viewSize.width - this.paddingLeft - this.paddingRight;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "accommodHeight", {
get: function() {
return this.viewSize.height - this.paddingTop - this.paddingBottom;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "scrollView", {
get: function() {
this._scrollView || (this._scrollView = this.node.parent.parent.getComponent(u.default));
return this._scrollView;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "header", {
get: function() {
return this._children[0];
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "footer", {
get: function() {
return this._children[this._children.length - 1];
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "topBoundary", {
get: function() {
return this.headerToFooter ? this.headerBoundaryY + this.paddingTop : this.footerBoundaryY + this.paddingTop;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "bottomBoundary", {
get: function() {
return this.headerToFooter ? this.footerBoundaryY - this.paddingBottom : this.headerBoundaryY - this.paddingBottom;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "leftBoundary", {
get: function() {
return this.headerToFooter ? this.headerBoundaryX - this.paddingLeft : this.footerBoundaryX - this.paddingLeft;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "rightBoundary", {
get: function() {
return this.headerToFooter ? this.footerBoundaryX + this.paddingRight : this.headerBoundaryX + this.paddingRight;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "headerBoundaryX", {
get: function() {
return this.headerToFooter ? this.node.x + this.header.x - this.header.anchorX * this.getScaleWidth(this.header) : this.node.x + this.header.x + (1 - this.header.anchorX) * this.getScaleWidth(this.header);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "headerBoundaryY", {
get: function() {
return this.headerToFooter ? this.node.y + this.header.y + (1 - this.header.anchorY) * this.getScaleHeight(this.header) : this.node.y + this.header.y - this.header.anchorY * this.getScaleHeight(this.header);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "footerBoundaryX", {
get: function() {
return this.headerToFooter ? this.node.x + this.footer.x + (1 - this.footer.anchorX) * this.getScaleWidth(this.footer) : this.node.x + this.footer.x - this.footer.anchorX * this.getScaleWidth(this.footer);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "footerBoundaryY", {
get: function() {
return this.headerToFooter ? this.node.y + this.footer.y - this.footer.anchorY * this.getScaleHeight(this.footer) : this.node.y + this.footer.y + (1 - this.footer.anchorY) * this.getScaleHeight(this.footer);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isNormalSize", {
get: function() {
return this.node.getContentSize().equals(this.viewSize);
},
enumerable: !1,
configurable: !0
});
e.prototype.getContentSize = function() {
var t = this.getReallySize(), e = this.scrollView.view.getContentSize();
t.height < e.height && (t.height = e.height);
t.width < e.width && (t.width = e.width);
return t;
};
e.prototype.getReallySize = function() {
if (0 == this.node.childrenCount) return this.viewSize;
var t = cc.Size.ZERO;
if (this.headerToFooter) {
t.width = this.footerBoundaryX + -this.headerBoundaryX + this.paddingLeft + this.paddingRight;
t.height = this.headerBoundaryY + -this.footerBoundaryY + this.paddingTop + this.paddingBottom;
} else {
t.width = this.headerBoundaryX + -this.footerBoundaryX + this.paddingLeft + this.paddingRight;
t.height = this.footerBoundaryY + -this.headerBoundaryY + this.paddingTop + this.paddingBottom;
}
return t;
};
e.prototype.resetScrollView = function() {
this.scrollView.reset();
};
e.prototype.getUsedScaleValue = function(t) {
return this.affectedByScale ? Math.abs(t) : 1;
};
e.prototype.total = function(t) {
return a(this, void 0, void 0, function() {
return s(this, function(e) {
switch (e.label) {
case 0:
this.removeAllChilds();
this._checkedEndIdx = 0;
this.scrollView.stopAutoScroll();
this.vertical && this.scrollToTop();
this.scrollView.release();
this.initlized();
this.stopGenerator = !0;
return [ 4, this.createItemOnePage(t) ];

case 1:
e.sent();
this._maxItemTotal = t;
return [ 2 ];
}
});
});
};
e.prototype.changetotal = function(t) {
return a(this, void 0, void 0, function() {
var e, o;
return s(this, function(i) {
switch (i.label) {
case 0:
this._checkedEndIdx = 0;
this.scrollView.stopAutoScroll();
this.scrollView.release();
this.stopGenerator = !0;
return [ 4, this.asyncCreateItem1(t) ];

case 1:
i.sent();
e = this.getDataOffset(t);
o = this.getReallyOffset(e);
this.refreshItems(t, o);
this._maxItemTotal = t;
return [ 2 ];
}
});
});
};
e.prototype.childrenByIndex = function(t) {
for (var e = 0; e < this._children.length; e++) {
var o = this._children[e];
if (o.index == t) return o;
}
return null;
};
e.prototype.getBrotherNode = function(t) {
var e = this.getSiblingIndex(t) - 1;
return this._children[e];
};
e.prototype.isGroupHeader = function(t) {
var e = this.getGroupHeader(t), o = this.vertical ? cc.v2(e.x, 0) : cc.v2(0, e.y);
return (this.vertical ? cc.v2(t.x, 0) : cc.v2(0, t.y)).fuzzyEquals(o, 1e-4);
};
e.prototype.isGroupFooter = function(t) {
var e = this.getGroupFooter(t), o = this.vertical ? cc.v2(e.x, 0) : cc.v2(0, e.y);
return (this.vertical ? cc.v2(t.x, 0) : cc.v2(0, t.y)).fuzzyEquals(o, 1e-4);
};
e.prototype.getGroupHeader = function(t) {
var e = cc.Vec2.ZERO;
if (!t) return e;
if (this.vertical) if (this.headerToFooter) {
e.x = t.anchorX * this.getScaleWidth(t) + this.paddingLeft * t.scaleX - this.node.anchorX * this.viewSize.width * t.scaleX;
e.y = (1 - t.anchorY) * -this.getScaleHeight(t) - this.paddingTop + (1 - this.node.anchorY) * this.viewSize.height;
} else {
e.x = t.anchorX * this.getScaleWidth(t) + this.paddingLeft - this.node.anchorX * this.viewSize.width;
e.y = t.anchorY * this.getScaleHeight(t) + this.paddingBottom - this.node.anchorY * this.viewSize.height;
} else if (this.headerToFooter) {
e.x = t.anchorX * this.getScaleWidth(t) + this.paddingLeft - this.node.anchorX * this.viewSize.width;
e.y = (1 - t.anchorY) * -t.height - this.paddingTop + (1 - this.node.anchorY) * this.viewSize.height;
} else {
e.x = this.accommodWidth * this.node.anchorX - this.getScaleWidth(t) * (1 - t.anchorX);
e.y = (1 - t.anchorY) * -t.height - this.paddingTop + (1 - this.node.anchorY) * this.viewSize.height;
}
return e;
};
e.prototype.getGroupFooter = function(t) {
var e = cc.Vec2.ZERO;
if (!t) return e;
if (this.vertical) {
e.x = (this.accommodWidth + this.paddingLeft) * this.node.anchorX - (this.getScaleWidth(t) * (1 - t.anchorX) + this.node.anchorX * this.paddingRight);
e.y = t.y;
} else {
e.x = t.x;
e.y = -((this.accommodHeight + this.paddingTop) * this.node.anchorY - this.getScaleHeight(t) * t.anchorY) + (1 - t.anchorY) * this.paddingBottom;
}
return e;
};
e.prototype.getGroupRightX = function(t, e) {
return t && e ? e.x + this.getScaleWidth(e) * (1 - e.anchorX) + this.getScaleWidth(t) * t.anchorX + this.spacing.x : this.getGroupHeader(t).x;
};
e.prototype.getGroupLeftX = function(t, e) {
return t && e ? e.x - this.getScaleWidth(e) * e.anchorX - this.getScaleWidth(t) * (1 - t.anchorX) - this.spacing.x : this.getGroupFooter(t).x;
};
e.prototype.getGroupBottomY = function(t, e) {
return e.y - this.getScaleHeight(e) * e.anchorY - this.getScaleHeight(t) * (1 - t.anchorY) - this.spacing.y;
};
e.prototype.getGroupTopY = function(t, e) {
return e.y + this.getScaleHeight(e) * (1 - e.anchorY) + this.getScaleHeight(t) * t.anchorY + this.spacing.y;
};
e.prototype.isOutOfBoundaryHeader = function(t, e) {
void 0 === e && (e = 1.5);
var o = t.width * this.getUsedScaleValue(t.scaleX) * e, i = -t.height * this.getUsedScaleValue(t.scaleY) * e;
return this.scrollView.getHowMuchOutOfBoundary(cc.v2(o, i));
};
e.prototype.isOutOfBoundaryFooter = function(t, e) {
void 0 === e && (e = 1.5);
var o = -t.width * this.getUsedScaleValue(t.scaleX) * e, i = t.height * this.getUsedScaleValue(t.scaleY) * e;
return this.scrollView.getHowMuchOutOfBoundary(cc.v2(o, i));
};
e.prototype.scrollToTop = function(t, e) {
this.scrollToHeaderOrFooter = t > 0;
this.scrollView.stopAutoScroll();
this.headerToFooter ? this.vertical ? this.scrollView.scrollToTop(t, e) : this.scrollView.scrollToLeft(t, e) : this.vertical ? this.scrollView.scrollToBottom(t, e) : this.scrollView.scrollToRight(t, e);
};
e.prototype.scrollToHeader = function(t, e) {
this.scrollToHeaderOrFooter = t > 0;
this.scrollView.stopAutoScroll();
this.resetToHeader();
this.headerToFooter ? this.vertical ? this.scrollView.scrollToTop(t, e) : this.scrollView.scrollToLeft(t, e) : this.vertical ? this.scrollView.scrollToBottom(t, e) : this.scrollView.scrollToRight(t, e);
};
e.prototype.scrollToFooter = function(t, e) {
this.scrollToHeaderOrFooter = t > 0;
this.scrollView.stopAutoScroll();
this.resetToFooter();
this.headerToFooter ? this.vertical ? this.scrollView.scrollToBottom(t, e) : this.scrollView.scrollToRight(t, e) : this.vertical ? this.scrollView.scrollToTop(t, e) : this.scrollView.scrollToLeft(t, e);
};
e.prototype.notifyRefreshItem = function(t) {
t && t.hasOwnProperty("index") && cc.Component.EventHandler.emitEvents(this.refreshItemEvents, t, t.index);
};
e.prototype.getSiblingIndex = function(t) {
return this._children.indexOf(t);
};
e.prototype.setSiblingIndex = function(t, e) {
e = -1 !== e ? e : this._children.length - 1;
var i = this._children.indexOf(t);
if (e !== i) {
this._children.splice(i, 1);
e < this._children.length ? this._children.splice(e, 0, t) : this._children.push(t);
this.node.emit(o.UIChangeBrotherEvnet);
}
};
e.prototype.onLoad = function() {
var t = this.scrollView.view.getComponent(cc.Widget);
t && t.updateAlignment();
this.initlized();
};
e.prototype.update = function() {
var t = this.viewSize.height, e = Math.ceil(t / (this.prefab.height + this.spacing.y));
if (this.children.length > e) {
var o = t * (1 - this.node.anchorY) + this.node.y, i = Math.floor((o - (1 - this.node.parent.anchorY) * t) / (this.prefab.height + this.spacing.y)), n = i + e;
n < this._maxItemTotal && this._checkedEndIdx < n && (this._checkedEndIdx = n);
if (!this.outFrameHide) return;
for (var r = 0; r < this._maxItemTotal; r++) {
var a = this.childrenByIndex(r);
if (a) {
var s = r >= i && r <= n ? 255 : 0;
a.opacity != s && (a.opacity = s);
}
}
}
};
e.prototype.initlized = function() {
if (!this._isinited) {
this.node.anchorX = .5;
this.node.anchorY = .5;
this.node.setContentSize(this.viewSize);
this.node.getContentSize = this.getContentSize.bind(this);
this.node.setPosition(cc.Vec2.ZERO);
this.column = this.column < 1 ? 1 : this.column;
this.node.on(cc.Node.EventType.POSITION_CHANGED, this.onChangePosition, this);
this.scrollView.view.on(cc.Node.EventType.SIZE_CHANGED, this.resetItemSize, this);
this._isinited = !0;
}
};
e.prototype.onDestroy = function() {
this.node.off(cc.Node.EventType.POSITION_CHANGED, this.onChangePosition, this);
this.scrollView.view.off(cc.Node.EventType.SIZE_CHANGED, this.resetItemSize, this);
};
e.prototype.onChangePosition = function() {
var t = this.isScrollToFooter;
this.headerToFooter ? t ? this.footerToHeaderWatchChilds(t) : this.headerToFooterWatchChilds(t) : t ? this.headerToFooterWatchChilds(t) : this.footerToHeaderWatchChilds(t);
(this.vertical && 0 == this.node.y || this.horizontal && 0 == this.node.x) && this.header && this.header.setPosition(this.getGroupHeader(this.header));
};
e.prototype.resetItemSize = function() {
if (this.header) {
for (var t = 0; t < this.children.length; t++) this.children[t].saveOriginSize();
var e = this.getGroupHeader(this.header);
this.vertical ? this.header.x = e.x : this.header.y = e.y;
}
for (t = 0; t < this.children.length; t++) this.children[t].emit(cc.Node.EventType.POSITION_CHANGED);
};
e.prototype.getScaleWidth = function(t) {
return t.width * this.getUsedScaleValue(t.scaleX);
};
e.prototype.getScaleHeight = function(t) {
return t.height * this.getUsedScaleValue(t.scaleY);
};
e.prototype.getTempChildren = function() {
for (var t = [], e = 0; e < this._children.length; e++) {
var o = this._children[e];
t.push(o);
}
return t;
};
e.prototype.headerToFooterWatchChilds = function(t) {
for (var e = this.getTempChildren(), o = 0; o < e.length; o++) e[o].watchSelf(t);
};
e.prototype.footerToHeaderWatchChilds = function(t) {
for (var e = this.getTempChildren(), o = e.length - 1; o >= 0; o--) e[o].watchSelf(t);
};
e.prototype.getDataOffset = function(t) {
if (this.footer && this.footer.index + 1 >= t) {
var e = this.footer.index + 1 - t;
return 0 == e ? 0 : -e;
}
return 0 == this._maxItemTotal || t < this._maxItemTotal || this._maxItemTotal < this._maxPrefabTotal ? 0 : this.isGroupFooter(this.footer) ? 0 : t - this._maxItemTotal;
};
e.prototype.getReallyOffset = function(t) {
if (!this.header) return 0;
if (t > 0) {
for (var e = 0; e < t; e++) {
if (this.isGroupFooter(this.footer)) return e;
var o = this.header.getPosition();
if (this.vertical) if (this.isGroupFooter(this.header)) {
this.headerToFooter ? o.y = this.getGroupBottomY(this.header, this.header) : o.y = this.getGroupTopY(this.header, this.header);
o.x = this.getGroupHeader(this.header).x;
} else o.x = this.getGroupRightX(this.header, this.header); else if (this.isGroupFooter(this.header)) {
this.headerToFooter ? o.x = this.getGroupRightX(this.header, this.header) : o.x = this.getGroupLeftX(this.header, this.header);
o.y = this.getGroupHeader(this.header).y;
} else o.y = this.getGroupBottomY(this.header, this.header);
this.header.setPosition(o);
}
return t;
}
for (e = 0; e < Math.abs(t); e++) {
o = cc.Vec2.ZERO;
if (this.vertical) if (this.isGroupHeader(this.header)) {
o.x = this.getGroupFooter(this.header).x;
this.headerToFooter ? o.y = this.getGroupTopY(this.header, this.header) : o.y = this.getGroupBottomY(this.header, this.header);
} else {
o.x = this.getGroupLeftX(this.header, this.header);
o.y = this.header.y;
} else if (this.isGroupHeader(this.header)) {
o.y = this.getGroupFooter(this.header).y;
this.headerToFooter ? o.x = this.getGroupLeftX(this.header, this.header) : o.x = this.getGroupRightX(this.header, this.header);
} else {
o.y = this.getGroupTopY(this.header, this.header);
o.x = this.header.x;
}
this.header.setPosition(o);
}
this.scrollView.calculateBoundary();
return t;
};
e.prototype.refreshItems = function(t, e) {
void 0 === e && (e = 0);
if (this.header) for (var o = this.header.index - 1 + e, i = 0; i < this._children.length; i++) {
var n = this._children[i];
++o > t - 1 ? o = 0 : o < 0 && (o = t - 1);
n.index = o;
this.notifyRefreshItem(n);
}
};
e.prototype.resetToHeader = function() {
for (var t, e, o = 0; o < this._children.length; o++) {
var i = this._children[o];
i.index = o;
this.notifyRefreshItem(i);
}
this.headerLoop || this.footerLoop ? this.scrollToHeaderOrFooter || null === (e = this.header) || void 0 === e || e.setPosition(this.getGroupHeader(this.header)) : null === (t = this.header) || void 0 === t || t.setPosition(this.getGroupHeader(this.header));
};
e.prototype.resetToFooter = function() {
for (var t = this._maxItemTotal, e = this._children.length - 1; e >= 0; e--) {
var o = this._children[e];
o.index = --t;
this.notifyRefreshItem(o);
}
};
e.prototype.removeChilds = function(t) {
for (var e = this.node.childrenCount - t, o = 0; o < e; o++) {
var i = this.footer;
this.remChild(i);
i.destroy();
this.node.removeChild(i);
}
if (this.header) {
var n = this.getGroupHeader(this.header);
this.vertical ? this.header.x = n.x : this.header.y = n.y;
}
};
e.prototype.removeAllChilds = function() {
for (var t = this.node.childrenCount, e = 0; e < t; e++) {
var o = this.footer;
this.remChild(o);
o.destroy();
this.node.removeChild(o);
}
if (this.header) {
var i = this.getGroupHeader(this.header);
this.vertical ? this.header.x = i.x : this.header.y = i.y;
}
};
e.prototype.createItemOnePage = function(t) {
return a(this, void 0, void 0, function() {
var e, o, i, n, r, a, l;
return s(this, function(s) {
switch (s.label) {
case 0:
e = t - this.node.childrenCount;
return this.node.childrenCount > t ? [ 2, this.removeChilds(t) ] : this.node.childrenCount >= this._maxPrefabPageTotal && this._maxPrefabPageTotal > 0 && e > 0 ? [ 4, this.asyncCreateItem(e) ] : [ 3, 2 ];

case 1:
return [ 2, s.sent() ];

case 2:
o = 0;
s.label = 3;

case 3:
if (!(o < e)) return [ 3, 7 ];
(i = cc.instantiate(this.prefab)).index = this.node.childrenCount;
this.addChild(i);
n = i.getComponent(f.default) || i.addComponent(f.default);
this.node.addChild(i);
this.notifyRefreshItem(i);
n.init(this);
if (1 == this.node.childrenCount) {
r = this.getGroupHeader(this.header);
this.header.setPosition(r);
this.scrollView.calculateBoundary();
}
a = void 0, l = void 0;
if (this.vertical) {
a = this.getReallySize().height;
l = this.viewSize.height;
} else {
a = this.getReallySize().width;
l = this.viewSize.width;
}
if (!(a >= l && this.isGroupFooter(this.footer))) return [ 3, 6 ];
this._maxPrefabPageTotal = this.node.childrenCount;
return e - this._maxPrefabPageTotal > 0 ? [ 4, this.asyncCreateItem(e - this._maxPrefabPageTotal) ] : [ 3, 5 ];

case 4:
s.sent();
s.label = 5;

case 5:
return [ 3, 7 ];

case 6:
o++;
return [ 3, 3 ];

case 7:
return [ 2 ];
}
});
});
};
e.prototype.asyncCreateItem1 = function(t) {
var e;
return a(this, void 0, void 0, function() {
var o, i = this;
return s(this, function(n) {
switch (n.label) {
case 0:
this.stopGenerator = !1;
null === (e = this._gener) || void 0 === e || e.return("");
if (this.node.childrenCount > t) return [ 2, this.removeChilds(t) ];
if (this._maxPrefabTotal > 0 && this._maxPrefabTotal == this.node.childrenCount) return [ 2 ];
o = t - this.node.childrenCount;
this._gener = this.getGeneratorLength(o, function() {
var t = cc.instantiate(i.prefab);
t.index = i.node.childrenCount;
i.addChild(t);
var e, o, n = t.getComponent(f.default) || t.addComponent(f.default);
i.node.addChild(t);
n.init(i);
i.notifyRefreshItem(t);
if (1 == i.node.childrenCount) {
var r = i.getGroupHeader(i.header);
i.header.setPosition(r);
i.scrollView.calculateBoundary();
}
if (i.vertical) {
e = i.getReallySize().height;
o = i.viewSize.height;
} else {
e = i.getReallySize().width;
o = i.viewSize.width;
}
if (e >= o * i.multiple && i.isGroupFooter(i.footer)) {
i._maxPrefabTotal = i.node.childrenCount;
return !1;
}
return !0;
});
return [ 4, this.exeGenerator(this._gener, 10) ];

case 1:
n.sent();
return [ 2 ];
}
});
});
};
e.prototype.asyncCreateItem = function(t) {
var e;
return a(this, void 0, void 0, function() {
var o, i = this;
return s(this, function(n) {
switch (n.label) {
case 0:
this.stopGenerator = !1;
null === (e = this._gener) || void 0 === e || e.return("");
if (this._maxPrefabTotal > 0 && this._maxPrefabTotal == this.node.childrenCount) return [ 2 ];
o = t;
this._gener = this.getGeneratorLength(o, function() {
if (i.node && cc.isValid(i.node, !0)) {
var t = cc.instantiate(i.prefab);
t.index = i.node.childrenCount;
i.addChild(t);
var e, o, n = t.getComponent(f.default) || t.addComponent(f.default);
i.node.addChild(t);
i.notifyRefreshItem(t);
n.init(i);
if (1 == i.node.childrenCount) {
var r = i.getGroupHeader(i.header);
i.header.setPosition(r);
i.scrollView.calculateBoundary();
}
if (i.vertical) {
e = i.getReallySize().height;
o = i.viewSize.height;
} else {
e = i.getReallySize().width;
o = i.viewSize.width;
}
if (e >= o * i.multiple && i.isGroupFooter(i.footer)) {
i._maxPrefabTotal = i.node.childrenCount;
return !1;
}
return !0;
}
});
return [ 4, this.exeGenerator(this._gener, 10) ];

case 1:
n.sent();
return [ 2 ];
}
});
});
};
e.prototype.addChild = function(t) {
this._children.push(t);
this.node.emit(o.UIChangeBrotherEvnet);
};
e.prototype.remChild = function(t) {
var e = this._children.indexOf(t);
if (-1 != e) {
this._children.splice(e, 1);
this.node.emit(o.UIChangeBrotherEvnet);
}
};
e.prototype.getGeneratorLength = function(t, e) {
var o, i, n = [];
for (o = 2; o < arguments.length; o++) n[o - 2] = arguments[o];
return s(this, function(o) {
switch (o.label) {
case 0:
i = 0;
o.label = 1;

case 1:
return i < t ? e.apply(void 0, c([ i ], n)) ? [ 4 ] : [ 3, 3 ] : [ 3, 5 ];

case 2:
o.sent();
return [ 3, 4 ];

case 3:
return [ 2 ];

case 4:
i++;
return [ 3, 1 ];

case 5:
return [ 2 ];
}
});
};
e.prototype.exeGenerator = function(t, e) {
var o = this;
return new Promise(function(i) {
var n = t, r = function() {
if (o.stopGenerator) i(null); else for (var t = new Date().getTime(), a = n.next(); ;a = n.next()) {
if (null == a || a.done) {
i(null);
return;
}
if (new Date().getTime() - t > e) {
setTimeout(function() {
return r();
}, 1);
return;
}
}
};
r();
});
};
r([ m({
type: cc.Enum(p),
displayName: "排列方向"
}) ], e.prototype, "startAxis", void 0);
r([ m({
type: cc.Enum(h),
displayName: "排列子节点的方向"
}) ], e.prototype, "direction", void 0);
r([ m({
displayName: "上边距"
}) ], e.prototype, "paddingTop", void 0);
r([ m({
displayName: "下边距"
}) ], e.prototype, "paddingBottom", void 0);
r([ m({
displayName: "左边距"
}) ], e.prototype, "paddingLeft", void 0);
r([ m({
displayName: "右边距"
}) ], e.prototype, "paddingRight", void 0);
r([ m({
displayName: "间隔"
}) ], e.prototype, "spacing", void 0);
r([ m({
displayName: "每组item个数",
tooltip: "单行的列数 或 单列的行数"
}) ], e.prototype, "column", void 0);
r([ m({
displayName: "item创建倍率",
tooltip: "相对于view的尺寸 默认2倍"
}) ], e.prototype, "multiple", void 0);
r([ m({
type: cc.Node,
displayName: "item Prefab"
}) ], e.prototype, "prefab", void 0);
r([ m({
displayName: "头部滑动循环"
}) ], e.prototype, "headerLoop", void 0);
r([ m({
displayName: "尾部滑动循环"
}) ], e.prototype, "footerLoop", void 0);
r([ m ], e.prototype, "affectedByScale", void 0);
r([ m(cc.Component.EventHandler) ], e.prototype, "refreshItemEvents", void 0);
r([ m({
displayName: "显示范围外隐藏"
}) ], e.prototype, "outFrameHide", void 0);
return r([ g, y("UISuperLayout") ], e);
}(cc.Component);
o.default = v;
cc._RF.pop();
}, {
"./UISuperItem": "UISuperItem",
"./UISuperScrollView": "UISuperScrollView"
} ],