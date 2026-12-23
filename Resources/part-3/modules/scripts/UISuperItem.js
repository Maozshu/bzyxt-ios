UISuperItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "11f46lMLM5KiIAUqgue7gnb", "UISuperItem");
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
var a = t("./UISuperLayout"), s = cc._decorator.ccclass, l = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
Object.defineProperty(e.prototype, "width", {
get: function() {
return this.layout.vertical ? (this.layout.accommodWidth - this.layout.spacingWidth) / this.layout.column : this.node.width * this.layout.getUsedScaleValue(this.node.scaleX);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "height", {
get: function() {
return this.layout.horizontal ? (this.layout.accommodHeight - this.layout.spacingWidth) / this.layout.column : this.node.height * this.layout.getUsedScaleValue(this.node.scaleY);
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
this.node.watchSelf = this.watchSelf.bind(this);
this.node.saveOriginSize = this.saveOriginSize.bind(this);
var t = this.node.getComponent(cc.Widget);
if (t) {
cc.warn("UISuperItem: item不允许挂cc.Widget组件 请手动移除");
this.node.removeComponent(t);
}
};
e.prototype.saveOriginSize = function() {
this.originSize = cc.size(this.width, this.height);
this.node.setContentSize(this.originSize);
this.originScale = cc.v2(this.node.scaleX, this.node.scaleY);
};
e.prototype.init = function(t) {
this.layout = t;
this.layout.node.on(a.UIChangeBrotherEvnet, this.onChangeBrother, this);
this.saveOriginSize();
this.node.on(cc.Node.EventType.SIZE_CHANGED, this.watchSize, this);
this.node.on(cc.Node.EventType.SCALE_CHANGED, this.watchSize, this);
this.onChangeBrother();
};
e.prototype.onDestroy = function() {
if (this.layout) {
this.layout.node.off(a.UIChangeBrotherEvnet, this.onChangeBrother, this);
this.node.off(cc.Node.EventType.SIZE_CHANGED, this.watchSize, this);
this.node.off(cc.Node.EventType.SCALE_CHANGED, this.watchSize, this);
this.unlisten();
}
};
e.prototype.onChangeBrother = function() {
var t, e = this.layout.getBrotherNode(this.node);
if ((null == e ? void 0 : e.uuid) != (null === (t = this.brother) || void 0 === t ? void 0 : t.uuid)) {
this.unlisten();
this.brother = e;
this.listen();
this.watchBrother();
}
};
e.prototype.listen = function() {
var t, e;
null === (t = this.brother) || void 0 === t || t.on("leave", this.unlisten, this);
null === (e = this.brother) || void 0 === e || e.on(cc.Node.EventType.POSITION_CHANGED, this.watchBrother, this);
};
e.prototype.unlisten = function() {
var t, e;
null === (t = this.brother) || void 0 === t || t.off("leave", this.unlisten, this);
null === (e = this.brother) || void 0 === e || e.off(cc.Node.EventType.POSITION_CHANGED, this.watchBrother, this);
this.brother = null;
};
e.prototype.watchSize = function() {
if (this.layout.column > 1) {
this.node.setContentSize(this.originSize);
this.node.setScale(this.originScale);
} else {
if (!this.layout.vertical || this.node.getContentSize().width == this.originSize.width && this.node.scaleX == this.originScale.x) {
if (this.layout.horizontal && (this.node.getContentSize().height != this.originSize.height || this.node.scaleY != this.originScale.y)) {
cc.warn("水平排列不允许修改【高度】");
this.node.height = this.originSize.height;
this.node.scaleY = this.originScale.y;
}
} else {
cc.log("垂直排列不允许修改【宽度】");
this.node.width = this.originSize.width;
this.node.scaleX = this.originScale.x;
}
this.brother && this.watchBrother();
this.layout.resetScrollView();
this.node.emit(cc.Node.EventType.POSITION_CHANGED);
}
0 == this.node.index && this.layout.isNormalSize && this.node.setPosition(this.layout.getGroupHeader(this.node));
};
e.prototype.watchBrother = function() {
this.brother && (this.layout.headerToFooter ? this.headerToFooterRelativeToFooter(this.brother) : this.footerToHeaderRelativeToFooter(this.brother));
};
e.prototype.isOutOfBoundary = function(t) {
return !(!this.layout.vertical || 0 != t.y) || !(!this.layout.horizontal || 0 != t.x);
};
e.prototype.footerToHeaderWatchHeader = function() {
if (!(this.layout.getSiblingIndex(this.node) >= this.layout.column)) {
var t = this.layout.footer.index + 1;
if (t >= this.layout.maxItemTotal) {
if (!this.layout.footerLoop || this.layout.scrollToHeaderOrFooter) return;
t = 0;
}
var e = this.layout.isOutOfBoundaryFooter(this.node);
if (this.isOutOfBoundary(e)) {
this.node.index = t;
this.layout.notifyRefreshItem(this.node);
this.node.emit("leave");
this.layout.setSiblingIndex(this.node, this.layout.children.length - 1);
}
}
};
e.prototype.footerToHeaderWatchFooter = function() {
if (!(this.layout.getSiblingIndex(this.node) < this.layout.children.length - this.layout.column)) {
var t = this.layout.header.index - 1;
if (t < 0) {
if (!this.layout.headerLoop || this.layout.scrollToHeaderOrFooter) return;
t = this.node.index;
}
var e = this.layout.isOutOfBoundaryHeader(this.node);
if (this.isOutOfBoundary(e)) {
this.node.index = t;
this.layout.notifyRefreshItem(this.node);
this.node.emit("leave");
this.unlisten();
this.footerToHeaderRelativeToHeader(this.layout.header);
this.layout.setSiblingIndex(this.node, 0);
}
}
};
e.prototype.headerToFooterWatchHeader = function() {
if (!(this.layout.getSiblingIndex(this.node) >= this.layout.column)) {
var t = this.layout.footer.index + 1;
if (t > this.layout.maxItemTotal - 1) {
if (!this.layout.footerLoop || this.layout.scrollToHeaderOrFooter) return;
t = 0;
}
var e = this.layout.isOutOfBoundaryHeader(this.node);
if (this.isOutOfBoundary(e)) {
this.node.index = t;
this.layout.notifyRefreshItem(this.node);
this.node.emit("leave");
this.layout.setSiblingIndex(this.node, this.layout.children.length - 1);
}
}
};
e.prototype.headerToFooterWatchFooter = function() {
if (!(this.layout.getSiblingIndex(this.node) < this.layout.children.length - this.layout.column)) {
var t = this.layout.header.index - 1;
if (t < 0) {
if (!this.layout.headerLoop || this.layout.scrollToHeaderOrFooter) return;
t = this.node.index;
}
var e = this.layout.isOutOfBoundaryFooter(this.node);
if (this.isOutOfBoundary(e)) {
this.node.index = t;
this.layout.notifyRefreshItem(this.node);
this.node.emit("leave");
this.unlisten();
this.headerToFooterRelativeToHeader(this.layout.header);
this.layout.setSiblingIndex(this.node, 0);
}
}
};
e.prototype.watchSelf = function(t) {
this.layout && (t ? this.layout.headerToFooter ? this.headerToFooterWatchFooter() : this.footerToHeaderWatchHeader() : this.layout.headerToFooter ? this.headerToFooterWatchHeader() : this.footerToHeaderWatchFooter());
};
e.prototype.footerToHeaderRelativeToHeader = function(t) {
var e = this.node.getPosition();
if (this.layout.vertical) {
if (this.layout.isGroupHeader(t)) {
e.x = this.layout.getGroupFooter(this.node).x;
e.y = this.layout.getGroupBottomY(this.node, t);
} else {
e.x = this.layout.getGroupLeftX(this.node, t);
e.y = t.y;
}
0 == this.node.index && (e.x = this.layout.getGroupHeader(this.node).x);
} else {
if (this.layout.isGroupHeader(t)) {
e.x = this.layout.getGroupRightX(this.node, t);
e.y = this.layout.getGroupFooter(this.node).y;
} else {
e.x = t.x;
e.y = this.layout.getGroupTopY(this.node, t);
}
0 == this.node.index && (e.y = this.layout.getGroupHeader(this.node).y);
}
this.node.setPosition(e);
};
e.prototype.footerToHeaderRelativeToFooter = function(t) {
var e = this.node.getPosition();
if (this.layout.vertical) if (this.layout.isGroupFooter(t)) {
e.x = this.layout.getGroupHeader(this.node).x;
e.y = this.layout.getGroupTopY(this.node, t);
} else {
e.x = this.layout.getGroupRightX(this.node, t);
e.y = t.y;
} else if (this.layout.isGroupFooter(t)) {
e.x = this.layout.getGroupLeftX(this.node, t);
e.y = this.layout.getGroupHeader(this.node).y;
} else {
e.x = t.x;
e.y = this.layout.getGroupBottomY(this.node, t);
}
this.node.setPosition(e);
};
e.prototype.headerToFooterRelativeToHeader = function(t) {
var e = this.node.getPosition();
if (this.layout.vertical) {
if (this.layout.isGroupHeader(t)) {
e.x = this.layout.getGroupFooter(this.node).x;
e.y = this.layout.getGroupTopY(this.node, t);
} else {
e.x = this.layout.getGroupLeftX(this.node, t);
e.y = t.y;
}
0 == this.node.index && (e.x = this.layout.getGroupHeader(this.node).x);
} else {
if (this.layout.isGroupHeader(t)) {
e.x = this.layout.getGroupLeftX(this.node, t);
e.y = this.layout.getGroupFooter(this.node).y;
} else {
e.x = t.x;
e.y = this.layout.getGroupTopY(this.node, t);
}
0 == this.node.index && (e.y = this.layout.getGroupHeader(this.node).y);
}
this.node.setPosition(e);
};
e.prototype.headerToFooterRelativeToFooter = function(t) {
var e = this.node.getPosition();
if (this.layout.vertical) if (this.layout.isGroupFooter(t)) {
e.x = this.layout.getGroupHeader(this.node).x;
e.y = this.layout.getGroupBottomY(this.node, t);
} else {
e.x = this.layout.getGroupRightX(this.node, t);
e.y = t.y;
} else if (this.layout.isGroupFooter(t)) {
e.x = this.layout.getGroupRightX(this.node, t);
e.y = this.layout.getGroupHeader(this.node).y;
} else {
e.x = t.x;
e.y = this.layout.getGroupBottomY(this.node, t);
}
this.node.setPosition(e);
};
return r([ s ], e);
}(cc.Component);
o.default = l;
cc._RF.pop();
}, {
"./UISuperLayout": "UISuperLayout"
} ],